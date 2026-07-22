import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, KeyRound, UserCog } from 'lucide-react';
import Navbar from '@/components/clerx/Navbar';
import Footer from '@/components/clerx/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="px-6 pt-40 pb-24 md:pt-48">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-8 bg-accent" />
              Two ways in
              <span className="h-px w-8 bg-accent" />
            </div>
            <h1
              className="font-heading font-extrabold leading-[0.95] tracking-[-0.02em] text-foreground text-balance"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.75rem)' }}
            >
              Are you the owner, or the team?
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-[1.7] text-muted-foreground">
              Owners connect the stack and hand out keycards. Team members enter their code
              and ask Clerx anything — it already knows where everything lives.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
            {/* Leader */}
            <Link
              to="/connect"
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-md"
            >
              <span className="absolute right-7 top-7 text-muted-foreground/30 transition-colors group-hover:text-accent">
                <UserCog className="h-6 w-6" />
              </span>
              <div className="text-[11px] font-medium uppercase tracking-[0.25em] text-accent">For owners</div>
              <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-foreground">
                I run the company.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Connect Slack, Notion, Drive and email, then issue access codes to your team.
                You draw the lines — Clerx stays inside them.
              </p>
              <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                Get your code & connect
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* Employee */}
            <Link
              to="/portal"
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-md"
            >
              <span className="absolute right-7 top-7 text-muted-foreground/30 transition-colors group-hover:text-accent">
                <KeyRound className="h-6 w-6" />
              </span>
              <div className="text-[11px] font-medium uppercase tracking-[0.25em] text-accent">For your team</div>
              <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-foreground">
                I work here.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Enter your name and the keycard your boss gave you. Then chat with Clerx —
                it answers from across the company so you stop waiting on everyone else.
              </p>
              <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                Enter your keycard
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}