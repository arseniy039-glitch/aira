// GET /dashboard/api/decisions -> klopik-inbox read endpoint on the VPS, behind
// Basic Auth (functions/dashboard/_middleware.js). Read-only: open + answered decisions.
// Env KLOPIK_INBOX_SECRET = VPS_CMD_SECRET. The VPS path /klopik/decisions needs the
// same public cloudflared route as /klopik/inbox (B1 pending); until then returns route:'pending'.
export async function onRequestGet({ env }) {
  const secret = env.KLOPIK_INBOX_SECRET;
  if (!secret) {
    return json({ decisions: [], route: 'no-secret' });
  }
  try {
    const r = await fetch('https://n8n.aira-ai.net/klopik/decisions?secret=' + encodeURIComponent(secret), {
      cf: { cacheTtl: 0 },
    });
    if (!r.ok) return json({ decisions: [], route: 'pending', status: r.status });
    const data = await r.json();
    return json({ decisions: data.decisions || [], route: 'live' });
  } catch (e) {
    return json({ decisions: [], route: 'pending', error: String(e).slice(0, 120) });
  }
}

function json(obj) {
  return new Response(JSON.stringify(obj), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
