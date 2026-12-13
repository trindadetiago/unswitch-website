import Link from "next/link";
import {Wordmark} from "@/components/brand";
import {Workspace, Broadcast, Studio} from "./scenes";
import "./directions.css";

const versions = ["Workspace", "Broadcast", "Studio"];
export default async function Directions({searchParams}:{searchParams:Promise<{v?:string;bg?:string}>}) {
  const {v,bg} = await searchParams;
  const current = versions.find(name=>name.toLowerCase()===v) ?? versions[0];
  return <main className={"directions "+current.toLowerCase()}>
    <header className="dir-nav"><Link href="/" aria-label="Unswitch homepage"><Wordmark/></Link><nav aria-label="Hero versions">{versions.map(name=><Link key={name} href={'?v='+name.toLowerCase()} aria-current={name===current?'page':undefined}>{name}</Link>)}</nav><Link className="dir-install" href="/#get-started">Get Unswitch ↗</Link></header>
    {current==="Workspace"?<Workspace background={bg}/>:current==="Broadcast"?<Broadcast/>:<Studio/>}
  </main>;
}
