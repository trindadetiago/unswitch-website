"use client";

import { useState } from "react";
import { Wordmark } from "./brand";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  return (
    <header className="site-header container">
      <a className="home-link" href="#top" aria-label="Unswitch home" data-flipped={flipped} onClick={() => {setFlipped(value => !value); setOpen(false);}}><Wordmark /></a>
      <button className="menu-button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="main-nav" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main">
        {["Features", "Security", "Extend", "FAQ"].map(label =>
          <a key={label} href={"#" + label.toLowerCase()} onClick={() => setOpen(false)}>{label}</a>
        )}
        <a className="button" href="#start" onClick={() => setOpen(false)}>Get started</a>
      </nav>
    </header>
  );
}
