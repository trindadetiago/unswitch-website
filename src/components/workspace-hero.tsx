"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Icon, Mark } from "./brand";

export function BrandHeadline() {
  return <h1>Your assistant.<br />Your computer.<br />Your call.</h1>;
}

export function WorkspaceHero({ background = "drift", children }: { background?: string; children?: ReactNode }) {
 const [local,setLocal]=useState(false);
 return <section className="ws-layout" data-background={background}><div><BrandHeadline /><p>Your personal AI assistant lives on your computer. Its files and memory are yours, whichever model you choose.</p></div>
 <div className="ws-window" role="group" aria-label="Unswitch workspace demo">
   <div className="preview-header">
     <span data-flipped={local}><Mark />unswitch</span>
     <div className="preview-model" role="group" aria-label="Choose a model for this example" data-local={local}>
       <button aria-pressed={!local} onClick={() => setLocal(false)}>
         <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a5 5 0 1 1 0-10 6 6 0 0 1 11.6 2 4 4 0 1 1 0 8Z"/></svg>Cloud
       </button>
       <button aria-pressed={local} onClick={() => setLocal(true)}>
         <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="12" rx="2"/><path d="M2 19h20"/></svg>Local
       </button>
     </div>
   </div>
   <div className="preview-thread">
     <div className="preview-prompt">What’s still open for Thursday’s launch?</div>
     <div className="preview-sources">
       <Image src="/integrations/google-gmail.svg" alt="Gmail" width={17} height={17}/>
       <Image src="/integrations/google-calendar.svg" alt="Calendar" width={17} height={17}/>
       <span>2 emails and 1 calendar event</span>
     </div>
     <div aria-live="polite" aria-atomic="true">
       <div className="preview-response" key={String(local)}>
         <strong>{local ? "The second hour still needs cover." : "Find cover for 3–4 PM."}</strong>
         <p>{local ? "Maya has the first hour. You still need someone for 3–4 PM on Thursday." : "Maya can take the first hour of support. The second shift is still unassigned."}</p>
       </div>
     </div>
   </div>
   <div className="preview-memory">
     <Icon name="memory" />
     <span>Memory on this computer</span>
     <strong>Lead with the decision.</strong>
   </div>
 </div>
 {children}
 </section>;
}
