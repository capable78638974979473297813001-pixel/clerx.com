import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const CONNECTOR_ID = '6a66a4fce914088bfd095f27';

// Recursively pull the first text/plain body out of a Gmail payload.
function bodyText(payload) {
  if (!payload) return '';
  if (payload.mimeType === 'text/plain' && payload.body?.data) {
    try {
      return atob(payload.body.data.replace(/-/g, '+').replace(/_/g, '/'));
    } catch {}
  }
  if (payload.parts) {
    for (const part of payload.parts) {
      const t = bodyText(part);
      if (t) return t;
    }
  }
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
    const authHeader = { Authorization: `Bearer ${accessToken}` };

    // No query = connection/status check
    if (!query) {
      const r = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/profile', { headers: authHeader });
      if (!r.ok) return Response.json({ error: 'gmail_error' }, { status: 400 });
      const d = await r.json();
      return Response.json({ connected: true, user: d.emailAddress });
    }

    // Broader pull: more messages, then fetch the full body for each.
    const listUrl = `https://gmail.googleapis.com/gmail/v1/users/me/messages?q=${encodeURIComponent(query)}&maxResults=25`;
    const lr = await fetch(listUrl, { headers: authHeader });
    const ld = await lr.json();
    if (!lr.ok) return Response.json({ error: ld.error?.message || 'gmail_error' }, { status: 400 });

    const messages = ld.messages || [];
    const results = [];
    for (const m of messages) {
      try {
        const mr = await fetch(
          `https://gmail.googleapis.com/gmail/v1/users/me/messages/${m.id}?format=full&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`,
          { headers: authHeader }
        );
        if (!mr.ok) continue;
        const md = await mr.json();
        const headers = md.payload?.headers || [];
        const get = (name) => headers.find((h) => h.name?.toLowerCase() === name)?.value || '';
        const full = bodyText(md.payload) || (md.snippet || '');
        results.push({
          subject: get('subject') || '(no subject)',
          from: get('from'),
          date: get('date'),
          snippet: full.replace(/\s+/g, ' ').trim().slice(0, 2500),
          url: `https://mail.google.com/mail/u/0/#inbox/${m.id}`,
        });
      } catch {}
    }

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});