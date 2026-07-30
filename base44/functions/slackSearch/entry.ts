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

    // Broader message pull across the whole workspace.
    const url = `https://slack.com/api/search.messages?query=${encodeURIComponent(query)}&count=50`;
    const r = await fetch(url, { headers: authHeader });
    const d = await r.json();
    if (!d.ok) return Response.json({ error: d.error || 'slack_error' }, { status: 400 });

    const matches = (d.messages?.matches || []).map((m) => ({
      text: m.text,
      channel: m.channel?.name || m.channel_id || m.channel,
      channelName: m.channel?.name,
      userName: m.username,
      permalink: m.permalink,
      ts: m.ts,
    }));

    return Response.json({ connected: true, query, results: matches });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});