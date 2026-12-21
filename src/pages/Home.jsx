import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, KeyRound, UserCog } from 'lucide-react';
import Navbar from '@/components/clerx/Navbar';
import Footer from '@/components/clerx/Footer';
import OracleInterface from '@/components/clerx/OracleInterface';
import IntegrationStack from '@/components/clerx/IntegrationStack';

const STEPS = [
  { n: '01', title: 'Connect your stack', body: 'Link Slack, Notion, Drive and email once. Nothing migrates — Clerx reads where it lives.' },
  { n: '02', title: 'Hand out keycards', body: 'Each person gets a single code. You decide, tool by tool, what Clerx may reach on their behalf.' },
  { n: '03', title: 'Your team asks', body: 'They open the portal, drop their code, and ask anything. Clerx answers from across the company.' },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <Navbar />

      {/* Hero — two ways in */}
      <section className="px-6 pt-36 pb-16 md:pt-44">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-9 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-ink/40">
            <span className="h-px w-8 bg-amber" />
            § 01 — Two ways in
            <span className="h-px w-8 bg-amber" />
          </div>
          <h1
            className="mx-auto max-w-4xl font-heading font-semibold leading-[0.95] tracking-[-0.025em] text-ink text-balance"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 5.5rem)' }}
          >
            Are you the owner,
            <br />
            or <span className="italic text-amber">the team?</span>
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-[17px] leading-[1.65] text-ink/55">
            Owners connect the stack and draw the lines. Team members drop their code
            and ask Clerx anything — it already knows where everything lives.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl overflow-hidden rounded-3xl border border-ink/10 shadow-sm md:grid-cols-2">
          {/* Owner */}
          <Link
            to="/connect"
            className="group relative flex flex-col justify-between bg-card p-9 md:p-12 md:border-r md:border-ink/10 transition-colors hover:bg-paper"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">For owners</span>
              <UserCog className="h-5 w-5 text-ink/25 transition-colors group-hover:text-amber" />
            </div>
            <div className="mt-16">
              <h2 className="font-heading text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                I run the company.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/55">
                Connect your tools, then issue access codes to your team. You draw the lines — Clerx stays inside them.
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors group-hover:text-amber">
              Get your code & connect
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {/* Employee */}
          <Link
            to="/portal"
            className="group relative flex flex-col justify-between bg-paper p-9 md:p-12 transition-colors hover:bg-card/60"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">For your team</span>
              <KeyRound className="h-5 w-5 text-ink/25 transition-colors group-hover:text-amber" />
            </div>
            <div className="mt-16">
              <h2 className="font-heading text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                I work here.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/55">
                Enter your name and keycard, then chat with Clerx. It answers from across the company so you stop waiting on everyone else.
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors group-hover:text-amber">
              Enter your keycard
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* Manifesto */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p
            className="font-heading font-medium leading-[1.1] tracking-[-0.02em] text-ink/85 text-balance"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
          >
            Stop being the search engine for your own company.
            <br />
            <span className="italic text-amber">Hand the questions to Clerx.</span>
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-ink/10 bg-card/40 px-6 py-24 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-ink/40">
            <span className="h-px w-8 bg-amber" />
            § 02 — How it works
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="bg-card p-9">
                <div className="font-mono text-xs tracking-[0.2em] text-amber">§ {s.n}</div>
                <h3 className="mt-5 font-heading text-2xl font-semibold tracking-[-0.02em] text-ink">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/55">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it answers — live example walkthrough */}
      <OracleInterface />

      {/* Your stack, connected */}
      <IntegrationStack />

      <Footer />
    </div>
  );
}