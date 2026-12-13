"use client";

import { useState } from "react";

const tools = [
  {
    name: "Skills", title: "Write a routine in Markdown.",
    detail: "Put a SKILL.md file in your skills folder. Unswitch picks it up without a rebuild. The skill uses the permissions you’ve already set.",
    path: "skills / friday-update / SKILL.md",
    sample: `---
name: Friday update
description: Draft a weekly team update.
category: productivity
requires: []
---

When I ask for a Friday update:

1. Read this week’s project notes.
2. List what shipped and what’s blocked.
3. End with one decision for Monday.
4. Save a draft for me to review.`,
  },
  {
    name: "Plugins", title: "Build a tool in TypeScript.",
    detail: "Give Unswitch a new action, a settings panel or a route. Plugin tools go through the same approval checks as built-in tools.",
    path: "server / core / plugins.ts  ·  excerpt",
    sample: `export interface HarnessPlugin {
  manifest: PluginManifest;

  instructions: (ctx: PluginContext)
    => string;

  tools?: (ctx: PluginContext)
    => ToolSpec[];

  onToggle?: (ctx: PluginContext,
    enabled: boolean) => Promise<void>;
}`,
  },
  {
    name: "MCP", title: "Connect an MCP server.",
    detail: "Add a remote server over HTTP or run a local command inside an isolated Linux guest. Unswitch asks before calling a custom tool.",
    path: "Settings / Advanced / Custom MCP servers",
    sample: `Team wiki
  Transport    Streamable HTTP
  Endpoint     https://mcp.example.com
  Permission   Ask first

Local document search
  Transport    Local command
  Environment  Offline Linux guest
  Permission   Ask first`,
  },
  {
    name: "Branding", title: "Make the app your own.",
    detail: "Change the name, logo and default language in one file. Add a translation catalog for another language and run the tests to find missing entries.",
    path: "shared / brand.ts  ·  example",
    sample: `export const BRAND = {
  id: "casa",
  logoPath: "/casa.png",
  defaultLocale: "pt-BR",
  copy: {
    en: { name: "Casa" },
    "pt-BR": { name: "Casa" },
  },
};`,
  },
];

export function Extend() {
  const [current, select] = useState(0);
  return <section className="extend" id="extend">
    <div className="container">
      <span className="eyebrow">Extend Unswitch</span>
      <h2>Teach it how you work.</h2>
      <div className="workbench">
        <div>
          <div className="tool-choices" style={{ "--selection": current } as React.CSSProperties} role="group" aria-label="Ways to extend Unswitch">
            {tools.map(({name}, i) => <button key={name} onClick={() => select(i)} aria-pressed={i === current}>{name}</button>)}
          </div>
          <div className="tool-stack" aria-live="polite">
            {tools.map((item, i) => (
              <div key={item.name} className="tool-copy" aria-hidden={i !== current}>
                <h3>{item.title}</h3><p>{item.detail}</p>
              </div>
            ))}
          </div>
          <a className="quiet-link" href="https://github.com/unswitch-agent/unswitch/blob/HEAD/docs/extending.md">Read the extension guide ↗</a>
        </div>
        <div className="tool-file">
          <div className="tool-stack">
            {tools.map((item, i) => <span key={item.name} aria-hidden={i !== current}>{item.path}</span>)}
          </div>
          <div className="tool-stack">
            {tools.map((item, i) => (
              <pre key={item.name} aria-hidden={i !== current} tabIndex={i === current ? 0 : -1}><code>{item.sample}</code></pre>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
