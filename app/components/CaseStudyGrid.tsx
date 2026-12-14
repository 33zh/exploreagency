"use client";

import Link from "next/link";
import {useMemo,useState} from "react";
import {ArrowUpRight} from "lucide-react";

type CaseItem=readonly [string,string,string,string];
const categoryBySlug:Record<string,string>={
"drain-ridge":"Home Services","automatic-masonry":"Home Services","blackstone-home-services":"Home Services","hair-transplant-centre-toronto":"Healthcare","stonebridge-tax-resolutions":"Professional Services","morgan-model-management":"Professional Services","revamp-wellness":"Healthcare","knd-complex-litigation":"Legal","the-monterey-ottawa":"Real Estate","pe-management-group":"Real Estate","alpina-solutions":"Home Services","tcl-electrical":"Home Services","vorob-kitchens":"Home Services","isa-cybersecurity":"Technology","vester-pest-control":"Home Services","viguiliouk-law":"Legal","envision-improvements":"Home Services","pulse-pain-relief":"Healthcare","nextgolf":"Retail & Recreation","destiny-roofing":"Home Services","kozak-company-group":"Home Services","aura-panel":"Retail & E-commerce","drobot-construction":"Home Services","keydata":"Technology","bryer-roofing":"Home Services","fcp-dermatology":"Healthcare","abacus-furniture":"Retail & E-commerce","mk-legacy-millwork":"Home Services","new-toronto-group":"Home Services","dearborn-west-dental":"Healthcare","greenvalley-flooring":"Home Services","drain-express":"Home Services"
};
export default function CaseStudyGrid({items,images}:{items:readonly CaseItem[];images:Record<string,string>}) {
 const [visible,setVisible]=useState(9);
 const [filter,setFilter]=useState("All");
 const filters=useMemo(()=>["All",...Array.from(new Set(items.map(item=>categoryBySlug[item[0]]||"Other"))).sort()],[items]);
 const filtered=filter==="All"?items:items.filter(item=>(categoryBySlug[item[0]]||"Other")===filter);
 const shown=filtered.slice(0,visible);
 return <>
  <div className="case-filters" role="group" aria-label="Filter case studies">
   {filters.map(value=><button type="button" key={value} className={filter===value?"active":""} aria-pressed={filter===value} onClick={()=>{setFilter(value);setVisible(9)}}>{value}</button>)}
  </div>
  <div className="case-detail-grid">
   {shown.map((c,i)=><article className="case-detail-card" key={c[0]}>
    {images[c[0]]&&<div className="case-detail-image"><img src={images[c[0]]} alt={c[1]} loading={i<3?"eager":"lazy"}/></div>}
    <div className="case-detail-copy"><span>{String(i+1).padStart(2,"0")} / {categoryBySlug[c[0]]||"CLIENT STORY"}</span><h3>{c[1]}</h3><strong>{c[2]}</strong><p>{c[3]}</p><Link href={`/case-studies/${c[0]}`}>View Case Study <ArrowUpRight size={15}/></Link></div>
   </article>)}
  </div>
  {filtered.length===0&&<p>No case studies in this category yet.</p>}
  {visible<filtered.length&&<div className="case-load-more"><span>Showing {shown.length} of {filtered.length}</span><button type="button" onClick={()=>setVisible(v=>Math.min(v+9,filtered.length))}>Load more case studies <ArrowUpRight size={16}/></button></div>}
 </>;
}
