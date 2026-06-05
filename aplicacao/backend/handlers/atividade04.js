/**
 * handlers/atividade04.js — JAD de Consolidação (10 min)
 *
 * As três personas respondem juntas a cada pergunta.
 * Ao esgotar o tempo, a equipe tem direito a uma pergunta bônus (60s).
 *
 * Endpoints:
 *   POST /api/ativ04/login         — autenticar + criar/retomar sessão
 *   POST /api/ativ04/jad           — enviar pergunta ao grupo (resposta coletiva)
 *   POST /api/ativ04/feedback      — Lu analisa a pergunta
 *   POST /api/ativ04/report        — parecer final da Lu
 *   POST /api/ativ04/end           — encerrar sessão
 *   POST /api/ativ04/email         — enviar relatório por e-mail
 *   POST /api/ativ04/backups/list  — listar backups (professor)
 *   POST /api/ativ04/backups/get   — recuperar backup (professor)
 */

import {
  json, callClaude, saveBackup, listBackups, getBackup, isProf, sendEmail,
  updateContext, setTeamFeedback, parseClaudeJson,
} from '../utils.js';
import { TEAMS, PROF_PWD, TEST_TEAM } from '../../config/simulation-config.js';
import {
  GABARITO, JAD_GUIDE, LU_FEEDBACK_ATIV04, LU_FINAL_ATIV04,
} from '../../config/persona-prompts.js';
import { ACTIVITIES } from '../../config/activity-config.js';
import { GUIDELINES, JSON_LU_INSTRUCTION } from '../../config/activity-guidelines.js';

const ACT         = ACTIVITIES.atividade04;
const ACTIVITY_ID = 'atividade04';
const GUIDELINE   = GUIDELINES[ACTIVITY_ID];

// ── Helpers de sessão ──────────────────────────────────────────────────────

async function getSession(team, env) {
  const raw = await env.SESSOES.get(`jad:${team}`);
  if (!raw) return null;
  return JSON.parse(raw);
}

async function validateSession(team, env) {
  const sessao = await getSession(team, env);
  if (!sessao) return { error: json({ error: 'sessao_nao_encontrada' }, 404) };
  if (sessao.ended) return { error: json({ error: 'sessao_encerrada', message: 'A sessão desta equipe já foi encerrada.' }, 403) };

  const elapsed = sessao.start ? Math.floor((Date.now() - sessao.start) / 1000) : 0;
  return { sessao, elapsed, overtime: elapsed >= ACT.duration };
}

async function ensureStarted(team, env, sessao) {
  if (sessao?.start) return sessao;
  const updated = { ...(sessao || {}), start: Date.now(), ended: false, bonusUsed: false };
  await env.SESSOES.put(`jad:${team}`, JSON.stringify(updated), { expirationTtl: 86400 });
  return updated;
}

// ── Helpers de prompt ──────────────────────────────────────────────────────

function formatHistory(history) {
  if (!Array.isArray(history) || history.length === 0) return 'Sem histórico anterior.';
  return history.slice(-12).map(item => {
    if (item.role === 'user') return `[Equipe] ${item.text}`;
    const name = { julia: 'Julia', rosa: 'Rosa', ana: 'Ana', lu: 'Lu' }[item.speaker] || 'Sistema';
    return `[${name}] ${item.text}`;
  }).join('\n');
}

function buildJadPrompt({ team, target, question, history }) {
  const targetLabel = {
    geral:  'Pergunta aberta para a mesa toda.',
    julia:  'Pergunta dirigida inicialmente a Julia.',
    rosa:   'Pergunta dirigida inicialmente a Rosa.',
    ana:    'Pergunta dirigida inicialmente a Ana.',
  }[target] || 'Pergunta aberta para a mesa toda.';

  return `${JAD_GUIDE}

DIRETRIZ DA ATIVIDADE:
${GUIDELINE}

EQUIPE: ${team}
DIRECIONAMENTO: ${targetLabel}
PERGUNTA ATUAL: ${question}

HISTÓRICO RECENTE:
${formatHistory(history)}

INSTRUÇÕES ESPECÍFICAS PARA ESTA RESPOSTA
- Respeite o direcionamento inicial, mas complemente quando fizer sentido.
- Se a pergunta estiver bem contextualizada e buscar resolver problema real, permita mais clareza e fechamento.
- Se a pergunta for genérica, responda com menor profundidade e menos participantes.
- Se tocar requisito-desafio sem gatilho explícito, não revele o requisito escondido.
- Lu só aparece se for realmente necessário.
- Retorne somente JSON válido conforme o esquema do JAD_GUIDE.`;
}

function extractJson(text) {
  try { return JSON.parse(text); } catch {}
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try { return JSON.parse(match[0]); } catch { return null; }
}

function sanitizeJadPayload(payload) {
  const waitMsg = typeof payload?.waitMsg === 'string' && payload.waitMsg.trim()
    ? payload.waitMsg.trim()
    : 'A mesa está alinhando a resposta...';

  const rawDelay = Number(payload?.delaySec);
  const delaySec = Number.isFinite(rawDelay)
    ? Math.min(ACT.delays.jad.min + ACT.delays.jad.range, Math.max(ACT.delays.jad.min, Math.round(rawDelay)))
    : ACT.delays.jad.min;

  const valid     = new Set(['julia', 'rosa', 'ana', 'lu']);
  const responses = Array.isArray(payload?.responses)
    ? payload.responses
        .filter(r => valid.has(r?.speaker) && typeof r?.text === 'string' && r.text.trim())
        .map(r => ({ speaker: r.speaker, text: r.text.trim() }))
    : [];

  if (responses.length === 0) {
    responses.push({ speaker: 'ana', text: 'Precisamos que vocês reformulem essa pergunta com mais foco para fechar esse ponto.' });
  }

  return { waitMsg, delaySec, responses: responses.slice(0, 4) };
}

// ── Handler principal ──────────────────────────────────────────────────────

export async function handle(request, env, subpath) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'JSON inválido' }, 400); }

  // ── Login ────────────────────────────────────────────────────────────────
  if (subpath === '/login') {
    let { team, pwd, role } = body;

    if (role === 'prof') {
      return pwd === PROF_PWD ? json({ ok: true }) : json({ ok: false, error: 'Senha incorreta' }, 401);
    }

    if ((!team || team === TEST_TEAM) && pwd === TEAMS[TEST_TEAM]) team = TEST_TEAM;
    if (!team || !pwd) return json({ ok: false, error: 'Parâmetros insuficientes' }, 400);
    if (TEAMS[team] !== pwd) return json({ ok: false, error: 'Senha incorreta' }, 401);

    if (team === TEST_TEAM) {
      await env.SESSOES.put(
        `jad:${team}`,
        JSON.stringify({ start: null, ended: false, bonusUsed: false }),
        { expirationTtl: 86400 }
      );
      return json({ ok: true, resumed: false, elapsed: 0, started: false, bonusUsed: false, testMode: true });
    }

    const sessaoRaw = await env.SESSOES.get(`jad:${team}`);
    if (sessaoRaw) {
      const sessao = JSON.parse(sessaoRaw);
      if (sessao.ended) return json({ ok: false, error: 'sessao_encerrada' }, 403);
      const elapsed = sessao.start ? Math.floor((Date.now() - sessao.start) / 1000) : 0;
      return json({ ok: true, resumed: true, elapsed, started: Boolean(sessao.start), bonusUsed: Boolean(sessao.bonusUsed), testMode: false });
    }

    await env.SESSOES.put(
      `jad:${team}`,
      JSON.stringify({ start: null, ended: false, bonusUsed: false }),
      { expirationTtl: 86400 }
    );
    return json({ ok: true, resumed: false, elapsed: 0, started: false, bonusUsed: false, testMode: false });
  }

  // ── Pergunta ao JAD ──────────────────────────────────────────────────────
  if (subpath === '/jad') {
    const { team, question, target, history } = body;
    if (!team || !question) return json({ error: 'Parâmetros insuficientes' }, 400);

    const check = await validateSession(team, env);
    if (check?.error) return check.error;

    let sessao = check.sessao;
    sessao = await ensureStarted(team, env, sessao);

    const elapsed  = Math.floor((Date.now() - sessao.start) / 1000);
    const overtime = elapsed >= ACT.duration;

    if (overtime && sessao.bonusUsed) {
      return json({ error: 'bonus_esgotado', message: 'A pergunta bônus já foi utilizada nesta sessão.' }, 403);
    }

    if (overtime && !sessao.bonusUsed) {
      sessao = { ...sessao, bonusUsed: true };
      await env.SESSOES.put(`jad:${team}`, JSON.stringify(sessao), { expirationTtl: 86400 });
    }

    const prompt = buildJadPrompt({ team, target: target || 'geral', question, history });
    const d      = await callClaude(env.ANTHROPIC_KEY, {
      model:      ACT.models.jad,
      max_tokens: ACT.maxTokens.jad,
      messages:   [{ role: 'user', content: prompt }],
    }, env, team, 'ativ04/jad');
    if (d._err) return json({ error: d._err }, d._status || 500);

    const parsed  = extractJson(d.text);
    const payload = sanitizeJadPayload(parsed);

    // Extrai contexto se presente na resposta JAD
    const ctx = parsed?.context ?? null;
    if (ctx) updateContext(env, ACTIVITY_ID, team, { endpoint: 'jad', target: target || 'geral', ...ctx }).catch(() => {});

    await saveBackup(env, {
      activityId: ACTIVITY_ID, team, kind: 'resposta_jad',
      content: JSON.stringify(payload),
      meta: { target: target || 'geral', question, overtime, bonusUsed: overtime || sessao.bonusUsed },
    });

    return json({ ...payload, overtime, bonusUsed: overtime || sessao.bonusUsed });
  }

  // ── Feedback da Lu (por pergunta) ────────────────────────────────────────
  if (subpath === '/feedback') {
    const { team, question, target, history } = body;
    if (!team || !question) return json({ error: 'Parâmetros insuficientes' }, 400);

    const check = await validateSession(team, env);
    if (check?.error) return check.error;

    const prompt = `${LU_FEEDBACK_ATIV04}

DIRETRIZES DA ATIVIDADE:
${GUIDELINE}

EQUIPE: ${team}
DIRECIONAMENTO: ${target || 'geral'}
PERGUNTA ENVIADA: ${question}

HISTÓRICO RECENTE:
${formatHistory(history)}

Analise a qualidade da pergunta no contexto do JAD.

${JSON_LU_INSTRUCTION}`;

    const d = await callClaude(env.ANTHROPIC_KEY, {
      model:      ACT.models.lu,
      max_tokens: 700,
      messages:   [{ role: 'user', content: prompt }],
    }, env, team, 'ativ04/feedback');
    if (d._err) return json({ error: d._err }, d._status || 500);

    const { parsed, raw } = parseClaudeJson(d.text);
    const feedbackText    = parsed?.feedback ?? raw;
    const ctx             = parsed?.context  ?? null;

    if (ctx) updateContext(env, ACTIVITY_ID, team, { endpoint: 'feedback', ...ctx }).catch(() => {});
    await saveBackup(env, { activityId: ACTIVITY_ID, team, kind: 'feedback_pergunta', content: feedbackText, meta: { target: target || 'geral', question } });

    return json({ ok: true, text: feedbackText });
  }

  // ── Relatório final ──────────────────────────────────────────────────────
  if (subpath === '/report') {
    const { full, transcript, team } = body;
    if (!team || !transcript) return json({ error: 'Parâmetros insuficientes' }, 400);

    const system = full
      ? 'Você é Lu, auxiliar do professor de APS. Gere uma avaliação completa da Atividade 04 para o professor, com leitura de maturidade da equipe, contradições resolvidas, lacunas remanescentes, relevância das perguntas e sugestão de conceito com justificativa objetiva.'
      : LU_FINAL_ATIV04;

    const prompt = `${system}

DIRETRIZES DA ATIVIDADE:
${GUIDELINE}

${GABARITO}

EQUIPE: ${team}

TRANSCRIÇÃO DA SESSÃO:
${transcript}

${JSON_LU_INSTRUCTION}`;

    const d = await callClaude(env.ANTHROPIC_KEY, {
      model:      ACT.models.lu,
      max_tokens: full ? 2000 : 1200,
      messages:   [{ role: 'user', content: prompt }],
    }, env, team, 'ativ04/report');
    if (d._err) return json({ error: d._err }, d._status || 500);

    const { parsed, raw } = parseClaudeJson(d.text);
    const feedbackText    = parsed?.feedback ?? raw;
    const ctx             = parsed?.context  ?? null;

    if (ctx) updateContext(env, ACTIVITY_ID, team, { endpoint: 'report', ...ctx }).catch(() => {});
    await setTeamFeedback(env, ACTIVITY_ID, team, {
      feedback:        feedbackText,
      pontos_fortes:   parsed?.pontos_fortes   ?? [],
      pontos_melhoria: parsed?.pontos_melhoria ?? [],
      adequacao:       parsed?.adequacao       ?? null,
      full:            Boolean(full),
    });
    await saveBackup(env, { activityId: ACTIVITY_ID, team, kind: full ? 'relatorio_professor' : 'feedback_final_lu', content: feedbackText, meta: { full: Boolean(full) } });

    return json({ ok: true, text: feedbackText, pontos_fortes: parsed?.pontos_fortes, adequacao: parsed?.adequacao });
  }

  // ── Encerrar sessão ──────────────────────────────────────────────────────
  if (subpath === '/end') {
    const { team } = body;
    if (!team) return json({ ok: false, error: 'Parâmetros insuficientes' }, 400);
    const sessaoRaw = await env.SESSOES.get(`jad:${team}`);
    if (sessaoRaw) {
      const sessao = JSON.parse(sessaoRaw);
      await env.SESSOES.put(`jad:${team}`, JSON.stringify({ ...sessao, ended: true }));
    }
    return json({ ok: true });
  }

  // ── E-mail ───────────────────────────────────────────────────────────────
  if (subpath === '/email') {
    const { team, report, date, encerramento } = body;
    if (!team || !report) return json({ ok: false, error: 'Parâmetros insuficientes' }, 400);
    const result = await sendEmail(env, { activityId: ACTIVITY_ID, team, report, date, encerramento });
    return json(result, result.ok ? 200 : 500);
  }

  // ── Backups (professor) ──────────────────────────────────────────────────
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
