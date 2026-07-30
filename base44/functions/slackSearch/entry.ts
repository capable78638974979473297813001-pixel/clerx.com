// Slack search connector for Clerx.
//
// This is a backend function. It runs server-side so the user's Slack access
// token (issued via the Clerx Slack OAuth connector) stays secret — it never
// reaches the browser.
//
// What it does:
//   1. Confirm the current app user is signed in.
//   2. Pull their Slack token from the Clerx Slack connector.
//   3. If the request has no query, just report whether Slack is connected.
//   4. Otherwise, READ EVERYTHING: list the workspace's public channels and
//      pull the recent message history from each one. We do not filter by the
//      question — we hand the whole readable corpus back so the AI can phrase
//      the answer from it.
//
// The result shape (returned to the chat):
//   { connected, query, results: [{ text, channel, channelName, userName, ts }] }

import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

// ID of the "Clerx Slack" workspace connector (app-user mode).
const CONNECTOR_ID = '6a6250468e7028d4e3a881a1';

Deno.serve(async (req) => {
  try {
    // --- Authenticate the app user --------------------------------------
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // --- Read the request body (query is optional) ----------------------
    const body = await req.json().catch(() => ({}));
    const query = (body?.query || '').trim();

    // --- Get this user's Slack access token ------------------------------
    const { accessToken } = await base44.asServiceRole.connectors.getCurrentAppUserConnection(CONNECTOR_ID);
    const authHeader = { Authorization: `Bearer ${accessToken}` };

    // --- No query → connection status check -----------------------------
    // The chat uses this to poll whether Slack is linked yet.
    if (!query) {
      const r = await fetch('https://slack.com/api/auth.test', { headers: authHeader });
      const d = await r.json();
      if (!d.ok) return Response.json({ error: d.error || 'slack_error' }, { status: 400 });
      return Response.json({ connected: true, team: d.team, user: d.user });
    }

    // --- Read everything ------------------------------------------------
    // Step 1: list the workspace's public channels.
    const channelRes = await fetch(
      'https://slack.com/api/conversations.list?types=public_channel&limit=50',
      { headers: authHeader }
    );
    const channelData = await channelRes.json();
    if (!channelData.ok) return Response.json({ error: channelData.error || 'slack_error' }, { status: 400 });

    const channels = (channelData.channels || []).filter((c) => !c.is_archived).slice(0, 25);
    const results = [];

    // Step 2: pull recent history from each channel.
    for (const ch of channels) {
      try {
        const historyRes = await fetch(
          `https://slack.com/api/conversations.history?channel=${ch.id}&limit=40`,
          { headers: authHeader }
        );
        const historyData = await historyRes.json();
        if (!historyData.ok) continue;
        for (const m of (historyData.messages || [])) {
          results.push({
            text: m.text,
            channel: ch.name,
            channelName: ch.name,
            userName: m.username || m.user,
            ts: m.ts,
          });
        }
      } catch {
        // If one channel fails, skip it and keep going.
      }
    }

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});