// Single source of truth for the tools Clerx can connect to.
// Onboarding, console, portal and chat all read from here, so adding a tool
// means editing this file instead of hunting down four near-identical copies.

export const TOOL_ORDER = ['slack', 'notion', 'drive', 'gmail', 'calendar'];

export const TOOLS = [
  { id: 'slack', name: 'Slack' },
  { id: 'notion', name: 'Notion' },
  { id: 'drive', name: 'Drive' },
  { id: 'gmail', name: 'Gmail' },
  { id: 'calendar', name: 'Calendar' },
];

export const TOOL_LABELS = Object.fromEntries(TOOLS.map((t) => [t.id, t.name]));

// For each tool: the backend function to query it, and the workspace
// connector ID used to start its OAuth connection.
export const CONNECTORS = {
  slack:    { fn: 'slackSearch',    connectorId: '6a6250468e7028d4e3a881a1' },
  notion:   { fn: 'notionSearch',   connectorId: '6a6361800a193f2bafe7733f' },
  drive:    { fn: 'driveSearch',    connectorId: '6a66a352287c4a627760b32e' },
  gmail:    { fn: 'gmailSearch',    connectorId: '6a66a4fce914088bfd095f27' },
  calendar: { fn: 'calendarSearch', connectorId: '6a66a4f97fee2afa804aa16e' },
};

// Put tool ids into canonical display order; unknown ids keep their relative
// position at the end so nothing silently disappears.
export function orderTools(ids = []) {
  return [...ids].sort((a, b) => {
    const ia = TOOL_ORDER.indexOf(a);
    const ib = TOOL_ORDER.indexOf(b);
    return (ia === -1 ? TOOL_ORDER.length : ia) - (ib === -1 ? TOOL_ORDER.length : ib);
  });
}
