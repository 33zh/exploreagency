import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const sections:Record<string,{title:string;intro:string;items:string[]}> = {
  "services":{title:"Services",intro:"Connected customer acquisition and conversion services, built around measurable business outcomes.",items:["Paid Media","Website Design & Development","SEO & AI Search","AI Consulting"]},
  "industries":{title:"Industries",intro:"Marketing systems designed for competitive, high-consideration service businesses.",items:["Home Services","Healthcare","Legal","Small Business","Mid-Market","Enterprise"]},
  "case-studies":{title:"Case Studies",intro:"Explore examples of strategy, creative and performance work across client industries.",items:["GreenValley Flooring","FCP Dermatology","Dearborn West Dental","Automatic Masonry","Abacus Furniture"]},
  "blog":{title:"Insights",intro:"Practical perspectives on customer acquisition, search, technology and growth.",items:["AI Receptionist for Service Businesses","How Much Do Google Ads Cost?","Google Local Service Ads","Forecasting SEO Traffic"]},
};
export default async function CollectionPage({params}:{params:Promise<{slug?:string[]}>}) {
 const {slug=[]}=await params; const section=sections[slug[0]||""]||sections.services;
 const title=slug.length>1?slug[slug.length-1].split("-").map(x=>x[0]?.toUpperCase()+x.slice(1)).join(" "):section.title;
 return <main className="subpage"><header className="subpage-header"><Link href="/" className="brand">EXPLORE <span>AGENCY</span></Link><Link href="/contact" className="button">Talk to our team <ArrowUpRight size={16}/></Link></header><section className="subpage-hero"><span>EXPLORE AGENCY / {slug.join(" / ").toUpperCase()||"RESOURCES"}</span><h1>{title}<em>.</em></h1><p>{slug.length>1?section.intro:section.intro}</p><Link href="/contact" className="button">Start a conversation <ArrowUpRight size={16}/></Link></section><section className="subpage-content"><span>EXPLORE OUR WORK</span><h2>{slug.length>1?"Related capabilities and resources":"Find the right place to start."}</h2><div className="subpage-grid">{section.items.map((item,i)=><Link href={`/${slug[0]||"services"}/${item.toLowerCase().replaceAll(" ","-").replaceAll("&","and")}`} key={item}><small>0{i+1}</small><h3>{item}</h3><p>Learn how a focused strategy can support stronger acquisition, better conversion and clearer performance.</p><b>Explore <ArrowUpRight size={15}/></b></Link>)}</div></section><footer className="subpage-footer"><p>Have a specific growth challenge?</p><Link href="/contact">Let's talk <ArrowUpRight size={15}/></Link><Link href="/">Back to home</Link></footer></main>;
}
