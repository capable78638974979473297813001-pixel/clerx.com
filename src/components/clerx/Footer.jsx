import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Wordmark from './Wordmark';

export default function Footer() {
  return (
    <footer id="connect" className="relative overflow-hidden px-6 pt-28 pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <div className="mb-8 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-ink/40">
            <span className="h-px w-8 bg-amber" />
            § 03 — Start
            <span className="h-px w-8 bg-amber" />
          </div>
          <h2
            className="font-heading font-semibold leading-[0.92] tracking-[-0.02em] text-ink/90 text-balance"
            style={{ fontSize: 'clamp(2.75rem, 9vw, 7.5rem)' }}
          >
            Give your team
            <br />
            <span className="italic text-amber">the answers.</span>
          </h2>
          <Link
            to="/connect"
            className="group mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-9 text-base font-medium text-paper transition-all hover:bg-amber"
          >
            Connect your stack
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-28 flex flex-col items-center justify-between gap-5 border-t border-ink/10 pt-8 sm:flex-row">
          <Wordmark />
          <p className="max-w-xs text-center text-xs leading-relaxed text-ink/45 sm:text-left">
            The search engine for your own company. Your data, unified. Your control, absolute.
          </p>
          <div className="flex items-center gap-6 text-xs text-ink/45">
            <span>© {new Date().getFullYear()} Clerx</span>
            <Link to="/terms" className="transition-colors hover:text-amber">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}