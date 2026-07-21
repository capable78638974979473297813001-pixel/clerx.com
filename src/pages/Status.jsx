import React from 'react';
import ContentPage from '@/components/clerx/ContentPage';

export default function Status() {
  return (
    <ContentPage
      eyebrow="Resources · Status"
      title="All systems answering"
      lead="A live view of how Clerx and its connected integrations are doing."
    >
      <div className="space-y-3">
        {[
          { name: 'Clerx core', status: 'Operational' },
          { name: 'Slack connector', status: 'Operational' },
          { name: 'Notion connector', status: 'Operational' },
          { name: 'Google Drive connector', status: 'Operational' },
          { name: 'Email connector', status: 'Degraded — slower responses' },
        ].map((s) => (
          <div
            key={s.name}
            className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-5 py-4"
          >
            <span className="text-silver">{s.name}</span>
            <span className={`flex items-center gap-2 text-sm ${s.status.startsWith('Operational') ? 'text-amber' : 'text-muted-foreground'}`}>
              <span className={`h-2 w-2 rounded-full ${s.status.startsWith('Operational') ? 'bg-amber' : 'bg-white/30'}`} />
              {s.status}
            </span>
          </div>
        ))}
      </div>
      <h2>How we communicate incidents</h2>
      <p>
        When something breaks, we update this page first and send a note to connected
        owners. We post-mortem every real incident so it doesn't repeat.
      </p>
    </ContentPage>
  );
}