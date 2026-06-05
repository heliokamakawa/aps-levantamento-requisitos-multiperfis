/**
 * worker.js — roteador principal do Cloudflare Worker
 *
 * Todas as atividades passam por aqui. O prefixo da URL determina
 * qual handler processa a requisição.
 *
 * Logging automático (via KV, TTL 30 dias):
 *   log:{team}:{YYYYMMDD}:{ts}:{endpoint}   — cada request/response HTTP
 *   claude:{team}:{YYYYMMDD}:{ts}:{model}   — cada chamada à API Claude
 *
 * Endpoints de log (apenas professor):
 *   POST /api/logs/http    — lista logs HTTP   { role, pwd, team?, date?, limit? }
 *   POST /api/logs/claude  — lista logs Claude { role, pwd, team?, date?, limit? }
 */

import { json, corsHeaders, writeLog, listLogs, listClaudeLogs, isProf } from './utils.js';
import { PROF_PWD } from '../config/simulation-config.js';
import { handle as ativ01 } from './handlers/atividade01.js';
import { handle as ativ02 } from './handlers/atividade02.js';
import { handle as ativ03 } from './handlers/atividade03.js';
import { handle as ativ04 } from './handlers/atividade04.js';
import { handle as ativ05 } from './handlers/atividade05.js';
import { handle as ativ06 } from './handlers/atividade06.js';
import { handle as ativ07 } from './handlers/atividade07.js';

const ROUTES = [
  ['/api/ativ01', ativ01],
  ['/api/ativ02', ativ02],
  ['/api/ativ03', ativ03],
  ['/api/ativ04', ativ04],
  ['/api/ativ05', ativ05],
  ['/api/ativ06', ativ06],
  ['/api/ativ07', ativ07],
];

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders() });
    }

    const url  = new URL(request.url);
    const path = url.pathname;

    if (path === '/api/health') {
      return json({ ok: true, ts: Date.now() });
    }

    // ── Endpoints de log (professor) ─────────────────────────────────────────
    if (path === '/api/logs/http' || path === '/api/logs/claude') {
      let body = {};
      try { body = await request.json(); } catch {}
      if (!isProf(body.role, body.pwd, PROF_PWD)) return json({ error: 'Acesso negado' }, 401);
      const { team, date, limit } = body;
      const items = path.endsWith('/claude')
        ? await listClaudeLogs(env, { team, date, limit: limit || 100 })
        : await listLogs(env,        { team, date, limit: limit || 100 });
      return json({ ok: true, total: items.length, items });
    }

    // ── Roteamento para handlers de atividade ─────────────────────────────────
    const start    = Date.now();
    let   reqBody  = null;
    let   team     = null;

    // Clona o body para logging (o handler lê o body original)
    const reqClone = request.clone();
    try {
      reqBody = await reqClone.json();
      team    = reqBody?.team || null;
    } catch {}

    let response = null;
    for (const [prefix, handler] of ROUTES) {
      if (path.startsWith(prefix + '/') || path === prefix) {
        const subpath = path.slice(prefix.length) || '/';
        response = await handler(request, env, subpath);
        break;
      }
    }

    if (!response) {
      response = json({ error: 'Endpoint não encontrado' }, 404);
    }

    // Log HTTP fire-and-forget para não atrasar a resposta
    const durationMs = Date.now() - start;
    const resClone   = response.clone();
    const logJob     = resClone.json()
      .catch(() => ({}))
      .then(resBody => writeLog(env, { path, team, reqBody, resBody, status: response.status, durationMs }))
      .catch(() => {});

    if (ctx?.waitUntil) ctx.waitUntil(logJob);

    return response;
  },
};
