import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';

const HERO_IMG = 'https://media.base44.com/images/public/6a5f905ba1f59e8fd4b14b34/723e60d65_generated_image.png';

export default function Hero() {
  return (
    <section id="top" className="relative px-6 pt-36 pb-24 md:pt-44">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
            <span className="h-px w-8 bg-accent" />
            For founders tired of being the answer machine
          </div>

          <h1
            className="font-heading font-extrabold leading-[0.94] tracking-[-0.02em] text-foreground text-balance"
            style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.25rem)' }}
          >
            Stop being the search engine for your own company.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-[1.7] text-muted-foreground">
            Clerx plugs into the tools your team already uses — Slack, Notion, Drive,
            email — and answers their questions for you. You hand out access codes. You
            draw the lines. The questions stop landing in your inbox.
          </p>

          <div className="mt-11 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              to="/connect"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Connect your stack
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#oracle"
              className="inline-flex h-12 items-center rounded-full border border-border px-8 text-base font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              See it answer
            </a>
          </div>

          <div className="mt-14 flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <div className="font-mono text-xl text-foreground">12s</div>
              <div className="mt-1 text-xs">to connect</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-mono text-xl text-foreground">0</div>
              <div className="mt-1 text-xs">data migrated</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-mono text-xl text-foreground">1</div>
              <div className="mt-1 text-xs">code per person</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <Image
            src={HERO_IMG}
            alt="A calm, sunlit workspace"
            fittingType="fill"
            className="aspect-[4/5] w-full rounded-2xl border border-border object-cover"
          />
        </div>
      </div>
    </section>
  );
}