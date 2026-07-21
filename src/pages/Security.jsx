import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function Security() {
  return (
    <ContentPage
      eyebrow="Resources · Security"
      title="Security at Clerx"
      lead="Your data staying yours is the whole product. Here's how we handle it."
    >
      <h2>Nothing leaves where it lives</h2>
      <p>
        Clerx reads from your connected tools through their official, scoped APIs. We
        don't copy your files into a separate warehouse. When an employee asks a
        question, Clerx checks their access code and only ever surfaces what they're
        allowed to see.
      </p>
      <h2>Access is yours to grant and revoke</h2>
      <p>
        Every employee gets a unique access code tied to a permission profile you define.
        Revoke a code and that person's access is gone instantly — no chasing shared
        passwords or forgotten logins.
      </p>
      <h2>Encrypted in transit and at rest</h2>
      <p>
        All connections use TLS. Anything we do store — like your access configuration —
        is encrypted at rest. We don't train public models on your data, and we don't
        share it across customers.
      </p>
      <h2>Auditable</h2>
      <p>
        Every question and answer is logged against the access code that produced it, so
        you can always see who asked what and what Clerx returned. Questions about a
        specific setup? Reach <a href="mailto:security@clerx.ai">security@clerx.ai</a>.</p>
    </ContentPage>
  );
}