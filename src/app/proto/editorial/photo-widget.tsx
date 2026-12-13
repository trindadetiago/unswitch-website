"use client";
import { useState } from "react";
import { Icon, Mark } from "@/components/brand";

export function PhotoWidget({concept, rows}: {concept:string; rows:string[]}) {
  const [slide, setSlide] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  if (concept === "speak") return <div className="photo-widget voice-dialog">
    <div className="app-panel-heading"><span className="widget-brand"><Mark />unswitch</span><small>Voice · Local</small></div>
    <button className="voice-example" aria-label="Toggle sample voice transcript" aria-expanded={showTranscript} onClick={()=>setShowTranscript(!showTranscript)}><Icon name="voice" /></button>
    <strong>{showTranscript ? "“Ask Maya about the pilot date.”" : "Ready when you are"}</strong>
    <small>{showTranscript ? "Sample transcript" : "Tap to see the transcript"}</small>
  </div>;

  if (concept === "listen") return <div className="photo-widget artifact-preview">
    <div className="widget-brand"><Mark />unswitch</div><div className="artifact-heading"><span className="app-file-icon"><Icon name="voice" /></span><div><strong>The evening edition</strong><small>Audio · Inbox podcast</small></div></div>
    <audio controls preload="metadata" aria-label="Play sample inbox podcast" src="/images/editorial/commute-sample.m4a" />
  </div>;

  return <div className="photo-widget artifact-preview">
    <div className="widget-brand"><Mark />unswitch</div><div className="artifact-heading"><span className="app-file-icon"><Icon name="document" /></span><div><strong>Courtyard proposal</strong><small>Presentation · 3 slides</small></div></div>
    <div className="app-slide" aria-live="polite">{rows[slide]}</div>
    <div className="slide-controls"><span>{slide+1} / {rows.length}</span><button aria-label="Previous slide" onClick={()=>setSlide((slide+rows.length-1)%rows.length)}>←</button><button aria-label="Next slide" onClick={()=>setSlide((slide+1)%rows.length)}>→</button></div>
  </div>;
}
