import React from 'react';
import { Check, Loader2 } from 'lucide-react';

const TOOLS = [
  { id: 'slack', name: 'Slack', tint: '#E01E5A', blurb: 'Channels and threads' },
  { id: 'notion', name: 'Notion', tint: '#E2E8F0', blurb: 'Docs and wikis' },
  { id: 'drive', name: 'Google Drive', tint: '#FFB800', blurb: 'Files and folders' },
  { id: 'gmail', name: 'Gmail', tint: '#FFB800', blurb: 'Shared inbox' },
];

export default function ToolConnect({ connected, connectingTool, onConnect }) {
  const connectedCount = Object.values(connected).filter(Boolean).length;

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-silver">Connect your tools</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        This is a demo — nothing actually connects. Pick what your team uses.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {TOOLS.map((t) => {
          const isConnected = connected[t.id];
          const isConnecting = connectingTool === t.id;
          return (
            <div
              key={t.id}
              className={`flex items-center justify-between rounded-xl border px-5 py-4 transition-colors ${
                isConnected ? 'border-amber/30 bg-amber/[0.05]' : 'border-white/8 bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: t.tint, boxShadow: `0 0 10px ${t.tint}80` }} />
                <div>
                  <div className="text-sm font-medium text-silver">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.blurb}</div>
                </div>
              </div>
              {isConnected ? (
                <span className="flex items-center gap-1.5 text-xs font-medium text-amber">
                  <Check className="h-4 w-4" /> Connected
                </span>
              ) : (
                <button
                  onClick={() => onConnect(t.id)}
                  disabled={!!connectingTool}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-medium text-silver transition-colors hover:border-amber/40 hover:text-amber disabled:opacity-50"
                >
                  {isConnecting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                  {isConnecting ? 'Connecting' : 'Connect'}
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-xs text-muted-foreground">
        {connectedCount} of {TOOLS.length} connected
      </div>
    </div>
  );
}