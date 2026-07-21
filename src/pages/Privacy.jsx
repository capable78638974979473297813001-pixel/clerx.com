import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function Privacy() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Privacy policy"
      lead="Plain language, because the fancy version says the same thing."
    >
      <h2>What we collect</h2>
      <p>
        When you connect tools like Slack, Notion, or Drive, Clerx reads from them
        through their official APIs to answer your team's questions. We store your
        account email, your access configuration, and logs of questions and answers — so
        you can audit who asked what.
      </p>
      <h2>What we don't do</h2>
      <ul className="ml-5 list-disc space-y-1.5">
        <li>We don't sell your data, ever.</li>
        <li>We don't train public models on your content.</li>
        <li>We don't share your data across customers.</li>
      </ul>
      <h2>Your control</h2>
      <p>
        You decide what each employee can reach through access codes. You can revoke
        access instantly. You can disconnect a tool at any time and Clerx stops reading
        from it.
      </p>
      <h2>Contact</h2>
      <p>Questions about your data? Write to <a href="mailto:privacy@clerx.ai">privacy@clerx.ai</a>.</p>
    </ContentPage>
  );
}