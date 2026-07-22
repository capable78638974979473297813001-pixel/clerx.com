import React from 'react';
import { Link } from 'react-router-dom';

export default function Wordmark({ to = '/', className = '' }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inset-0 rounded-full bg-amber transition-transform duration-500 group-hover:scale-150" />
      </span>
      <span className="font-heading text-[1.05rem] font-semibold tracking-[-0.015em] text-ink">Clerx</span>
    </Link>
  );
}