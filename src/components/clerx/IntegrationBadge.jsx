import React from 'react';

const brands = [
  { name: 'Slack', tint: '#E01E5A' },
  { name: 'Notion', tint: '#E2E8F0' },
  { name: 'Drive', tint: '#FFB800' },
  { name: 'Gmail', tint: '#FFB800' },
  { name: 'Linear', tint: '#5E6AD2' },
  { name: 'GitHub', tint: '#E2E8F0' },
];

export default function IntegrationBadge({ name, tint = '#E2E8F0', className = '' }) {
  return (
    <div
      className={`glass-panel-strong flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-silver ${className}`}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: tint, boxShadow: `0 0 10px ${tint}80` }}
      />
      {name}
    </div>
  );
}

export { brands };