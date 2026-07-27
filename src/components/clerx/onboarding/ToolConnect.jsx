import React from 'react';
import { Check } from 'lucide-react';

const TOOLS = [
  { id: 'slack', name: 'Slack', tint: '#E01E5A', blurb: 'Channels, threads, DMs' },
  { id: 'notion', name: 'Notion', tint: '#1B1813', blurb: 'Docs, wikis, databases' },
  { id: 'drive', name: 'Google Drive', tint: '#B97312', blurb: 'Docs, Sheets, Slides & files' },
  { id: 'gmail', name: 'Gmail', tint: '#D14836', blurb: 'Inbox, threads, replies' },
  { id: 'calendar', name: 'Google Calendar', tint: '#4285F4', blurb: 'Events, meetings, schedule' },
];

export default function ToolConnect({ connected, connectingTool, onConnect }) {
  const connectedCount = Object.values(connected).filter(Boolean).length;

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-amber">§ 01 — Connect</span>
        <span className="font-mono text-xs text-ink/40">{connectedCount} / {TOOLS.length}</span>
      </div>
      <h2 className="mt-5 font-heading text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
        Link your stack.
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/55">
        Pick the tools your team actually lives in. Nothing migrates — Clerx reads in place.
      </p>

      <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {TOOLS.map((t, i) => {
          const isConnected = connected[t.id];
          const isConnecting = connectingTool === t.id;
          return (
            <div key={t.id} className="group flex items-center gap-5 py-5">
              <span className="w-6 font-mono text-xs text-ink/30">{String(i + 1).padStart(2, '0')}</span>
              <span className="relative flex h-3 w-3 shrink-0">
                {isConnected && <span className="absolute inset-0 rounded-full" style={{ backgroundColor: t.tint }} />}
                {!isConnected && <span className="h-3 w-3 rounded-full border border-ink/20" />}
              </span>
              <div className="flex-1">
                <div className="text-[15px] font-medium text-ink">{t.name}</div>
                <div className="text-xs text-ink/45">{t.blurb}</div>
              </div>
              {isConnected ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber">
                  <Check className="h-4 w-4" /> Linked
                </span>
              ) : (
                <button
                  onClick={() => onConnect(t.id)}
                  disabled={!!connectingTool}
                  className="relative inline-flex h-9 items-center overflow-hidden rounded-full border border-ink/15 px-5 text-xs font-medium text-ink transition-colors hover:border-amber hover:text-amber disabled:opacity-40"
                >
                  {isConnecting && <span className="absolute inset-0 origin-left animate-pulse bg-amber/10" />}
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