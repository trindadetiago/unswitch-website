"use client";

import { useState } from "react";
import { Wordmark } from "./brand";

export function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header container">
      <a className="home-link" href="#top" aria-label="Unswitch home"><Wordmark /></a>
      <button className="menu-button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="main-nav" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main">
        <a href="#product" onClick={() => setOpen(false)}>The assistant</a>
        <a href="#control" onClick={() => setOpen(false)}>Your control</a>
        <a href="https://github.com/unswitch-agent/unswitch" target="_blank" rel="noreferrer">GitHub</a>
        <a className="button" href="#get-started" onClick={() => setOpen(false)}>Get Unswitch</a>
      </nav>
    </header>
  );
}
