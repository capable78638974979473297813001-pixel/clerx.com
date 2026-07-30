// Notion search connector for Clerx.
//
// Backend function — runs server-side so the user's Notion token (from the
// Clerx Notion OAuth connector) stays secret.
//
// What it does:
//   1. Confirm the current app user is signed in.
//   2. Pull their Notion token from the Clerx Notion connector.
//   3. If no query, just report whether Notion is connected.
//   4. Otherwise, READ EVERYTHING: Notion's search endpoint with an empty
//      query returns every page the integration can see. For each page we
//      also fetch its block tree so the AI reads the actual body text, not
//      just the title. Nothing is filtered by the question.
//
// Result shape:
//   { connected, query, results: [{ id, title, url, ts, snippet }] }

import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

// ID of the "Clerx Notion" workspace connector (app-user mode).
const CONNECTOR_ID = '6a6361800a193f2bafe7733f';

// Turn a single Notion block object into plain text.
// Notion blocks come in many types (paragraph, heading, bullet, etc.) — each
// stores its text under `block.type.rich_text` (or `.title`). This pulls the
// plain text out of any of them.
function blockToText(block) {
  const content = block?.[block?.type];
  if (!content) return '';
  const rich = content.rich_text || content.text || [];
  if (Array.isArray(rich)) return rich.map((r) => r.plain_text || '').join('');
  if (Array.isArray(content.title)) return content.title.map((r) => r.plain_text || '').join('');
  return '';
}

Deno.serve(async (req) => {
  try {
    // --- Authenticate the app user --------------------------------------
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // --- Read the request body ------------------------------------------
    const body = await req.json().catch(() => ({}));
    const query = (body?.query || '').trim();

    // --- Get this user's Notion access token ----------------------------
    const { accessToken } = await base44.asServiceRole.connectors.getCurrentAppUserConnection(CONNECTOR_ID);
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Notion-Version': '2022-06-28',
    };

    // --- No query → connection status check -----------------------------
    if (!query) {
      const r = await fetch('https://api.notion.com/v1/users/me', { headers });
      const d = await r.json();
      if (!r.ok) return Response.json({ error: d.message || 'notion_error' }, { status: 400 });
      return Response.json({ connected: true, workspace: d.name, user: d.name });
    }

    // --- Read everything ------------------------------------------------
    // Notion's search is a POST. With no `query` field it returns ALL pages
    // the integration has access to (up to page_size).
    const searchRes = await fetch('https://api.notion.com/v1/search', {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ page_size: 100 }),
    });
    const searchData = await searchRes.json();
    if (!searchRes.ok) return Response.json({ error: searchData.message || 'notion_error' }, { status: 400 });

    const results = [];
    for (const page of (searchData.results || [])) {
      if (page.object !== 'page') continue;

      // Title lives in a few possible places depending on the page type.
      const title =
        page.properties?.title?.title?.[0]?.plain_text ||
        page.title?.[0]?.plain_text ||
        'Untitled';

      const item = { id: page.id, title, url: page.url, ts: page.last_edited_time, snippet: '' };

      // Fetch the page's blocks so we read the real body text.
      try {
        const blocksRes = await fetch(
          `https://api.notion.com/v1/blocks/${page.id}/children?page_size=100`,
          { headers }
        );
        if (blocksRes.ok) {
          const blocksData = await blocksRes.json();
          const texts = (blocksData.results || []).map(blockToText).filter((t) => t);
          item.snippet = texts.join('  ').slice(0, 3000);
        }
      } catch {
        // Skip the body if it can't be fetched; keep the title.
      }

      results.push(item);
    }

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});