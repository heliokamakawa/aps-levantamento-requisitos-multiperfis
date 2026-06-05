/**
 * handlers/atividade01.js — Questionário Assíncrono
 *
 * Endpoints:
 *   POST /api/ativ01/login    — autenticar equipe
 *   POST /api/ativ01/ask      — enviar pergunta a uma persona
 *   POST /api/ativ01/history  — recuperar histórico da equipe
 */

import { json, callClaude, saveBackup, isProf, updateContext, parseClaudeJson, sendEmail } from '../utils.js';
import { TEAMS, PROF_PWD } from '../../config/simulation-config.js';
import { PERSONA_JULIA, PERSONA_ROSA, PERSONA_ANA } from '../../config/persona-prompts.js';
import { ACTIVITIES } from '../../config/activity-config.js';
import { GUIDELINES, JSON_PERSONA_INSTRUCTION } from '../../config/activity-guidelines.js';

const ACT         = ACTIVITIES.atividade01;
const ACTIVITY_ID = 'atividade01';
const GUIDELINE   = GUIDELINES[ACTIVITY_ID];

const PERSONA_BASE = { julia: PERSONA_JULIA, rosa: PERSONA_ROSA, ana: PERSONA_ANA };

function buildSystem(persona) {
  return `${PERSONA_BASE[persona]}\n\n${JSON_PERSONA_INSTRUCTION}`;
}

export async function handle(request, env, subpath) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'JSON inválido' }, 400); }

  // ── Login ──────────────────────────────────────────────────────────────────
  if (subpath === '/login') {
    const { team, pwd, role } = body;
    if (role === 'prof') {
      return pwd === PROF_PWD ? json({ ok: true }) : json({ ok: false, error: 'Senha incorreta' }, 401);
    }
    if (!team || !pwd) return json({ ok: false, error: 'Parâmetros insuficientes' }, 400);
    if (TEAMS[team] !== pwd) return json({ ok: false, error: 'Senha incorreta' }, 401);
    return json({ ok: true, team });
  }

  // ── Pergunta a uma persona ─────────────────────────────────────────────────
  if (subpath === '/ask') {
    const { team, pwd, persona, question, history } = body;

    if (!team || !pwd || TEAMS[team] !== pwd) return json({ error: 'Não autorizado' }, 401);
    if (!PERSONA_BASE[persona]) return json({ error: 'Persona inválida. Use: julia, rosa ou ana' }, 400);
    if (!question?.trim()) return json({ error: 'Pergunta vazia' }, 400);

    const messages = [
      ...(Array.isArray(history) ? history : []),
      { role: 'user', content: `[DIRETRIZ DA ATIVIDADE]\n${GUIDELINE}\n\n[PERGUNTA DA EQUIPE]\n${question.trim()}` },
    ];

    const d = await callClaude(env.ANTHROPIC_KEY, {
      model:      ACT.models[persona],
      max_tokens: ACT.maxTokens[persona],
      system:     buildSystem(persona),
      messages,
    }, env, team, `ativ01/ask/${persona}`);
    if (d._err) return json({ error: d._err }, d._status || 500);

    const { parsed, raw } = parseClaudeJson(d.text);
    const responseText = parsed?.response ?? raw;
    const ctx          = parsed?.context  ?? null;

    // Atualiza log de contexto (fire-and-forget)
    if (ctx) updateContext(env, ACTIVITY_ID, team, { endpoint: `ask/${persona}`, ...ctx }).catch(() => {});

    // Salva backup
    await saveBackup(env, {
      activityId: ACTIVITY_ID, team,
      kind: `pergunta_${persona}`,
      content: responseText,
      meta: { persona, question: question.trim(), context: ctx },
    });

    // E-mail ao professor (fire-and-forget)
    sendEmail(env, {
      activityId: ACTIVITY_ID, team,
      report: `# Atividade 01 — Interação com ${persona}\n\nEQUIPE: ${team}\n\n**Pergunta:**\n${question.trim()}\n\n**Resposta (${persona}):**\n${responseText}`,
      date: new Date().toLocaleString('pt-BR'),
      encerramento: '',
    }).catch(() => {});

    return json({ ok: true, text: responseText, persona });
  }

  // ── Histórico da equipe ────────────────────────────────────────────────────
  if (subpath === '/history') {
    const { team, pwd, role, targetTeam, limit } = body;

    const profAccess = isProf(role, pwd, PROF_PWD);
    const teamAccess = team && pwd && TEAMS[team] === pwd;
    if (!profAccess && !teamAccess) return json({ error: 'Não autorizado' }, 401);

    const queryTeam = profAccess ? (targetTeam || null) : team;
    const prefix    = queryTeam ? `backup:${ACTIVITY_ID}:${queryTeam}:` : `backup:${ACTIVITY_ID}:`;

    const res   = await env.SESSOES.list({ prefix, limit: Math.min(limit || 50, 100) });
    const items = [];
    for (const key of res.keys) {
      const raw = await env.SESSOES.get(key.name);
      if (!raw) continue;
      try {
        const p = JSON.parse(raw);
        items.push({ team: p.team, kind: p.kind, content: p.content, meta: p.meta, timestamp: p.timestamp });
      } catch {}
    }

    return json({ ok: true, items: items.sort((a, b) => a.timestamp - b.timestamp) });
  }

  return json({ error: 'Endpoint não encontrado' }, 404);
}
