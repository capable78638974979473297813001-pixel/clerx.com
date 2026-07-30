import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const CONNECTOR_ID = '6a6361800a193f2bafe7733f';

// Extract plain text from a Notion block.
function blockText(block) {
  const t = block?.[block?.type];
  if (!t) return '';
  const rich = t.rich_text || t.text || [];
  if (Array.isArray(rich)) return rich.map((r) => r.plain_text || '').join('');
  if (Array.isArray(t.title)) return t.title.map((r) => r.plain_text || '').join('');
  return '';
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const query = (body?.query || '').trim();

    const { accessToken } = await base44.asServiceRole.connectors.getCurrentAppUserConnection(CONNECTOR_ID);
    const headers = { Authorization: `Bearer ${accessToken}`, 'Notion-Version': '2022-06-28' };

    // No query = connection/status check
    if (!query) {
      const r = await fetch('https://api.notion.com/v1/users/me', { headers });
      const d = await r.json();
      if (!r.ok) return Response.json({ error: d.message || 'notion_error' }, { status: 400 });
      return Response.json({ connected: true, workspace: d.name, user: d.name });
    }

    // Broad search across the whole accessible workspace. Notion's search is a POST.
    const r = await fetch('https://api.notion.com/v1/search', {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, page_size: 50 }),
    });
    const d = await r.json();
    if (!r.ok) return Response.json({ error: d.message || 'notion_error' }, { status: 400 });

    const results = [];
    for (const p of (d.results || [])) {
      if (p.object !== 'page') continue;
      const title = p.properties?.title?.title?.[0]?.plain_text || p.title?.[0]?.plain_text || 'Untitled';
      const item = { id: p.id, title, url: p.url, ts: p.last_edited_time, snippet: '' };
      // Fetch the page's block content so the AI reads the actual text, not just the title.
      try {
        const br = await fetch(`https://api.notion.com/v1/blocks/${p.id}/children?page_size=100`, { headers });
        if (br.ok) {
          const bd = await br.json();
          const texts = (bd.results || []).map(blockText).filter((t) => t).slice(0, 25);
          item.snippet = texts.join('  ').slice(0, 2500);
        }
      } catch {}
      results.push(item);
    }

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});