import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-panel-strong border-b border-white/5 py-3' : 'py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center">
            <span className="absolute inset-0 rounded-lg bg-amber/20 blur-md transition-all group-hover:bg-amber/40" />
            <span className="relative h-3 w-3 rounded-full bg-amber shadow-[0_0_18px_rgba(255,184,0,0.8)]" />
          </span>
          <span className="font-heading text-lg font-semibold tracking-[0.2em] text-silver">
            CLERX
          </span>
        </Link>

        <Link
          to="/connect"
          className="amber-pulse group relative inline-flex h-11 items-center rounded-full bg-amber px-6 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.03]"
        >
          Connect Your Stack
        </Link>
      </nav>
    </header>
  );
}