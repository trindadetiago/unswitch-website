"use client";

import { useState } from "react";

const platforms = [
  { name: "macOS", note: "Apple Silicon · macOS 14 or later", href: "https://github.com/unswitch-agent/unswitch/blob/HEAD/packaging/mac/README.md" },
  { name: "Linux", note: "Linux · See prerequisites on GitHub", href: "https://github.com/unswitch-agent/unswitch" },
  { name: "Windows", note: "Windows with WSL 2", href: "https://github.com/unswitch-agent/unswitch" },
];
export function InstallOptions() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="install-options">
      <div className="platforms" data-index={selected} role="group" aria-label="Your platform">{platforms.map((platform, index) => <button key={platform.name} aria-pressed={selected === index} onClick={() => setSelected(index)}>{platform.name}</button>)}</div>
      <p key={selected} className="platform-note" aria-live="polite">{platforms[selected].note}</p>
      <ol className="install-steps"><li><strong>Install and open Unswitch.</strong><p>Use the guide for {platforms[selected].name}.</p></li><li><strong>Choose a model.</strong><p>Connect a supported provider or run a local model.</p></li><li><strong>Connect your tools.</strong><p>Choose an access level for each tool.</p></li></ol>
      <a className="button" href={platforms[selected].href} target="_blank" rel="noreferrer">Get started on {platforms[selected].name}</a>
      <p className="install-note">Free software. Cloud model use follows your provider’s pricing. Local models use your own hardware.</p>
    </div>
  );
}
