import { PhotoWidget } from "./photo-widget";
import Image from "next/image";
import Link from "next/link";
import { Icon, Wordmark } from "@/components/brand";
import "./editorial.css";

const concepts = [
  { id: "listen", label: "Listen", headline: ["Your inbox,", "for the ride home."], copy: "Turn unread email into a podcast with Unswitch, the AI assistant on your computer.", alt: "A commuter wearing earphones looks out of a train window.", prompt: "Catch me up before my stop.", format: "Inbox podcast", title: "The evening edition", rows: ["The launch date moved to Thursday", "Two replies that need your attention"], meta: "3 min listen" },
  { id: "assemble", label: "Assemble", headline: ["Bring the messy notes.", "Leave with a deck."], copy: "Turn notes from your last few calls into a deck with the AI assistant on your computer.", alt: "Pencil sketches and a folded site plan on a working studio desk.", prompt: "Make the case in three slides.", format: "Presentation draft", title: "Courtyard proposal", rows: ["The courtyard today", "A sheltered place to sit", "Materials and next steps"], meta: "3 slides" },
  { id: "speak", label: "Speak", headline: ["Say it while", "it’s on your mind."], copy: "Talk it through with Unswitch. Keep the notes on your computer, even when you change models.", alt: "A woman records a voice note outside a neighborhood shop.", prompt: "What did I want to ask at two?", format: "Meeting note", title: "For my 2:00", rows: ["Ask Maya about the pilot date", "Bring up the support handoff"], meta: "From your voice notes" },
];
export default async function Editorial({searchParams}: {searchParams: Promise<{v?:string}>}) {
  const {v} = await searchParams;
  const c = concepts.find(item => item.id === v) ?? concepts[0];
  return <main className={'editorial ed-'+c.id}>
    <header><Link className="home-link" href="/"><Wordmark /></Link><nav aria-label="Hero concepts">{concepts.map(item=><Link aria-current={c.id===item.id?'page':undefined} href={'?v='+item.id} key={item.id}>{item.label}</Link>)}</nav></header>
    <section className="ed-intro"><h1>{c.headline[0]}<br/>{c.headline[1]}</h1><p>{c.copy}</p><Link className="ed-action" href="/#get-started">Get Unswitch ↗</Link></section>
    <section key={c.id} className="ed-spread" aria-label="Example request and result">
      <figure><Image src={'/images/editorial/'+c.id+'-candid.webp'} fill sizes="(max-width: 700px) 96vw, 65vw" priority alt={c.alt}/><div className="source-count app-tool-row"><Icon name={c.id==="listen"?"mail":c.id==="assemble"?"memory":"voice"}/><span>{c.id==="listen"?"Gmail · Read 8 messages":c.id==="assemble"?"Notes · Read 4 notes":"Voice · Transcribed memo"}</span><Icon name="check"/></div><div className="result-stamp app-local"><i />Running on this computer</div><figcaption className="app-message">{c.prompt}</figcaption><PhotoWidget concept={c.id} rows={c.rows} /></figure>
      <article><small>{c.format} <span> / Example</span></small><h2>{c.title}</h2><div className="ed-result">{c.id==='listen' && <div className="ed-wave" aria-hidden="true">{Array.from({length:48},(_,i)=><i key={i} style={{height:(8+Math.abs(Math.sin(i*1.73)*Math.cos(i*.13))*32)+'px'}}/>)}</div>}
      <ol>{c.rows.map((row,i)=><li key={row}><span>{String(i+1).padStart(2,'0')}</span>{row}</li>)}</ol><small>{c.meta}</small></div></article>
    </section>
  </main>;
}
