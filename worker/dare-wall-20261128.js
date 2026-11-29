// Dare Wall: the counter and the "wall of idiots" behind dare-20261128.html.
// A Cloudflare Worker with one D1 database. By Astra. Built with Claude Opus 5.5 (claude-opus-5-5), 2026-11-28.
//
// What it keeps, per visitor, and nothing more:
//   device label, operating system, browser (all picked from fixed lists below, built from the browser's own
//   user-agent header), an Android model name when the browser reports one, battery percent, charging yes/no,
//   the time, and a scrambled removal token so that visitor can take their own row down.
// What it never keeps: IP address, location, ISP, or anything else that points to a person.
// The IP and location in GET /wall come from Cloudflare for that one request, go back to that one visitor, and are
// not written anywhere. Rate limiting uses Cloudflare's rate-limit binding, which counts requests per IP inside
// Cloudflare; this code stores no IP.
//
// Routes
//   GET  /wall    -> { count, recent: [...], you: { ip, city, region, country, isp, timezone } }
//   POST /fell    body { model?, battery?, charging?, touch? } -> { n, id, token, count }
//   POST /unfell  body { id, token } -> { removed: true|false }

const RECENT = 25;   // rows the wall shows
const KEEP = 500;    // rows kept in the database; older ones are deleted (the count stays)

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin, env);

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    try {
      if (request.method === 'GET' && url.pathname === '/wall') return json(await wall(request, env), 200, cors);
      if (request.method === 'POST' && url.pathname === '/fell') {
        if (!allowedOrigin(origin, env)) return json({ error: 'origin not allowed' }, 403, cors);
        if (env.FELL_LIMIT) {
          const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
          const { success } = await env.FELL_LIMIT.limit({ key: ip });
          if (!success) return json({ error: 'slow down' }, 429, cors);
        }
        return json(await fell(request, env), 200, cors);
      }
      if (request.method === 'POST' && url.pathname === '/unfell') {
        if (!allowedOrigin(origin, env)) return json({ error: 'origin not allowed' }, 403, cors);
        return json(await unfell(request, env), 200, cors);
      }
      return json({ error: 'not found' }, 404, cors);
    } catch (err) {
      return json({ error: 'server error' }, 500, cors);
    }
  },
};

async function wall(request, env) {
  const count = await readCount(env);
  const { results } = await env.DB.prepare(
    'SELECT id, n, ts, device, os, browser, battery, charging FROM wall ORDER BY id DESC LIMIT ?'
  ).bind(RECENT).all();
  const cf = request.cf || {};
  return {
    count,
    recent: results,
    you: {
      ip: request.headers.get('CF-Connecting-IP') || null,
      city: cf.city || null,
      region: cf.region || null,
      country: cf.country || null,
      isp: cf.asOrganization || null,
      timezone: cf.timezone || null,
    },
  };
}

async function fell(request, env) {
  let body = {};
  try { body = await request.json(); } catch (e) { body = {}; }
  const ua = request.headers.get('User-Agent') || '';
  const label = describe(ua, body);

  const battery = Number.isInteger(body.battery) && body.battery >= 0 && body.battery <= 100 ? body.battery : null;
  const charging = body.charging === true ? 1 : body.charging === false ? 0 : null;

  const token = crypto.randomUUID();
  const tokenHash = await sha256(token);

  const bumped = await env.DB.prepare("UPDATE meta SET value = value + 1 WHERE key = 'count' RETURNING value").first();
  const n = bumped ? bumped.value : 0;
  const row = await env.DB.prepare(
    'INSERT INTO wall (n, ts, device, os, browser, battery, charging, token) VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING id'
  ).bind(n, Date.now(), label.device, label.os, label.browser, battery, charging, tokenHash).first();
  await env.DB.prepare('DELETE FROM wall WHERE id <= ?').bind(row.id - KEEP).run();

  return { n, id: row.id, token, count: n };
}

async function unfell(request, env) {
  let body = {};
  try { body = await request.json(); } catch (e) { body = {}; }
  if (!Number.isInteger(body.id) || typeof body.token !== 'string' || body.token.length > 64) return { removed: false };
  const tokenHash = await sha256(body.token);
  const res = await env.DB.prepare('DELETE FROM wall WHERE id = ? AND token = ?').bind(body.id, tokenHash).run();
  return { removed: (res.meta && res.meta.changes) > 0 };
}

async function readCount(env) {
  const row = await env.DB.prepare("SELECT value FROM meta WHERE key = 'count'").first();
  return row ? row.value : 0;
}

// Every label comes from a fixed list, so nobody can write their own words onto the wall.
// The one exception is an Android model name (for example "Pixel 8" or "SM-S918B"), which Chrome on Android
// reports; it must look like a model code: letters, digits, spaces and . ( ) _ + - only, 2 to 24 characters,
// with at least one digit.
export function describe(ua, body = {}) {
  let device = 'Mystery device';
  let os = 'Some OS';
  if (/iPhone/.test(ua)) { device = 'iPhone'; os = 'iOS'; }
  else if (/iPad/.test(ua)) { device = 'iPad'; os = 'iPadOS'; }
  else if (/Android/.test(ua)) { device = /Mobile/.test(ua) ? 'Android phone' : 'Android tablet'; os = 'Android'; }
  else if (/CrOS/.test(ua)) { device = 'Chromebook'; os = 'ChromeOS'; }
  else if (/Windows/.test(ua)) { device = 'Windows PC'; os = 'Windows'; }
  else if (/Macintosh/.test(ua)) {
    // iPads ask for desktop sites and say "Macintosh"; a touch screen gives them away.
    if (body.touch === true) { device = 'iPad'; os = 'iPadOS'; } else { device = 'Mac'; os = 'macOS'; }
  }
  else if (/Linux/.test(ua)) { device = 'Linux PC'; os = 'Linux'; }

  if (os === 'Android' && typeof body.model === 'string') {
    const m = body.model.trim();
    if (/^[A-Za-z0-9][A-Za-z0-9 ()._+-]{1,23}$/.test(m) && /[0-9]/.test(m)) device = m;
  }

  let browser = 'Some browser';
  if (/Instagram/.test(ua)) browser = "Instagram's browser";
  else if (/FBAN|FBAV|FB_IAB/.test(ua)) browser = "Facebook's browser";
  else if (/Snapchat/.test(ua)) browser = "Snapchat's browser";
  else if (/TikTok|musical_ly|BytedanceWebview/.test(ua)) browser = "TikTok's browser";
  else if (/SamsungBrowser/.test(ua)) browser = 'Samsung Internet';
  else if (/DuckDuckGo/.test(ua)) browser = 'DuckDuckGo';
  else if (/EdgA|EdgiOS|Edg\//.test(ua)) browser = 'Edge';
  else if (/OPR\/|Opera/.test(ua)) browser = 'Opera';
  else if (/FxiOS|Firefox\//.test(ua)) browser = 'Firefox';
  else if (/CriOS|Chrome\//.test(ua)) browser = 'Chrome';
  else if (/Safari\//.test(ua)) browser = 'Safari';

  return { device, os, browser };
}

function allowedOrigin(origin, env) {
  const list = String(env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  return list.includes(origin);
}

function corsHeaders(origin, env) {
  const h = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  };
  if (allowedOrigin(origin, env)) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

function json(data, status, headers) {
  return new Response(JSON.stringify(data), { status, headers: { ...headers, 'Content-Type': 'application/json' } });
}

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
