import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function About() {
  return (
    <ContentPage
      eyebrow="Company"
      title="We're building the thing every founder wishes they had."
      lead="Clerx started the way most small businesses do — with one person holding every answer in their head."
    >
      <p>
        You know the feeling. Someone pings you on Slack asking where the brand files are.
        Someone emails asking what the client actually approved. Someone walks over to
        ask which version of the proposal is the right one. You are the search engine.
      </p>
      <p>
        We thought that was a stupid way to run a company. So we built Clerx — a layer
        that sits on top of the tools you already use, reads everything once, and answers
        the questions for you. Slack, Notion, Drive, email: connected in minutes, no
        migration, no new tab your team has to remember to open.
      </p>
      <h2>What we believe</h2>
      <p>
        Founders should be building the company, not playing receptionist for their own
        data. Knowledge should flow to the people who need it — and stop at the line you
        drew. AI should be useful before it's impressive.
      </p>
      <h2>Where we are</h2>
      <p>
        Clerx is built and run by a small team that has run small businesses, felt this
        pain daily, and decided to solve it properly. We're based remote-first and ship
        fast. If you want to talk to us, <a href="mailto:hello@clerx.ai">write to us</a> —
        a human reads it.
      </p>
    </ContentPage>
  );
}