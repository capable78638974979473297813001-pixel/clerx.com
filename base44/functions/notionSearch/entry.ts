import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const CONNECTOR_ID = '6a6361800a193f2bafe7733f';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const query = (body?.query || '').trim();

    const { accessToken } = await base44.asServiceRole.connectors.getCurrentAppUserConnection(CONNECTOR_ID);

    // No query = connection/status check
    if (!query) {
      const r = await fetch('https://api.notion.com/v1/users/me', {
        headers: { Authorization: `Bearer ${accessToken}`, 'Notion-Version': '2022-06-28' },
      });
      const d = await r.json();
      if (!r.ok) return Response.json({ error: d.message || 'notion_error' }, { status: 400 });
      return Response.json({ connected: true, workspace: d.name, user: d.name });
    }

    const url = `https://api.notion.com/v1/search?query=${encodeURIComponent(query)}&page_size=20`;
    const r = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}`, 'Notion-Version': '2022-06-28' } });
    const d = await r.json();
    if (!r.ok) return Response.json({ error: d.message || 'notion_error' }, { status: 400 });

    const results = (d.results || []).map((p) => ({
      id: p.id,
      title: p.properties?.title?.title?.[0]?.plain_text || p.title?.[0]?.plain_text || 'Untitled',
      url: p.url,
      ts: p.last_edited_time,
    }));

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});