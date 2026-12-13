"use client";

import { useEffect } from "react";

export function SectionMotion() {
  useEffect(() => {
    const targets = document.querySelectorAll(
      ".app-example, .permission-demo, .ownership-details article, .install-options, .faq-list, .footer-statement span"
    );
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("entered");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -24px 0px" });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return null;
}
