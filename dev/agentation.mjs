// Dev-only Agentation toolbar (https://www.agentation.com).
// Click anything on the page, leave a note, and Claude Code picks it up
// through the agentation MCP server listed in .mcp.json.
// Injected only by `astro dev`, so production pages ship no React.
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { Agentation } from 'agentation';

const host = document.createElement('div');
host.id = 'agentation-root';
document.body.appendChild(host);
createRoot(host).render(createElement(Agentation, { endpoint: 'http://localhost:4747' }));
