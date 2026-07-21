import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const columns = [
  {
    title: 'Product',
    links: ['The Hub', 'Permission Prism', 'Oracle', 'Integrations'],
  },
  {
    title: 'Company',
    links: ['About', 'Manifesto', 'Careers', 'Press'],
  },
  {
    title: 'Resources',
    links: ['Docs', 'Security', 'Status', 'Changelog'],
  },
];

export default function Footer() {
  return (
    <footer id="connect" className="relative overflow-hidden px-6 pt-32 pb-12">
      {/* massive reveal-on-hover statement */}
      <div className="mx-auto max-w-7xl">
        <div className="reveal-blur text-center">
          <h2
            className="font-heading font-extrabold leading-[0.9] tracking-tight text-ghost transition-colors duration-500 hover:text-amber text-balance"
            style={{ fontSize: 'clamp(2.5rem, 9vw, 9rem)' }}
          >
            Join the Intelligence Age.
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg text-muted-foreground">
            Stop answering the same five questions. Start running the company.
          </p>
          <a
            href="mailto:hello@clerx.ai"
            className="amber-pulse mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-amber px-9 text-base font-semibold text-obsidian transition-transform hover:scale-[1.03]"
          >
            Connect Your Stack
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>

        <div className="mt-32 grid gap-12 border-t border-white/5 pt-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-3 w-3 rounded-full bg-amber shadow-[0_0_18px_rgba(255,184,0,0.8)]" />
              <span className="font-heading text-lg font-semibold tracking-[0.2em] text-silver">CLERX</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The cognitive core for small business. Your data, unified. Your control, absolute.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-silver">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-amber"
                    >
                      {l}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Clerx Intelligence, Inc.</span>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-amber">Privacy</a>
            <a href="#" className="transition-colors hover:text-amber">Terms</a>
            <a href="#" className="transition-colors hover:text-amber">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}