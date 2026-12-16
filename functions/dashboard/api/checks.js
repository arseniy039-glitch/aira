// GET /dashboard/api/checks -> klopik-inbox read endpoint on the VPS (MON1 self-check).
// Behind Basic Auth (functions/dashboard/_middleware.js). Read-only traffic-light of the
// synthetic e2e checks. Env KLOPIK_INBOX_SECRET = VPS_CMD_SECRET.
export async function onRequestGet({ env }) {
  const secret = env.KLOPIK_INBOX_SECRET;
  if (!secret) return json({ checks: [], route: 'no-secret' });
  try {
    const r = await fetch('https://n8n.aira-ai.net/klopik/checks?secret=' + encodeURIComponent(secret), { cf: { cacheTtl: 0 } });
    if (!r.ok) return json({ checks: [], route: 'pending', status: r.status });
    const data = await r.json();
    return json({ checks: data.checks || [], route: 'live' });
  } catch (e) {
    return json({ checks: [], route: 'pending', error: String(e).slice(0, 120) });
  }
}
function json(obj) {
  return new Response(JSON.stringify(obj), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
