// GET  /dashboard/api/feedback[?notion_id=] → proxies panel.aira-ai.net/api/feedback (Klopik task answers)
// POST /dashboard/api/feedback → store Arseniy's answer to a task card in klopik.db (table task_feedback)
// Protected by _middleware.js (Basic Auth). Same X-Panel-Key auth as quotes.js / crm.js. HB1.
export async function onRequestGet({ request, env }) {
  const key = env.N8N_WEBHOOK_SECRET;
  if (!key) return json({ error: 'N8N_WEBHOOK_SECRET not set' }, 500);
  const q = new URL(request.url).search;
  const r = await fetch('https://panel.aira-ai.net/api/feedback' + q, { headers: { 'X-Panel-Key': key } });
  return new Response(r.body, { status: r.status, headers: jsonHeaders() });
}

export async function onRequestPost({ request, env }) {
  const key = env.N8N_WEBHOOK_SECRET;
  if (!key) return json({ error: 'N8N_WEBHOOK_SECRET not set' }, 500);
  const body = await request.text();
  if (body.length > 4000) return json({ error: 'too_large' }, 413);
  const r = await fetch('https://panel.aira-ai.net/api/feedback', {
    method: 'POST', headers: { 'X-Panel-Key': key, 'Content-Type': 'application/json' }, body,
  });
  return new Response(r.body, { status: r.status, headers: jsonHeaders() });
}

function jsonHeaders() {
  return { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
}
function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: jsonHeaders() });
}
