// GET /dashboard/api/nokia-detail?type=...&id=... → proxies /nokia/hub/detail (card detail data).
// Protected by _middleware.js (Basic Auth). Auth to panel: X-Panel-Key = N8N_WEBHOOK_SECRET.
export async function onRequestGet({ request, env }) {
  const key = env.N8N_WEBHOOK_SECRET;
  if (!key) return new Response(JSON.stringify({ error: 'N8N_WEBHOOK_SECRET not set' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  const q = new URL(request.url).search;
  const r = await fetch('https://panel.aira-ai.net/nokia/hub/detail' + q, { headers: { 'X-Panel-Key': key } });
  return new Response(r.body, { status: r.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
