// GET /dashboard/api/nokia-now → proxies /nokia/hub/now (Nokia panel data for Aira Hub).
// Protected by _middleware.js (Basic Auth). Auth to panel: X-Panel-Key = N8N_WEBHOOK_SECRET.
export async function onRequestGet({ env }) {
  const key = env.N8N_WEBHOOK_SECRET;
  if (!key) return new Response(JSON.stringify({ error: 'N8N_WEBHOOK_SECRET not set' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  const r = await fetch('https://panel.aira-ai.net/nokia/hub/now', { headers: { 'X-Panel-Key': key } });
  return new Response(r.body, { status: r.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
