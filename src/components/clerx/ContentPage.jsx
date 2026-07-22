import React from 'react';
import Navbar from './Navbar';

export default function ContentPage({ eyebrow, title, lead, children }) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <article className="mx-auto max-w-3xl px-6 pb-28 pt-36">
        <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-accent">
          {eyebrow}
        </div>
        <h1
          className="font-heading font-extrabold leading-[0.98] tracking-tight text-foreground text-balance"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          {title}
        </h1>
        {lead && (
          <p className="mt-7 text-lg leading-relaxed text-muted-foreground">{lead}</p>
        )}
        <div className="mt-12 space-y-6 text-base leading-relaxed text-foreground/85 [&_h2]:mt-12 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_strong]:text-foreground [&_a]:text-accent [&_a:hover]:underline">
          {children}
        </div>
      </article>
    </div>
  );
}