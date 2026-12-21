import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Wordmark from './Wordmark';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-ink/10 bg-paper/80 backdrop-blur-md py-3.5' : 'py-6'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Wordmark />

        <div className="flex items-center gap-2.5">
          <Link
            to="/dashboard"
            className="hidden text-sm text-ink/55 transition-colors hover:text-ink sm:inline"
          >
            Console
          </Link>
          <span className="hidden h-4 w-px bg-ink/10 sm:inline-block" />
          <Link
            to="/portal"
            className="hidden text-sm text-ink/55 transition-colors hover:text-ink sm:inline"
          >
            Employee portal
          </Link>
          <span className="hidden h-4 w-px bg-ink/10 sm:inline-block" />
          <Link
            to="/connect"
            className="inline-flex h-10 items-center rounded-full bg-ink px-6 text-[13px] font-medium text-paper transition-all hover:bg-amber hover:shadow-sm"
          >
            Connect your stack
          </Link>
        </div>
      </nav>
    </header>
  );
}