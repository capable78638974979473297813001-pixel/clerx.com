import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="connect" className="relative overflow-hidden px-6 pt-32 pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2
            className="font-heading font-extrabold leading-[0.92] tracking-tight text-muted-foreground/25 transition-colors duration-500 hover:text-accent text-balance"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)' }}
          >
            Get your inbox back.
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg text-muted-foreground">
            Stop answering the same five questions. Hand them to Clerx.
          </p>
          <Link
            to="/connect"
            className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-9 text-base font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Connect Your Stack
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="mt-32 grid gap-12 border-t border-border pt-12 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="font-heading text-lg font-semibold tracking-[0.2em] text-foreground">CLERX</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The search engine for your own company. Your data, unified. Your control, absolute.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Clerx Intelligence, Inc.</span>
          <div className="flex gap-6">
            <Link to="/terms" className="transition-colors hover:text-accent">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}