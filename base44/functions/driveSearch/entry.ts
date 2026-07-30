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

    // Read everything: list all non-trashed files, export text for the readable ones.
    const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent('trashed = false')}&fields=files(id,name,mimeType,webViewLink,modifiedTime)&pageSize=50&orderBy=modifiedTime desc`;
    const r = await fetch(url, { headers: authHeader });
    const d = await r.json();
    if (!r.ok) return Response.json({ error: d.error?.message || 'drive_error' }, { status: 400 });

    const files = (d.files || []).filter((f) => f.mimeType !== 'application/vnd.google-apps.folder');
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
            item.snippet = text.replace(/\s+/g, ' ').trim().slice(0, 3000);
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