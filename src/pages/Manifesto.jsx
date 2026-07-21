import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function Manifesto() {
  return (
    <ContentPage
      eyebrow="Manifesto"
      title="The founder is not a search engine."
      lead="Six things we believe about how a small company should actually work."
    >
      <p><strong>1. Knowledge shouldn't live in one head.</strong> If the answer only exists because you remember it, the company breaks the day you're out.</p>
      <p><strong>2. The question is the interface.</strong> Nobody wants to learn where the file is. They want the answer. Meet people where they already are — in the question.</p>
      <p><strong>3. Access is a line you draw, not a door you leave open.</strong> Sharing everything is careless. Sharing nothing is useless. The right answer is in between, and you should control it.</p>
      <p><strong>4. Trust requires provenance.</strong> An answer without a source is a guess. Every claim Clerx makes links back to where it came from.</p>
      <p><strong>5. Tools should disappear.</strong> You already have enough tabs. Clerx connects to what you use and stays out of the way.</p>
      <p><strong>6. AI should do the boring work first.</strong> Not the creative work. Not the judgment. The repetitive answering that's eating your week.</p>
      <p>If that sounds like how you'd run things, <a href="#connect">connect your stack</a> and let it start.</p>
    </ContentPage>
  );
}