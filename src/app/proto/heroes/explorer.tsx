"use client";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { Navigation } from "@/components/navigation";
import { ProductDemo } from "@/components/product-demo";
import { InstallOptions } from "@/components/install-options";
import { PermissionDemo } from "@/components/permission-demo";
import { Horizon } from "./horizon";
import { Geometry } from "./geometry";
import { Network } from "./network";
import { Lattice } from "./lattice";
import "./heroes.css";
const variants=[Horizon,Geometry,Network,Lattice];
const names=["Horizon","Geometry","Network","Lattice"];
export function HeroExplorer({initial}:{initial:number}){
 const [current,setCurrent]=useState(initial);
 const [take,setTake]=useState(0);
 const picker=useRef<HTMLElement>(null);
 const highlight=useRef<HTMLSpanElement>(null);
 function select(i:number){setCurrent(i);setTake(t=>t+1);const url=new URL(location.href);url.searchParams.set("v",String(i+1));history.replaceState(null,"",url);}
 useLayoutEffect(()=>{
  const move=()=>{const el=picker.current?.querySelectorAll<HTMLButtonElement>("button")[current];if(el&&highlight.current){highlight.current.style.width=el.offsetWidth+"px";highlight.current.style.transform=`translateX(${el.offsetLeft}px)`;}};
  move();window.addEventListener("resize",move);return()=>window.removeEventListener("resize",move);
 },[current]);
 useEffect(()=>{const frame=requestAnimationFrame(()=>requestAnimationFrame(()=>picker.current?.setAttribute("data-ready","")));return()=>cancelAnimationFrame(frame);},[]);
 useEffect(()=>{function key(e:KeyboardEvent){const target=e.target as HTMLElement;if(/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)||target.isContentEditable||e.metaKey||e.ctrlKey||e.altKey)return;const n=Number(e.key);if(n>=1&&n<=4)select(n-1);else if(e.key==="ArrowRight"){e.preventDefault();select((current+1)%4);}else if(e.key==="ArrowLeft"){e.preventDefault();select((current+3)%4);}else if(e.key.toLowerCase()==="r")setTake(t=>t+1);}document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key);},[current]);
 const Hero=variants[current];
 return <div id="top" className="hero-explorer"><a className="skip-link" href="#main">Skip to content</a><Navigation/><main id="main"><Hero key={current+":"+take}/><section id="product" className="product-section"><div className="container"><div className="section-topline"><span>A little less catching up.</span><span>A little more getting to it.</span></div><ProductDemo/></div></section><section id="control" className="control-section"><div className="container control-grid"><div className="control-copy"><span className="eyebrow">The permission stays with you</span><h2>It can do the work.<br/>You set the limits.</h2><p>Choose what each connection can read or change.</p></div><PermissionDemo/></div></section><section id="get-started" className="get-started"><div className="container start-grid"><div><span className="eyebrow">A little help starts here</span><h2>Make it<br/>your assistant.</h2></div><InstallOptions/></div></section></main><nav ref={picker} className="proto-picker" aria-label="Prototype variants"><span ref={highlight} className="proto-picker-highlight" aria-hidden="true"/>{names.map((name,i)=><button key={name} className="proto-picker-item" data-active={current===i?"":undefined} aria-current={current===i?"true":undefined} onClick={()=>select(i)} title={`Press ${i+1}`}>{name}</button>)}</nav></div>;
}
