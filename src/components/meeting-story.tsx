"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, Mark } from "./brand";
import { WorkspaceHero } from "./workspace-hero";
import "./meeting-story.css";

const chapters = [
  { title: "Listen to your inbox.", text: "Turn unread email into a podcast for the ride home. Hear what changed and which messages need a reply." },
  { title: "Walk in ready.", text: "Ask about your 2:00. Unswitch brings the invite, the latest email and your notes into one brief." },
  { title: "Keep the context.", text: "Switch from a cloud model to a local one. The meeting notes and preferences you saved are still on your computer." },
];

function PodcastWave() {
  const wave = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle("in-view", entry.isIntersecting);
    });
    observer.observe(wave.current!);
    return () => observer.disconnect();
  }, []);

  return <div>
    <div className="story-label"><Icon name="mail" /> Inbox podcast</div>
    <h3>The evening edition</h3>
    <div ref={wave} className="story-wave" aria-hidden="true">
      {Array.from({ length: 68 }, (_, i) => {
        const envelope = Math.sin(Math.PI * i / 67);
        const amplitude = 0.55 + 0.45 * Math.abs(Math.sin(i * 2.37));
        return <i key={i} style={{
          height: Math.round(10 + 90 * envelope * amplitude) + "%",
          animationDelay: -(i * 43 + (i * 29) % 97) + "ms",
        }} />;
      })}
    </div>
  </div>;
}

function Example({ index }: { index: number }) {
  if (index === 0) return <PodcastWave />;
  if (index === 1) return <div>
    <div className="story-label"><Icon name="calendar" /> Today · 2:00 PM</div>
    <h3>Launch review</h3>
    <p><Icon name="mail" />The launch moved to Thursday.</p>
    <p><Icon name="memory" />Maya can cover the first hour.</p>
    <p><Icon name="review" />Decide who takes the next shift.</p>
  </div>;
  return <div>
    <div className="story-label"><Mark /> Saved on this computer</div>
    <h3>Launch review</h3>
    <p><Icon name="document" />Thursday handoff notes</p>
    <p><Icon name="memory" />Lead with the decision.</p>
    <p><Icon name="check" />Available to your local model</p>
  </div>;
}

export function MeetingStory() {
  const opening = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLElement>(null);
  const [staticView, setStaticView] = useState(false);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const hero = opening.current!;
    const scene = story.current!;
    const simple = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 580px)");
    const updateMode = () => { setStaticView(simple.matches); measure(); };
    simple.addEventListener("change", updateMode);
    const panels = scene.querySelectorAll<HTMLElement>("article");
    let frame = 0;
    function measure() {
      frame = 0;
      const view = window.innerHeight;
      const bounds = scene.getBoundingClientRect();
      const expansion = Math.min(1, Math.max(0, window.scrollY / (view * .48)));
      const handoff = Math.min(1, Math.max(0, 1 - bounds.top / view));
      hero.style.setProperty("--expand", String(expansion * expansion * (3 - 2 * expansion)));
      hero.style.setProperty("--handoff", String(handoff));
      hero.inert = !simple.matches && handoff > .44;
      const position = Math.max(0, -bounds.top / Math.max(1, bounds.height - view));
      const page = position * chapters.length;
      const active = Math.min(chapters.length - 1, Math.floor(page));
      panels.forEach((panel, index) => {
        panel.style.setProperty("--shift", String(Math.sign(active - index)));
      });
      setChapter(active);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    updateMode();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      simple.removeEventListener("change", updateMode);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function showChapter(index: number) {
    const scene = story.current!;
    const start = scene.getBoundingClientRect().top + window.scrollY;
    const travel = scene.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + travel * (index + .5) / chapters.length, behavior: "smooth" });
  }

  return <div className="opening">
    <div className="opening-track" ref={opening}>
      <div className="home-workspace"><WorkspaceHero /></div>
    </div>
    <section className="story-track" ref={story} id="inside-workspace" aria-label="A day with Unswitch">
      <div className="story-stage" data-step={chapter}>
        {chapters.map((item, index) => <article key={item.title} inert={!staticView && index !== chapter}>
          <div className="story-copy"><h2>{item.title}</h2><p>{item.text}</p></div>
          <div className="story-art"><Example index={index} /></div>
        </article>)}
        <nav className="story-progress" aria-label="Assistant examples">
          {["Podcast", "Brief", "Memory"].map((label, index) =>
            <button key={label} aria-current={index === chapter ? "step" : undefined} onClick={() => showChapter(index)}>{label}</button>
          )}
        </nav>
        <a href="#product">Explore the app ↓</a>
      </div>
    </section>
  </div>;
}
