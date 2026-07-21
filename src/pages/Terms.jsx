import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function Terms() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Terms of service"
      lead="The deal between you and Clerx, without the legalese where we can help it."
    >
      <h2>Your account</h2>
      <p>
        You create an owner account, connect your tools, and grant access codes to your
        employees. You're responsible for keeping your account secure and for the access
        you grant.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Use Clerx for your own business knowledge. Don't use it to access data you don't
        have rights to, or for anything illegal. Access codes are for your team — don't
        share them publicly.
      </p>
      <h2>The service</h2>
      <p>
        We work hard to keep Clerx reliable and accurate, but answers are generated and
        should be checked against their sources before you rely on them for something
        serious. We may update or change features over time.
      </p>
      <h2>Cancellation</h2>
      <p>
        You can disconnect your tools and stop using Clerx at any time. Questions about
        terms? Reach <a href="mailto:legal@clerx.ai">legal@clerx.ai</a>.
      </p>
    </ContentPage>
  );
}