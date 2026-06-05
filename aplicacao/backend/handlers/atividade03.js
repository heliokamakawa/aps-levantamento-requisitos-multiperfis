/**
 * handlers/atividade03.js — Entrevista Síncrona (70 min)
 *
 * Endpoints:
 *   POST /api/ativ03/login         — autenticar + iniciar/retomar sessão de 70 min
 *   POST /api/ativ03/ask           — enviar pergunta a uma persona (retorna com delay e waitMsg)
 *   POST /api/ativ03/feedback      — Lu analisa a pergunta (exibido em tempo real)
 *   POST /api/ativ03/report        — gerar parecer final da Lu
 *   POST /api/ativ03/end           — encerrar sessão
 *   POST /api/ativ03/email         — enviar relatório por e-mail
 *   POST /api/ativ03/backups/list  — listar backups (professor)
 *   POST /api/ativ03/backups/get   — recuperar backup (professor)
 */

import {
  json, callClaude, saveBackup, listBackups, getBackup, isProf, sendEmail,
  updateContext, setTeamFeedback, parseClaudeJson,
} from '../utils.js';
import { TEAMS, PROF_PWD, TEST_TEAM } from '../../config/simulation-config.js';
import {
  PERSONA_JULIA, PERSONA_ROSA, PERSONA_ANA,
  GABARITO, LU_FEEDBACK_ATIV03, LU_FINAL_ATIV03,
} from '../../config/persona-prompts.js';
import { ACTIVITIES } from '../../config/activity-config.js';
import { GUIDELINES, JSON_PERSONA_INSTRUCTION, JSON_LU_INSTRUCTION } from '../../config/activity-guidelines.js';

const ACT         = ACTIVITIES.atividade03;
const ACTIVITY_ID = 'atividade03';
const GUIDELINE   = GUIDELINES[ACTIVITY_ID];

const PERSONA_BASE = { julia: PERSONA_JULIA, rosa: PERSONA_ROSA, ana: PERSONA_ANA };

function buildPersonaSystem(persona) {
  return `${PERSONA_BASE[persona]}\n\n${JSON_PERSONA_INSTRUCTION}`;
}

function randomDelay(persona) {
  const d = ACT.delays[persona];
  return d.min + Math.floor(Math.random() * d.range);
}

function randomWaitMsg(persona) {
  const msgs = ACT.waitMsgs[persona];
  return msgs[Math.floor(Math.random() * msgs.length)];
}

async function getSession(team, env) {
  const raw = await env.SESSOES.get(`s:${team}`);
  if (!raw) return null;
  return JSON.parse(raw);
}

async function validateSession(team, env) {
  const sessao = await getSession(team, env);
  if (!sessao) return { error: json({ error: 'sessao_nao_encontrada' }, 404) };
  if (sessao.ended) return { error: json({ error: 'sessao_encerrada', message: 'A sessão desta equipe já foi encerrada.' }, 403) };

  const elapsed = Math.floor((Date.now() - sessao.start) / 1000);
  if (elapsed >= ACT.duration) {
    await env.SESSOES.put(`s:${team}`, JSON.stringify({ ...sessao, ended: true }));
    return { error: json({ error: 'tempo_esgotado', message: 'O tempo de 70 minutos foi atingido.' }, 403) };
  }

  return { sessao, elapsed };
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

    const sessaoRaw = await env.SESSOES.get(`s:${team}`);
    if (sessaoRaw) {
      const sessao = JSON.parse(sessaoRaw);
      if (sessao.ended) return json({ ok: false, error: 'sessao_encerrada' }, 403);
      const elapsed = Math.floor((Date.now() - sessao.start) / 1000);
      if (elapsed >= ACT.duration) {
        await env.SESSOES.put(`s:${team}`, JSON.stringify({ ...sessao, ended: true }));
        return json({ ok: false, error: 'sessao_encerrada' }, 403);
      }
      return json({ ok: true, resumed: true, elapsed });
    }

    await env.SESSOES.put(
      `s:${team}`,
      JSON.stringify({ start: Date.now(), ended: false }),
      { expirationTtl: 86400 }
    );
    return json({ ok: true, resumed: false, elapsed: 0 });
  }

  // ── Pergunta a uma persona ─────────────────────────────────────────────────
  if (subpath === '/ask') {
    const { persona, messages, team } = body;
    if (!PERSONA_BASE[persona]) return json({ error: 'Persona inválida. Use: julia, rosa ou ana' }, 400);
    if (!Array.isArray(messages)) return json({ error: 'messages deve ser um array' }, 400);

    const check = await validateSession(team, env);
    if (check?.error) return check.error;

    // Injeta a diretriz na última mensagem do aluno
    const enrichedMessages = messages.map((m, i) =>
      i === messages.length - 1 && m.role === 'user'
        ? { ...m, content: `[DIRETRIZ DA ATIVIDADE]\n${GUIDELINE}\n\n[PERGUNTA DA EQUIPE]\n${m.content}` }
        : m
    );

    const d = await callClaude(env.ANTHROPIC_KEY, {
      model:      ACT.models[persona],
      max_tokens: ACT.maxTokens[persona],
      system:     buildPersonaSystem(persona),
      messages:   enrichedMessages,
    }, env, team, `ativ03/ask/${persona}`);
    if (d._err) return json({ error: d._err }, d._status || 500);

    const { parsed, raw } = parseClaudeJson(d.text);
    const responseText    = parsed?.response ?? raw;
    const ctx             = parsed?.context  ?? null;

    if (ctx) updateContext(env, ACTIVITY_ID, team, { endpoint: `ask/${persona}`, ...ctx }).catch(() => {});

    return json({
      text:    responseText,
      delay:   randomDelay(persona),
      waitMsg: randomWaitMsg(persona),
    });
  }

  // ── Feedback da Lu (por pergunta) ──────────────────────────────────────────
  if (subpath === '/feedback') {
    const { persona, question, history, team } = body;
    if (!persona || !question || !team) return json({ error: 'Parâmetros insuficientes' }, 400);

    const check = await validateSession(team, env);
    if (check?.error) return check.error;

    const prompt = `${LU_FEEDBACK_ATIV03}

DIRETRIZES DA ATIVIDADE:
${GUIDELINE}

EQUIPE: ${team}
PERSONA ESCOLHIDA: ${persona}
PERGUNTA ENVIADA: ${question}

CONTEXTO ANTERIOR DA CONVERSA COM ESSA PERSONA:
${Array.isArray(history) && history.length ? JSON.stringify(history) : 'Sem histórico anterior.'}

Analise a qualidade da pergunta e da estratégia da equipe. Não responda à pergunta, não deduza a resposta correta e não proponha a próxima pergunta exata.

${JSON_LU_INSTRUCTION}`;

    const d = await callClaude(env.ANTHROPIC_KEY, {
      model:      ACT.models.lu,
      max_tokens: 700,
      messages:   [{ role: 'user', content: prompt }],
    }, env, team, 'ativ03/feedback');
    if (d._err) return json({ error: d._err }, d._status || 500);

    const { parsed, raw } = parseClaudeJson(d.text);
    const feedbackText    = parsed?.feedback ?? raw;
    const ctx             = parsed?.context  ?? null;

    if (ctx) updateContext(env, ACTIVITY_ID, team, { endpoint: 'feedback', ...ctx }).catch(() => {});
    await saveBackup(env, { activityId: ACTIVITY_ID, team, kind: 'feedback_pergunta', content: feedbackText, meta: { persona, question } });

    return json({ ok: true, text: feedbackText });
  }

  // ── Relatório final ────────────────────────────────────────────────────────
  if (subpath === '/report') {
    const { full, transcript, team } = body;
    if (!transcript || !team) return json({ error: 'Parâmetros insuficientes' }, 400);

    const check = await validateSession(team, env);
    if (check?.error && !full) return check.error;

    const luSystem = full
      ? 'Você é Lu, auxiliar do professor de APS. Gere uma avaliação completa e detalhada para o professor, incluindo análise de cada requisito, nível de dificuldade coberto, erros cometidos e sugestão de conceito com justificativa rigorosa.'
      : LU_FINAL_ATIV03;

    const prompt = `${luSystem}

DIRETRIZES DA ATIVIDADE:
${GUIDELINE}

${GABARITO}

EQUIPE: ${team}

${transcript}

${JSON_LU_INSTRUCTION}`;

    const d = await callClaude(env.ANTHROPIC_KEY, {
      model:      ACT.models.lu,
      max_tokens: full ? 2000 : 1400,
      messages:   [{ role: 'user', content: prompt }],
    }, env, team, 'ativ03/report');
    if (d._err) return json({ error: d._err }, d._status || 500);

    const { parsed, raw } = parseClaudeJson(d.text);
    const feedbackText    = parsed?.feedback ?? raw;
    const ctx             = parsed?.context  ?? null;

    if (ctx) updateContext(env, ACTIVITY_ID, team, { endpoint: 'report', ...ctx }).catch(() => {});
    await setTeamFeedback(env, ACTIVITY_ID, team, {
      feedback:         feedbackText,
      pontos_fortes:    parsed?.pontos_fortes   ?? [],
      pontos_melhoria:  parsed?.pontos_melhoria ?? [],
      adequacao:        parsed?.adequacao       ?? null,
      full:             Boolean(full),
    });
    await saveBackup(env, { activityId: ACTIVITY_ID, team, kind: full ? 'relatorio_professor' : 'feedback_final_lu', content: feedbackText, meta: { full: Boolean(full) } });

    return json({ ok: true, text: feedbackText, pontos_fortes: parsed?.pontos_fortes, adequacao: parsed?.adequacao });
  }

  // ── Encerrar sessão ────────────────────────────────────────────────────────
  if (subpath === '/end') {
    const { team } = body;
    if (!team) return json({ ok: false, error: 'Parâmetros insuficientes' }, 400);
    const sessaoRaw = await env.SESSOES.get(`s:${team}`);
    if (sessaoRaw) {
      const sessao = JSON.parse(sessaoRaw);
      await env.SESSOES.put(`s:${team}`, JSON.stringify({ ...sessao, ended: true }));
    }
    return json({ ok: true });
  }

  // ── E-mail ─────────────────────────────────────────────────────────────────
  if (subpath === '/email') {
    const { team, report, date, encerramento } = body;
    if (!team || !report) return json({ ok: false, error: 'Parâmetros insuficientes' }, 400);
    const result = await sendEmail(env, { activityId: ACTIVITY_ID, team, report, date, encerramento });
    return json(result, result.ok ? 200 : 500);
  }

  // ── Backups (professor) ────────────────────────────────────────────────────
  if (subpath === '/backups/list') {
    const { role, pwd, team, limit } = body;
    if (!isProf(role, pwd, PROF_PWD)) return json({ error: 'Acesso negado' }, 401);
    const items = await listBackups(env, { activityId: ACTIVITY_ID, team, limit });
    return json({ ok: true, items });
  }

  if (subpath === '/backups/get') {
    const { role, pwd, key } = body;
    if (!isProf(role, pwd, PROF_PWD)) return json({ error: 'Acesso negado' }, 401);
    const item = await getBackup(env, key);
    if (!item) return json({ error: 'Backup não encontrado' }, 404);
    return json({ ok: true, item });
  }

  return json({ error: 'Endpoint não encontrado' }, 404);
}
