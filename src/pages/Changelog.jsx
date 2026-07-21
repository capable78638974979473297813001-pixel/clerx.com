import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function Changelog() {
  return (
    <ContentPage
      eyebrow="Resources · Changelog"
      title="What we shipped"
      lead="The honest list of what's new in Clerx. Newest first."
    >
      <h2>July 2026</h2>
      <p>
        <strong>Source threads.</strong> Every answer now links back to the exact Slack
        thread, Notion doc, or Drive file it came from — so you can verify before you
        trust it.
      </p>
      <p>
        <strong>Revocable access codes.</strong> Revoke an employee's code and their
        access disappears instantly, no password chasing.
      </p>
      <h2>June 2026</h2>
      <p>
        <strong>Faster indexing.</strong> Drive and Notion now refresh in the background
        as things change, instead of on a nightly sweep.
      </p>
      <p>
        <strong>Gmail connector.</strong> Clerx can now read and answer from your shared
        inbox, scoped to the access profile you set.
      </p>
      <h2>May 2026</h2>
      <p>
        <strong>Clerx, publicly.</strong> We opened up to small businesses beyond our
        first ten. The pitch hasn't changed: stop being the search engine for your own
        company.
      </p>
    </ContentPage>
  );
}