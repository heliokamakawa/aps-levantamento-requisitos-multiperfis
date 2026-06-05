/**
 * utils.js — utilitários compartilhados por todos os handlers
 *
 * Estrutura de chaves no KV:
 *   log:{team}:{YYYYMMDD}:{ts}:{endpoint}    — interação HTTP (entrada + saída)
 *   claude:{team}:{YYYYMMDD}:{ts}:{model}    — chamada à API Claude (tokens, preview)
 *   backup:{activityId}:{team}:{ts}:{kind}   — conteúdo de atividades (TTL 180d)
 */

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export function corsHeaders() {
  return CORS;
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS },
  });
}

export function isProf(role, pwd, profPwd) {
  return role === 'prof' && pwd === profPwd;
}

// ── Logging ────────────────────────────────────────────────────────────────────

function teamKey(team) {
  return (team || '_sem_equipe').replace(/[:\s/]/g, '_');
}

function dateStamp(ts) {
  return new Date(ts).toISOString().slice(0, 10).replace(/-/g, ''); // YYYYMMDD
}

// Registra interação HTTP (request + response) no KV — organizado por equipe
export async function writeLog(env, { path, team, reqBody, resBody, status, durationMs }) {
  if (!env.SESSOES) return;
  const ts = Date.now();
  const tk = teamKey(team);
  const endpoint = path.replace(/^\/api\//, '').replace(/\//g, ':') || 'root';
  const key = `log:${tk}:${dateStamp(ts)}:${ts}:${endpoint}`;

  const safeReq = reqBody ? { ...reqBody } : {};
  delete safeReq.pwd;
  if (safeReq.content?.length    > 400) safeReq.content    = safeReq.content.slice(0, 400) + '…';
  if (safeReq.transcript?.length > 0)   safeReq.transcript  = '[transcript omitido]';
  if (safeReq.report?.length     > 0)   safeReq.report      = '[report omitido]';
  if (Array.isArray(safeReq.messages))  safeReq.messages    = `[${safeReq.messages.length} msgs]`;
  if (Array.isArray(safeReq.history))   safeReq.history     = `[${safeReq.history.length} msgs]`;

  const safeRes = resBody ? { ...resBody } : {};
  if (safeRes.text?.length > 400)      safeRes.text  = safeRes.text.slice(0, 400) + '…';
  if (Array.isArray(safeRes.items))    safeRes.items = `[${safeRes.items.length} items]`;

  await env.SESSOES.put(
    key,
    JSON.stringify({ ts, path, team: team || null, endpoint, req: safeReq, res: safeRes, status, durationMs }),
    { expirationTtl: 30 * 86400 },
  );
}

// Registra chamada à API Claude — tokens, modelo, preview — organizado por equipe
export async function writeClaudeLog(env, { team, model, inputTokens, outputTokens, durationMs, previewIn, previewOut, endpoint }) {
  if (!env.SESSOES || !team) return;
  const ts = Date.now();
  const tk = teamKey(team);
  const modelShort = model.replace(/^claude-/, '').replace(/\.\d+$/, '');
  const key = `claude:${tk}:${dateStamp(ts)}:${ts}:${modelShort}`;

  const pin  = (typeof previewIn  === 'string' ? previewIn  : JSON.stringify(previewIn  ?? '')).slice(0, 300);
  const pout = (typeof previewOut === 'string' ? previewOut : JSON.stringify(previewOut ?? '')).slice(0, 300);

  await env.SESSOES.put(
    key,
    JSON.stringify({
      ts, team, model, endpoint,
      tokens: { in: inputTokens || 0, out: outputTokens || 0, total: (inputTokens || 0) + (outputTokens || 0) },
      durationMs,
      preview: { in: pin, out: pout },
    }),
    { expirationTtl: 30 * 86400 },
  );
}

// Lista logs HTTP filtrados por equipe e/ou data (YYYYMMDD)
export async function listLogs(env, { team, date, limit = 50 }) {
  if (!env.SESSOES) return [];
  const tk = team ? teamKey(team) : null;
  const prefix = tk ? `log:${tk}:${date || ''}` : `log:`;
  const res = await env.SESSOES.list({ prefix, limit: Math.min(Math.max(limit, 1), 200) });
  const items = [];
  for (const k of res.keys) {
    const raw = await env.SESSOES.get(k.name);
    if (!raw) continue;
    try { items.push(JSON.parse(raw)); } catch {}
  }
  return items.sort((a, b) => b.ts - a.ts);
}

// Lista logs Claude filtrados por equipe e/ou data
export async function listClaudeLogs(env, { team, date, limit = 50 }) {
  if (!env.SESSOES) return [];
  const tk = team ? teamKey(team) : null;
  const prefix = tk ? `claude:${tk}:${date || ''}` : `claude:`;
  const res = await env.SESSOES.list({ prefix, limit: Math.min(Math.max(limit, 1), 200) });
  const items = [];
  for (const k of res.keys) {
    const raw = await env.SESSOES.get(k.name);
    if (!raw) continue;
    try { items.push(JSON.parse(raw)); } catch {}
  }
  return items.sort((a, b) => b.ts - a.ts);
}

// ── API Claude ─────────────────────────────────────────────────────────────────

// env e team são opcionais; quando fornecidos registram a chamada no KV
export async function callClaude(apiKey, body, env = null, team = null, endpoint = '') {
  const start = Date.now();
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) return { _err: data.error?.message || 'Erro da API Claude', _status: res.status };

  const text = data.content?.[0]?.text || '';
  const durationMs = Date.now() - start;

  if (env && team) {
    const msgs = body.messages || [];
    const lastContent = msgs.length > 0 ? msgs[msgs.length - 1].content : '';
    writeClaudeLog(env, {
      team, model: body.model, endpoint,
      inputTokens:  data.usage?.input_tokens  || 0,
      outputTokens: data.usage?.output_tokens || 0,
      durationMs,
      previewIn:  lastContent,
      previewOut: text,
    }).catch(() => {});
  }

  return { text };
}

// ── Contexto acumulado por equipe ─────────────────────────────────────────────
// Chave: ctx:{activityId}:{team}  TTL 180 dias
// Valor: lista cronológica de atualizações de contexto geradas pelo Claude

export async function getContext(env, activityId, team) {
  if (!env.SESSOES || !team) return [];
  const raw = await env.SESSOES.get(`ctx:${activityId}:${team}`);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch { return []; }
}

export async function updateContext(env, activityId, team, newCtx) {
  if (!env.SESSOES || !team || !newCtx) return;
  const current = await getContext(env, activityId, team);
  current.push({ ts: Date.now(), ...newCtx });
  const trimmed = current.slice(-200); // manter últimas 200 entradas
  await env.SESSOES.put(
    `ctx:${activityId}:${team}`,
    JSON.stringify(trimmed),
    { expirationTtl: 180 * 86400 },
  );
}

// ── Feedback por equipe (última avaliação da Lu) ───────────────────────────────
// Chave: feedback:{activityId}:{team}  TTL 60 dias

export async function setTeamFeedback(env, activityId, team, data) {
  if (!env.SESSOES || !team) return;
  await env.SESSOES.put(
    `feedback:${activityId}:${team}`,
    JSON.stringify({ ts: Date.now(), activityId, team, ...data }),
    { expirationTtl: 60 * 86400 },
  );
}

export async function getTeamFeedback(env, activityId, team) {
  if (!env.SESSOES || !team) return null;
  const raw = await env.SESSOES.get(`feedback:${activityId}:${team}`);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

// Tenta parsear JSON retornado pelo Claude; retorna { parsed, raw }
export function parseClaudeJson(text) {
  try { return { parsed: JSON.parse(text), raw: text }; } catch {}
  const match = text.match(/\{[\s\S]*\}/);
  if (match) {
    try { return { parsed: JSON.parse(match[0]), raw: text }; } catch {}
  }
  return { parsed: null, raw: text };
}

// ── Backups de atividades ──────────────────────────────────────────────────────

export async function saveBackup(env, { activityId, team, kind, content = '', meta = {} }) {
  if (!env.SESSOES || !team || !kind) return null;
  const timestamp = Date.now();
  const key = `backup:${activityId}:${team}:${timestamp}:${kind}`;
  await env.SESSOES.put(
    key,
    JSON.stringify({ activityId, team, kind, content, meta, timestamp }),
    { expirationTtl: 180 * 86400 }
  );
  await env.SESSOES.put(
    `backup_latest:${activityId}:${team}:${kind}`,
    JSON.stringify({ key, timestamp }),
    { expirationTtl: 180 * 86400 }
  );
  return { key, timestamp };
}

export async function listBackups(env, { activityId, team, limit = 20 }) {
  if (!env.SESSOES) return [];
  const prefix = team
    ? `backup:${activityId}:${team}:`
    : `backup:${activityId}:`;
  const res = await env.SESSOES.list({ prefix, limit: Math.min(Math.max(limit, 1), 50) });
  const items = [];
  for (const key of res.keys) {
    const raw = await env.SESSOES.get(key.name);
    if (!raw) continue;
    try {
      const p = JSON.parse(raw);
      items.push({ key: key.name, team: p.team, kind: p.kind, timestamp: p.timestamp, meta: p.meta || {} });
    } catch {}
  }
  return items.sort((a, b) => b.timestamp - a.timestamp);
}

export async function getBackup(env, key) {
  if (!env.SESSOES || !key) return null;
  const raw = await env.SESSOES.get(key);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

// ── E-mail via EmailJS ─────────────────────────────────────────────────────────

export async function sendEmail(env, { activityId, team, report, date, encerramento }) {
  await saveBackup(env, {
    activityId, team, kind: 'email_payload',
    content: report.substring(0, 8000),
    meta: { date: date || '', encerramento: encerramento || '' },
  });

  const missingEnv = ['EJ_SVC', 'EJ_TPL', 'EJ_PUB', 'EJ_DEST'].filter(k => !env[k]);
  if (missingEnv.length) {
    return { ok: false, error: `Configuração de e-mail ausente: ${missingEnv.join(', ')}` };
  }

  try {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: env.EJ_SVC,
        template_id: env.EJ_TPL,
        user_id: env.EJ_PUB,
        template_params: {
          team_name: team,
          report_content: report.substring(0, 8000),
          to_email: env.EJ_DEST,
          date: date || new Date().toLocaleString('pt-BR'),
          encerramento: encerramento || '',
        },
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      await saveBackup(env, { activityId, team, kind: 'email_falha', content: report.substring(0, 8000), meta: { error: err, status: res.status } });
      return { ok: false, error: err };
    }
    await saveBackup(env, { activityId, team, kind: 'email_enviado', content: report.substring(0, 8000), meta: { date: date || '' } });
    return { ok: true };
  } catch (e) {
    await saveBackup(env, { activityId, team, kind: 'email_falha', content: report.substring(0, 8000), meta: { error: e.message } });
    return { ok: false, error: e.message };
  }
}
