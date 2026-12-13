"use client";
import {useState,useRef} from "react";
import Link from "next/link";
import Image from "next/image";
import { BrandHeadline, WorkspaceHero } from "@/components/workspace-hero";
import {Mark} from "@/components/brand";

const backgrounds = {
  glowpaper: "Afterglow + Paper", fan: "Fan", horizon: "Horizon", drift: "Horizon Drift", blinds: "Blinds",
  flat: "Flat", afterglow: "Afterglow", paper: "Paper", beams: "Beams",
};
export function Workspace({background}:{background?:string}){
 const selected = background && Object.hasOwn(backgrounds, background) ? background : "glowpaper";
 return <WorkspaceHero background={selected}>
 <nav className="ws-backgrounds" aria-label="Workspace backgrounds">{Object.entries(backgrounds).map(([id,name])=><Link key={id} href={'?v=workspace&bg='+id} scroll={false} aria-current={id===selected?'page':undefined}>{name}</Link>)}</nav></WorkspaceHero>
}

export function Broadcast(){
 const audio=useRef<HTMLAudioElement>(null);
 const [playing,setPlaying]=useState(false),[time,setTime]=useState(0),[error,setError]=useState(false);
 async function toggle(){if(!audio.current)return;if(playing)audio.current.pause();else try{await audio.current.play()}catch{setError(true)}}
 return <section className="bc-layout"><div className="bc-copy"><p>Unswitch turns unread email into audio.</p><BrandHeadline /><button className="bc-play" onClick={toggle}>{playing?'Ⅱ':'▶'} &nbsp;{playing?'Pause the sample':'Play the sample'}</button></div>
 <div className={'bc-record '+(playing?'spinning':'')}><div className="bc-label"><Mark/><b>inbox radio</b><small>UNSWITCH</small></div></div>
 <div className="bc-caption"><strong>The evening edition</strong><span>{error?'Audio unavailable':playing?'Playing':'Audio preview'} · 0:{Math.floor(time).toString().padStart(2,'0')}</span></div>
 <audio ref={audio} src="/images/editorial/commute-sample.m4a" preload="metadata" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onTimeUpdate={e=>setTime(e.currentTarget.currentTime)}/></section>
}

export function Studio(){
 const [open,setOpen]=useState(false),[slide,setSlide]=useState(0);
 const slides=["The courtyard today","A sheltered place to sit","Materials and next steps"];
 return <section className="st-layout"><Image fill priority sizes="100vw" src="/images/editorial/assemble-candid.webp" alt="An architect’s pencil studies and folded plans spread across a desk."/>
 <div className="st-copy"><BrandHeadline /><p>Give Unswitch the notes on your computer. Turn them into a presentation you can take into the room.</p><button onClick={()=>setOpen(!open)} aria-expanded={open}>{open?'Close draft ×':'Open the draft ↗'}</button></div>
 {open&&<div className="st-slide"><small>Courtyard proposal</small><h2 aria-live="polite">{slides[slide]}</h2><div><span>{slide+1} / 3</span><button aria-label="Next slide" onClick={()=>setSlide((slide+1)%3)}>→</button></div></div>}</section>
}
