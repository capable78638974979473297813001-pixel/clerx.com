import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function Docs() {
  return (
    <ContentPage
      eyebrow="Resources · Docs"
      title="Getting started with Clerx"
      lead="Connect your stack, hand out codes, and let it start answering. Here's the whole flow."
    >
      <h2>1. Connect your tools</h2>
      <p>
        From your owner dashboard, connect Slack, Notion, Google Drive, and your inbox.
        Clerx reads and indexes them in the background — no data moves out of where it
        already lives. Most setups finish in under a minute.
      </p>
      <h2>2. Draw your access lines</h2>
      <p>
        Decide which folders, channels, and docs each role can reach. Restricted areas
        are invisible to Clerx for that team — it simply won't answer from them.
      </p>
      <h2>3. Generate access codes</h2>
      <p>
        Each employee gets a code like <span className="font-mono text-amber">CLERX-7F2A</span>.
        They enter it once, and Clerx scopes itself to everything you allowed for them.
        Codes can expire or be revoked instantly.
      </p>
      <h2>4. Let it answer</h2>
      <p>
        Your team asks questions the way they already ask you. Clerx reads across the
        connected sources, writes a plain answer, and links back to where each piece
        came from. You stop being the search engine.
      </p>
      <p>Need the deep technical detail? Write to <a href="mailto:docs@clerx.ai">docs@clerx.ai</a>.</p>
    </ContentPage>
  );
}