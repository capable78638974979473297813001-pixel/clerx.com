import React from 'react';
import { Check } from 'lucide-react';

const TOOLS = [
  { id: 'slack', name: 'Slack', tint: '#E01E5A', blurb: 'Channels, threads, DMs' },
  { id: 'notion', name: 'Notion', tint: '#E2E8F0', blurb: 'Docs, wikis, databases' },
  { id: 'drive', name: 'Google Drive', tint: '#FFB800', blurb: 'Files and folders' },
  { id: 'gmail', name: 'Gmail', tint: '#FFB800', blurb: 'Shared inbox history' },
];

export default function ToolConnect({ connected, connectingTool, onConnect }) {
  const connectedCount = Object.values(connected).filter(Boolean).length;

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Step 01</span>
        <span className="font-mono text-xs text-muted-foreground">{connectedCount} / {TOOLS.length}</span>
      </div>
      <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-silver sm:text-4xl">
        Connect your stack.
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        Pick the tools your team actually lives in. Nothing migrates — Clerx reads in place.
      </p>

      <div className="mt-10 divide-y divide-white/5 border-y border-white/5">
        {TOOLS.map((t, i) => {
          const isConnected = connected[t.id];
          const isConnecting = connectingTool === t.id;
          return (
            <div key={t.id} className="group flex items-center gap-5 py-5">
              <span className="w-6 font-mono text-xs text-muted-foreground/60">{String(i + 1).padStart(2, '0')}</span>
              <span className="relative flex h-3 w-3 shrink-0">
                {isConnected && <span className="absolute inset-0 rounded-full" style={{ backgroundColor: t.tint, boxShadow: `0 0 14px ${t.tint}` }} />}
                {!isConnected && <span className="h-3 w-3 rounded-full border border-white/20" />}
              </span>
              <div className="flex-1">
                <div className="text-[15px] font-medium text-silver">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.blurb}</div>
              </div>
              {isConnected ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber">
                  <Check className="h-4 w-4" /> Linked
                </span>
              ) : (
                <button
                  onClick={() => onConnect(t.id)}
                  disabled={!!connectingTool}
                  className="relative inline-flex h-9 items-center overflow-hidden rounded-full border border-white/15 px-5 text-xs font-medium text-silver transition-colors hover:border-amber/50 hover:text-amber disabled:opacity-40"
                >
                  {isConnecting && (
                    <span className="absolute inset-0 origin-left animate-pulse bg-amber/10" />
                  )}
                  <span className="relative">{isConnecting ? 'Linking' : 'Connect'}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}