import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const CONNECTOR_ID = '6a66a4fce914088bfd095f27';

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

    const listUrl = `https://gmail.googleapis.com/gmail/v1/users/me/messages?q=${encodeURIComponent(query)}&maxResults=10`;
    const lr = await fetch(listUrl, { headers: authHeader });
    const ld = await lr.json();
    if (!lr.ok) return Response.json({ error: ld.error?.message || 'gmail_error' }, { status: 400 });

    const messages = ld.messages || [];
    const results = [];
    for (const m of messages) {
      try {
        const mr = await fetch(
          `https://gmail.googleapis.com/gmail/v1/users/me/messages/${m.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`,
          { headers: authHeader }
        );
        if (!mr.ok) continue;
        const md = await mr.json();
        const headers = md.payload?.headers || [];
        const get = (name) => headers.find((h) => h.name?.toLowerCase() === name)?.value || '';
        results.push({
          subject: get('subject') || '(no subject)',
          from: get('from'),
          date: get('date'),
          snippet: (md.snippet || '').replace(/\s+/g, ' ').trim().slice(0, 300),
          url: `https://mail.google.com/mail/u/0/#inbox/${m.id}`,
        });
      } catch {}
    }

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});