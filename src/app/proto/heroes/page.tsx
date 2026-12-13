import { HeroExplorer } from "./explorer";
export default async function Heroes({searchParams}:{searchParams:Promise<{v?:string}>}){
const value=Number((await searchParams).v ?? 1);
return <HeroExplorer initial={Number.isInteger(value)&&value>=1&&value<=4?value-1:0}/>;
}
