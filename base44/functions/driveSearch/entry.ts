// Google Drive search connector for Clerx.
//
// Backend function — runs server-side so the user's Google token (from the
// Clerx Drive OAuth connector) stays secret.
//
// What it does:
//   1. Confirm the current app user is signed in.
//   2. Pull their Google token from the Clerx Drive connector.
//   3. If no query, just report whether Drive is connected.
//   4. Otherwise, READ EVERYTHING: list every non-trashed file in the user's
//      Drive and, for Google Docs / Sheets / Slides, export the actual text
//      content so the AI reads the document, not just the filename. Nothing
//      is filtered by the question.
//
// Result shape:
//   { connected, query, results: [{ name, type, url, snippet }] }

import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

// ID of the "Clerx Drive" workspace connector (app-user mode).
const CONNECTOR_ID = '6a66a352287c4a627760b32e';

// Google Workspace files can be exported to plain text via the Drive API.
// Map each Workspace MIME type to the format we export it as.
const EXPORT_MIME = {
  'application/vnd.google-apps.document': 'text/plain',     // Google Docs
  'application/vnd.google-apps.spreadsheet': 'text/csv',    // Google Sheets
  'application/vnd.google-apps.presentation': 'text/plain', // Google Slides
};

// Friendlier labels for the result type field.
const TYPE_LABEL = {
  'application/vnd.google-apps.document': 'Doc',
  'application/vnd.google-apps.spreadsheet': 'Sheet',
  'application/vnd.google-apps.presentation': 'Slides',
  'application/vnd.google-apps.folder': 'Folder',
};

Deno.serve(async (req) => {
  try {
    // --- Authenticate the app user --------------------------------------
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // --- Read the request body ------------------------------------------
    const body = await req.json().catch(() => ({}));
    const query = (body?.query || '').trim();

    // --- Get this user's Google access token ----------------------------
    const { accessToken } = await base44.asServiceRole.connectors.getCurrentAppUserConnection(CONNECTOR_ID);
    const authHeader = { Authorization: `Bearer ${accessToken}` };

    // --- No query → connection status check -----------------------------
    if (!query) {
      const r = await fetch('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)', { headers: authHeader });
      if (!r.ok) return Response.json({ error: 'drive_error' }, { status: 400 });
      const d = await r.json();
      return Response.json({ connected: true, user: d.user?.displayName });
    }

    // --- Read everything ------------------------------------------------
    // List all non-trashed files, newest first. No content/name filter — we
    // want the whole Drive.
    const listUrl =
      'https://www.googleapis.com/drive/v3/files?q=' +
      encodeURIComponent('trashed = false') +
      '&fields=files(id,name,mimeType,webViewLink,modifiedTime)&pageSize=50&orderBy=modifiedTime desc';
    const listRes = await fetch(listUrl, { headers: authHeader });
    const listData = await listRes.json();
    if (!listRes.ok) return Response.json({ error: listData.error?.message || 'drive_error' }, { status: 400 });

    // Skip folders — they carry no text content.
    const files = (listData.files || []).filter((f) => f.mimeType !== 'application/vnd.google-apps.folder');
    const results = [];

    for (const f of files) {
      const item = {
        name: f.name,
        type: TYPE_LABEL[f.mimeType] || f.mimeType || 'File',
        url: f.webViewLink,
        snippet: '',
      };

      // For Google Docs/Sheets/Slides, export the actual text content.
      const exportMime = EXPORT_MIME[f.mimeType];
      if (exportMime) {
        try {
          const exportRes = await fetch(
            `https://www.googleapis.com/drive/v3/files/${f.id}/export?mimeType=${encodeURIComponent(exportMime)}`,
            { headers: authHeader }
          );
          if (exportRes.ok) {
            const text = await exportRes.text();
            item.snippet = text.replace(/\s+/g, ' ').trim().slice(0, 3000);
          }
        } catch {
          // Skip the body if export fails; keep the filename.
        }
      }

      results.push(item);
    }

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});