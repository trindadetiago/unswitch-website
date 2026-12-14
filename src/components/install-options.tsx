"use client";

import { Segments } from "./segments";

import { useState } from "react";

const platforms = [
  { name: "macOS", note: "Apple Silicon · macOS 14 or later", launch: "Open Unswitch from Applications." },
  { name: "Linux", note: "QEMU · Bubblewrap · Unprivileged user namespaces", launch: "Run unswitch in your terminal." },
  { name: "Windows", note: "Windows with WSL 2", launch: "Open Unswitch from the system tray." },
];
export function InstallOptions() {
  const [selected, setSelected] = useState(0);
  const [feedback, setFeedback] = useState("");
  const platform = platforms[selected];
  const windows = platform.name === "Windows";
  const script = "https://www.unswitch.com/install." + (windows ? "ps1" : "sh");
  const command = windows ? `irm ${script} | iex` : `curl -fsSL ${script} | sh`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setFeedback("Copied");
    } catch {
      setFeedback("Select the command to copy it manually.");
    }
  }
  return <div className="install-options">
    <Segments label="Your platform" items={platforms} selected={selected}
      onSelect={index => {setSelected(index); setFeedback("");}} />
    <div className="platform-note tool-stack" aria-live="polite">
      {platforms.map(({name, note}, i) => <p key={name} aria-hidden={i !== selected}>{note}</p>)}
    </div>
    <div className="install-shell">
      <div><span>{windows ? "PowerShell" : "Terminal"}</span><button onClick={copy} aria-live="polite">{feedback || "Copy command"}</button></div>
      <code>{command}</code>
    </div>
    <a className="script-link" href={script} target="_blank" rel="noopener">Review the installer ↗</a>
    <ol className="install-steps">
      <li><strong>Pair your browser.</strong><div className="tool-stack">{platforms.map(({name, launch}, i) => <p key={name} aria-hidden={i !== selected}>{launch} Follow the one-time link.</p>)}</div></li>
      <li><strong>Choose a model.</strong><p>Sign in with a provider or download a local model for offline use.</p></li>
      <li><strong>Connect your tools.</strong><p>Start with a single folder or inbox. Choose what Unswitch can change.</p></li>
    </ol>
    <a className="button" href="https://github.com/unswitch-agent/unswitch" target="_blank" rel="noopener">View on GitHub ↗</a>
  </div>;
}
