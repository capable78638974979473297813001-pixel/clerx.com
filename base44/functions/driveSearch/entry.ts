import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const CONNECTOR_ID = '6a66a352287c4a627760b32e';

// Google Workspace docs that can be exported to readable text via the Drive API.
const EXPORTABLE = {
  'application/vnd.google-apps.document': 'text/plain',
  'application/vnd.google-apps.spreadsheet': 'text/csv',
  'application/vnd.google-apps.presentation': 'text/plain',
};

const TYPE_LABEL = {
  'application/vnd.google-apps.document': 'Doc',
  'application/vnd.google-apps.spreadsheet': 'Sheet',
  'application/vnd.google-apps.presentation': 'Slides',
  'application/vnd.google-apps.folder': 'Folder',
};

// Common words that carry no search signal — strip them so keyword matching is broader.
const STOP = new Set([
  'the','a','an','and','or','but','is','are','was','were','be','been','being','to','of','in','on','at','for','with','from','by','as','it','its','this','that','these','those','what','whats','who','whos','where','when','why','how','do','does','did','can','could','would','should','will','our','my','your','their','i','we','you','they','me','us','them','have','has','had','if','then','so','not','no','yes','about','into','over','under','up','down','out','which','there','here','just','any','all','some','more','most','such','than','too','very','can','tell','give','show','find','get','make','know'
]);

// Turn a natural-language question into search keywords for Drive's `contains` operator.
function keywords(query) {
  const words = query.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/)
    .filter(w => w.length > 2 && !STOP.has(w));
  return [...new Set(words)].slice(0, 6);
}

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
      const r = await fetch('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)', { headers: authHeader });
      if (!r.ok) return Response.json({ error: 'drive_error' }, { status: 400 });
      const d = await r.json();
      return Response.json({ connected: true, user: d.user?.displayName });
    }

    const kw = keywords(query);
    // Build a broad query: match any keyword in name OR full content. Falls back to
    // the raw query if no keywords survived (keeps a single-term search working).
    const terms = kw.length ? kw : [query.toLowerCase()];
    const clauses = terms.flatMap(w => [`name contains '${w.replace(/'/g, "\\'")}'`, `fullText contains '${w.replace(/'/g, "\\'")}'`]);
    const q = `(${clauses.join(' or ')}) and trashed = false`;
    const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,mimeType,webViewLink,modifiedTime)&pageSize=20&orderBy=modifiedTime desc`;
    const r = await fetch(url, { headers: authHeader });
    const d = await r.json();
    if (!r.ok) return Response.json({ error: d.error?.message || 'drive_error' }, { status: 400 });

    const files = (d.files || []).filter(f => f.mimeType !== 'application/vnd.google-apps.folder');
    const results = [];
    for (const f of files) {
      const item = {
        name: f.name,
        type: TYPE_LABEL[f.mimeType] || f.mimeType || 'File',
        url: f.webViewLink,
        snippet: '',
      };
      const exportMime = EXPORTABLE[f.mimeType];
      if (exportMime) {
        try {
          const er = await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}/export?mimeType=${encodeURIComponent(exportMime)}`, { headers: authHeader });
          if (er.ok) {
            const text = await er.text();
            item.snippet = text.replace(/\s+/g, ' ').trim().slice(0, 1500);
          }
        } catch {}
      }
      results.push(item);
    }

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});