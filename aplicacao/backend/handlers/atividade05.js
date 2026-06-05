/**
 * handlers/atividade05.js — Histórias de Usuário (Entrega Parcial)
 *
 * Endpoints:
 *   POST /api/ativ05/login    — autenticar equipe
 *   POST /api/ativ05/submit   — submeter conteúdo (HU + cenários)
 *   POST /api/ativ05/feedback — Lu analisa a submissão (JSON → feedback por equipe + contexto)
 *   POST /api/ativ05/history  — listar submissões anteriores da equipe
 */

import {
  json, callClaude, saveBackup, listBackups, isProf, sendEmail,
  updateContext, setTeamFeedback, parseClaudeJson,
} from '../utils.js';
import { TEAMS, PROF_PWD } from '../../config/simulation-config.js';
import { LU_HU_SYSTEM, GABARITO } from '../../config/persona-prompts.js';
import { ACTIVITIES } from '../../config/activity-config.js';
import { GUIDELINES, JSON_LU_INSTRUCTION } from '../../config/activity-guidelines.js';

const ACT         = ACTIVITIES.atividade05;
const ACTIVITY_ID = 'atividade05';
const GUIDELINE   = GUIDELINES[ACTIVITY_ID];

export async function handle(request, env, subpath) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'JSON inválido' }, 400); }

  if (subpath === '/login') {
    const { team, pwd, role } = body;
    if (role === 'prof') {
      return pwd === PROF_PWD ? json({ ok: true }) : json({ ok: false, error: 'Senha incorreta' }, 401);
    }
    if (!team || !pwd) return json({ ok: false, error: 'Parâmetros insuficientes' }, 400);
    if (TEAMS[team] !== pwd) return json({ ok: false, error: 'Senha incorreta' }, 401);
    return json({ ok: true, team });
  }

  if (subpath === '/submit') {
    const { team, pwd, content, link } = body;
    if (!team || !pwd || TEAMS[team] !== pwd) return json({ error: 'Não autorizado' }, 401);
    if (!content?.trim()) return json({ error: 'Conteúdo vazio' }, 400);

    const trimmed = content.trim().substring(0, 20000);
    await saveBackup(env, {
      activityId: ACTIVITY_ID, team,
      kind: 'submissao',
      content: trimmed,
      meta: { link: link || '', submittedAt: new Date().toISOString() },
    });

    sendEmail(env, {
      activityId: ACTIVITY_ID, team,
      report: `# Submissão: ${ACT.title}\n\nEQUIPE: ${team}\n\n${trimmed}`,
      date: new Date().toLocaleString('pt-BR'),
      encerramento: link ? `Link externo: ${link}` : '',
    }).catch(() => {});

    return json({ ok: true, message: 'Submissão registrada com sucesso.' });
  }

  if (subpath === '/feedback') {
    const { team, pwd, content } = body;
    if (!team || !pwd || TEAMS[team] !== pwd) return json({ error: 'Não autorizado' }, 401);
    if (!content?.trim()) return json({ error: 'Conteúdo vazio' }, 400);

    const prompt = `${LU_HU_SYSTEM}

DIRETRIZES DA ATIVIDADE:
${GUIDELINE}

${GABARITO}

EQUIPE: ${team}
ATIVIDADE: ${ACT.title}

CONTEÚDO SUBMETIDO:
${content.trim().substring(0, 12000)}

${JSON_LU_INSTRUCTION}`;

    const d = await callClaude(env.ANTHROPIC_KEY, {
      model:      ACT.models.lu,
      max_tokens: ACT.maxTokens.lu,
      messages:   [{ role: 'user', content: prompt }],
    }, env, team, 'ativ05/feedback');
    if (d._err) return json({ error: d._err }, d._status || 500);

    const { parsed, raw } = parseClaudeJson(d.text);
    const feedbackText    = parsed?.feedback ?? raw;
    const ctx             = parsed?.context  ?? null;

    if (ctx) updateContext(env, ACTIVITY_ID, team, { endpoint: 'feedback', ...ctx }).catch(() => {});

    await setTeamFeedback(env, ACTIVITY_ID, team, {
      feedback:        feedbackText,
      pontos_fortes:   parsed?.pontos_fortes   ?? [],
      pontos_melhoria: parsed?.pontos_melhoria ?? [],
      adequacao:       parsed?.adequacao       ?? null,
    });

    await saveBackup(env, {
      activityId: ACTIVITY_ID, team,
      kind: 'feedback_lu',
      content: feedbackText,
      meta: { adequacao: parsed?.adequacao ?? null },
    });

    sendEmail(env, {
      activityId: ACTIVITY_ID, team,
      report: `# Feedback da Lu — ${ACT.title}\n\nEQUIPE: ${team}\n\n${feedbackText}`,
      date: new Date().toLocaleString('pt-BR'),
      encerramento: '',
    }).catch(() => {});

    return json({
      ok: true,
      text:            feedbackText,
      pontos_fortes:   parsed?.pontos_fortes   ?? [],
      pontos_melhoria: parsed?.pontos_melhoria ?? [],
      adequacao:       parsed?.adequacao       ?? null,
    });
  }

  if (subpath === '/history') {
    const { team, pwd, role, targetTeam, limit } = body;
    const profAccess = isProf(role, pwd, PROF_PWD);
    const teamAccess = team && pwd && TEAMS[team] === pwd;
    if (!profAccess && !teamAccess) return json({ error: 'Não autorizado' }, 401);

    const queryTeam = profAccess ? (targetTeam || null) : team;
    const items     = await listBackups(env, { activityId: ACTIVITY_ID, team: queryTeam, limit: limit || 20 });
    return json({ ok: true, items });
  }

  return json({ error: 'Endpoint não encontrado' }, 404);
}
