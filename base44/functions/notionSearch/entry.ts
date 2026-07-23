import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const CONNECTOR_ID = '6a6290f80536e252e3266116';
const NOTION_VERSION = '2022-06-28';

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
        headers: { Authorization: `Bearer ${accessToken}`, 'Notion-Version': NOTION_VERSION },
      });
      const d = await r.json();
      if (!d.id) return Response.json({ error: d.message || 'notion_error' }, { status: 400 });
      return Response.json({ connected: true, workspace: d?.bot?.workspace_name || 'Notion' });
    }

    // Search across shared pages & databases
    const r = await fetch('https://api.notion.com/v1/search', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Notion-Version': NOTION_VERSION,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, page_size: 15 }),
    });
    const d = await r.json();
    if (!d.results) return Response.json({ error: d.message || 'notion_error' }, { status: 400 });

    const results = (d.results || []).map((p) => {
      const title =
        p.object === 'page'
          ? (p.properties?.title?.title?.[0]?.plain_text ||
             p.properties?.Name?.title?.[0]?.plain_text ||
             p.properties?.['Page title']?.title?.[0]?.plain_text ||
             'Untitled')
          : (p.title?.[0]?.plain_text || p.name || 'Database');
      return {
        id: p.id,
        object: p.object,
        title,
        url: p.url,
        lastEdited: p.last_edited_time,
      };
    });

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});