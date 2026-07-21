import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'The Hub', to: '/#top' },
      { label: 'Permission Prism', to: '/#access' },
      { label: 'Oracle', to: '/#oracle' },
      { label: 'Integrations', to: '/#stack' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Manifesto', to: '/manifesto' },
      { label: 'Careers', to: '/careers' },
      { label: 'Press', to: '/press' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Docs', to: '/docs' },
      { label: 'Security', to: '/security' },
      { label: 'Status', to: '/status' },
      { label: 'Changelog', to: '/changelog' },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="connect" className="relative overflow-hidden px-6 pt-32 pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2
            className="font-heading font-extrabold leading-[0.92] tracking-tight text-silver/15 transition-colors duration-500 hover:text-amber text-balance"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)' }}
          >
            Get your inbox back.
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg text-muted-foreground">
            Stop answering the same five questions. Hand them to Clerx.
          </p>
          <a
            href="mailto:hello@clerx.ai"
            className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-amber px-9 text-base font-semibold text-obsidian transition-transform hover:scale-[1.03]"
          >
            Connect Your Stack
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>

        <div className="mt-32 grid gap-12 border-t border-white/5 pt-12 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="h-3 w-3 rounded-full bg-amber shadow-[0_0_18px_rgba(255,184,0,0.8)]" />
              <span className="font-heading text-lg font-semibold tracking-[0.2em] text-silver">CLERX</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The search engine for your own company. Your data, unified. Your control, absolute.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-silver">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-amber"
                    >
                      {l.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Clerx Intelligence, Inc.</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-amber">Privacy</Link>
            <Link to="/terms" className="transition-colors hover:text-amber">Terms</Link>
            <Link to="/security" className="transition-colors hover:text-amber">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}