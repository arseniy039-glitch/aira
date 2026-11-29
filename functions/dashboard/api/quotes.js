// GET /dashboard/api/quotes → proxies panel.aira-ai.net/api/quotes (Klopik quotes, read-only).
// Protected by _middleware.js (Basic Auth). Same X-Panel-Key auth as crm.js.
export async function onRequestGet({ env }) {
  const key = env.N8N_WEBHOOK_SECRET;
  if (!key) return new Response(JSON.stringify({ error: 'N8N_WEBHOOK_SECRET not set' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  const r = await fetch('https://panel.aira-ai.net/api/quotes', { headers: { 'X-Panel-Key': key } });
  return new Response(r.body, { status: r.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
