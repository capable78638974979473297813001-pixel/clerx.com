import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function Press() {
  return (
    <ContentPage
      eyebrow="Company · Press"
      title="Press & media"
      lead="Everything you need to write about Clerx, in one place."
    >
      <h2>The short version</h2>
      <p>
        Clerx is the search engine for your own company. Small business owners connect
        their existing tools — Slack, Notion, Drive, email — and Clerx answers their
        team's questions instead of the founder doing it. Owners hand out access codes
        and control exactly what the AI can see.
      </p>
      <h2>Brand assets</h2>
      <p>
        Logo, wordmark, and color tokens are available on request. Our palette is
        Midnight Obsidian (#0A0B0D) and Electric Amber (#FFB800). Write to us and we'll
        send a clean kit.
      </p>
      <h2>Contact</h2>
      <p>
        For interviews, quotes, or anything media-related, reach <a href="mailto:press@clerx.ai">press@clerx.ai</a>.
        A real person will get back to you, usually within a day.
      </p>
    </ContentPage>
  );
}