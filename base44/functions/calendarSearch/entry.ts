// Google Calendar search connector for Clerx.
//
// Backend function — runs server-side so the user's Google token (from the
// Clerx Calendar OAuth connector) stays secret.
//
// What it does:
//   1. Confirm the current app user is signed in.
//   2. Pull their Google token from the Clerx Calendar connector.
//   3. If no query, just report whether Calendar is connected.
//   4. Otherwise, READ EVERYTHING: list every event in a window from ~4
//      months ago to ~4 months ahead — no text filter — so the AI can answer
//      both "what happened" and "what's coming up".
//
// Result shape:
//   { connected, query, results: [{ summary, start, end, location, description, attendees, url }] }

import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

// ID of the "Clerx Calendar" workspace connector (app-user mode).
const CONNECTOR_ID = '6a66a4f97fee2afa804aa16e';

// Calendar events can start at a date (all-day) or a datetime (timed).
// Normalize either into a short, readable string like "Jul 3, 2:00 PM".
function formatTime(when) {
  if (!when) return '';
  const date = when.dateTime ? new Date(when.dateTime) : when.date ? new Date(when.date) : null;
  if (!date) return '';
  return date.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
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

    // --- Get this user's Google access token ----------------------------
    const { accessToken } = await base44.asServiceRole.connectors.getCurrentAppUserConnection(CONNECTOR_ID);
    const authHeader = { Authorization: `Bearer ${accessToken}` };

    // --- No query → connection status check -----------------------------
    if (!query) {
      const r = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary', { headers: authHeader });
      if (!r.ok) return Response.json({ error: 'calendar_error' }, { status: 400 });
      const d = await r.json();
      return Response.json({ connected: true, user: d.summary });
    }

    // --- Read everything ------------------------------------------------
    // Build a time window: ~4 months back to ~4 months ahead.
    const now = new Date();
    const msPerDay = 24 * 60 * 60 * 1000;
    const timeMin = new Date(now.getTime() - 120 * msPerDay).toISOString();
    const timeMax = new Date(now.getTime() + 120 * msPerDay).toISOString();

    const url =
      'https://www.googleapis.com/calendar/v3/calendars/primary/events' +
      '?maxResults=250&singleEvents=true&orderBy=startTime' +
      '&timeMin=' + encodeURIComponent(timeMin) +
      '&timeMax=' + encodeURIComponent(timeMax);

    const r = await fetch(url, { headers: authHeader });
    const d = await r.json();
    if (!r.ok) return Response.json({ error: d.error?.message || 'calendar_error' }, { status: 400 });

    // Drop cancelled events; keep everything else with all its details.
    const results = (d.items || [])
      .filter((e) => e.status !== 'cancelled')
      .map((e) => ({
        summary: e.summary || '(no title)',
        start: formatTime(e.start),
        end: formatTime(e.end),
        location: e.location || '',
        description: (e.description || '').replace(/\s+/g, ' ').trim().slice(0, 1500),
        attendees: (e.attendees || []).filter((a) => !a.self).map((a) => a.email),
        url: e.htmlLink,
      }));

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});