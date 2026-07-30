import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const CONNECTOR_ID = '6a6250468e7028d4e3a881a1';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const query = (body?.query || '').trim();

    const { accessToken } = await base44.asServiceRole.connectors.getCurrentAppUserConnection(CONNECTOR_ID);
    const authHeader = { Authorization: `Bearer ${accessToken}` };

    // No query = connection/status check
    if (!query) {
      const r = await fetch('https://slack.com/api/auth.test', { headers: authHeader });
      const d = await r.json();
      if (!d.ok) return Response.json({ error: d.error || 'slack_error' }, { status: 400 });
      return Response.json({ connected: true, team: d.team, user: d.user });
    }

    // Read everything: list channels, pull recent history from each.
    const cr = await fetch('https://slack.com/api/conversations.list?types=public_channel&limit=50', { headers: authHeader });
    const cd = await cr.json();
    if (!cd.ok) return Response.json({ error: cd.error || 'slack_error' }, { status: 400 });

    const channels = (cd.channels || []).filter((c) => !c.is_archived).slice(0, 25);
    const results = [];
    for (const ch of channels) {
      try {
        const hr = await fetch(`https://slack.com/api/conversations.history?channel=${ch.id}&limit=40`, { headers: authHeader });
        const hd = await hr.json();
        if (!hd.ok) continue;
        for (const m of (hd.messages || [])) {
          results.push({
            text: m.text,
            channel: ch.name,
            channelName: ch.name,
            userName: m.username || m.user,
            ts: m.ts,
          });
        }
      } catch {}
    }

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});