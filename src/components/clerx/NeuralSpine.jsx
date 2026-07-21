import React from 'react';

/**
 * The Spine of Knowledge — a thin glowing vertical axis running through the
 * viewport. Content branches off this spine, representing data pulled into the
 * Clerx core. Positioned absolutely behind section content.
 */
export default function NeuralSpine({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 ${className}`}
    >
      {/* base glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber/20 to-transparent" />
      {/* flowing pulse */}
      <div className="animate-spine-flow absolute inset-0 w-px" />
      {/* soft halo */}
      <div className="absolute left-1/2 top-1/2 h-[60vh] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-amber/10 blur-2xl" />
    </div>
  );
}