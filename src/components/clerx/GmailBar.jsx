import React from 'react';
import { Mail, Check, LogIn } from 'lucide-react';

export default function GmailBar({ connected, checking, needsLogin, onConnect, onLogin }) {
  if (connected) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/5 px-3.5 py-1.5 text-xs text-amber">
        <Check className="h-3.5 w-3.5" /> Gmail connected — searching your inbox live
      </div>
    );
  }
  return (
    <button
      onClick={needsLogin ? onLogin : onConnect}
      disabled={checking}
      className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-card px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-amber hover:text-amber disabled:opacity-50"
    >
      {needsLogin ? <LogIn className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5" />}
      {checking ? 'Checking Gmail…' : needsLogin ? 'Sign in to connect Gmail' : 'Connect Gmail'}
    </button>
  );
}