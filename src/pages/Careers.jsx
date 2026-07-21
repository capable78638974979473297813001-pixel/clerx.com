import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function Careers() {
  return (
    <ContentPage
      eyebrow="Company · Careers"
      title="Help us kill the internal ping."
      lead="We're a small, remote-first team building the thing we wish we'd had at every company we've run."
    >
      <p>
        We're not hiring a hundred people. We're hiring a few who care deeply about
        making small businesses feel less chaotic. If you've ever been the person everyone
        asks where things are — you already understand the problem.
      </p>
      <h2>Open roles</h2>
      <p>Right now we're looking for people across:</p>
      <ul className="ml-5 list-disc space-y-1.5">
        <li>Product engineer — full-stack, React, and a feel for craft.</li>
        <li>AI engineer — retrieval, evaluation, and knowing when not to use a model.</li>
        <li>Founding designer — systems thinker, not a decorator.</li>
      </ul>
      <h2>How we work</h2>
      <p>
        Async by default. Writing over meetings. Ship small, ship often. No heroics, no
        burnout. We trust you to manage yourself and we back it up with actual
        flexibility.
      </p>
      <p>
        Don't see your role? Tell us what you'd build. Write to <a href="mailto:jobs@clerx.ai">jobs@clerx.ai</a> —
        include something you've shipped.
      </p>
    </ContentPage>
  );
}