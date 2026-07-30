// Gmail search connector for Clerx.
//
// Backend function — runs server-side so the user's Google token (from the
// Clerx Gmail OAuth connector) stays secret.
//
// What it does:
//   1. Confirm the current app user is signed in.
//   2. Pull their Google token from the Clerx Gmail connector.
//   3. If no query, just report whether Gmail is connected.
//   4. Otherwise, READ EVERYTHING: list the most recent messages in the
//      inbox (no search filter) and fetch the full body of each so the AI
//      reads the actual email text, not just the snippet.
//
// Result shape:
//   { connected, query, results: [{ subject, from, date, snippet, url }] }

import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

// ID of the "Clerx Gmail" workspace connector (app-user mode).
const CONNECTOR_ID = '6a66a4fce914088bfd095f27';

// Gmail bodies are nested — a message can have multipart payloads with
// several parts. This walks the payload tree and returns the first
// text/plain part it finds, decoded from base64url.
function payloadToText(payload) {
  if (!payload) return '';

  if (payload.mimeType === 'text/plain' && payload.body?.data) {
    try {
      // Gmail encodes body data as base64url; convert to plain base64 then decode.
      return atob(payload.body.data.replace(/-/g, '+').replace(/_/g, '/'));
    } catch {
      return '';
    }
  }

  if (payload.parts) {
    for (const part of payload.parts) {
      const text = payloadToText(part);
      if (text) return text;
    }
  }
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

    // --- Get this user's Google access token ----------------------------
    const { accessToken } = await base44.asServiceRole.connectors.getCurrentAppUserConnection(CONNECTOR_ID);
    const authHeader = { Authorization: `Bearer ${accessToken}` };

    // --- No query → connection status check -----------------------------
    if (!query) {
      const r = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/profile', { headers: authHeader });
      if (!r.ok) return Response.json({ error: 'gmail_error' }, { status: 400 });
      const d = await r.json();
      return Response.json({ connected: true, user: d.emailAddress });
    }

    // --- Read everything ------------------------------------------------
    // List the most recent messages with no search query.
    const listRes = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=30', { headers: authHeader });
    const listData = await listRes.json();
    if (!listRes.ok) return Response.json({ error: listData.error?.message || 'gmail_error' }, { status: 400 });

    const results = [];
    for (const m of (listData.messages || [])) {
      try {
        // Fetch the full message so we can read Subject, From, Date, and the body.
        const msgRes = await fetch(
          `https://gmail.googleapis.com/gmail/v1/users/me/messages/${m.id}?format=full&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`,
          { headers: authHeader }
        );
        if (!msgRes.ok) continue;
        const msg = await msgRes.json();

        const headers = msg.payload?.headers || [];
        const getHeader = (name) => headers.find((h) => h.name?.toLowerCase() === name)?.value || '';

        const body = payloadToText(msg.payload) || (msg.snippet || '');
        results.push({
          subject: getHeader('subject') || '(no subject)',
          from: getHeader('from'),
          date: getHeader('date'),
          snippet: body.replace(/\s+/g, ' ').trim().slice(0, 3000),
          url: `https://mail.google.com/mail/u/0/#inbox/${m.id}`,
        });
      } catch {
        // Skip a message if it fails; keep going.
      }
    }

    return Response.json({ connected: true, query, results });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});