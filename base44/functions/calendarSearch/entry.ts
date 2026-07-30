import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const CONNECTOR_ID = '6a66a4f97fee2afa804aa16e';

function fmtTime(ts) {
  if (!ts) return '';
  const d = ts.dateTime ? new Date(ts.dateTime) : ts.date ? new Date(ts.date) : null;
  return d ? d.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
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

    // Search across recent past AND upcoming events so the AI can answer
    // "what happened" as well as "what's next".
    const now = new Date();
    const timeMin = new Date(now.getTime() - 120 * 24 * 60 * 60 * 1000).toISOString(); // ~4 months back
    const timeMax = new Date(now.getTime() + 120 * 24 * 60 * 60 * 1000).toISOString(); // ~4 months ahead
    let url = `https://www.googleapis.com/calendar/v3/calendars/primary/events?maxResults=100&singleEvents=true&orderBy=startTime&timeMin=${encodeURIComponent(timeMin)}&timeMax=${encodeURIComponent(timeMax)}`;
    if (query) url += `&q=${encodeURIComponent(query)}`;

    const r = await fetch(url, { headers: authHeader });
    const d = await r.json();
    if (!r.ok) return Response.json({ error: d.error?.message || 'calendar_error' }, { status: 400 });

    const events = d.items || [];
    const results = events
      .filter((e) => e.status !== 'cancelled')
      .map((e) => ({
        summary: e.summary || '(no title)',
        start: fmtTime(e.start),
        end: fmtTime(e.end),
        location: e.location || '',
        description: (e.description || '').replace(/\s+/g, ' ').trim().slice(0, 1200),
        attendees: (e.attendees || []).filter((a) => !a.self).map((a) => a.email),
        url: e.htmlLink,
      }));

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});