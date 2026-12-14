"use client";

import Link from "next/link";
import {useState} from "react";
import {ArrowUpRight} from "lucide-react";

type CaseItem=readonly [string,string,string,string];
export default function CaseStudyGrid({items,images}:{items:readonly CaseItem[];images:Record<string,string>}) {
 const [visible,setVisible]=useState(9);
 const shown=items.slice(0,visible);
 return <>
  <div className="case-detail-grid">
   {shown.map((c,i)=><article className="case-detail-card" key={c[0]}>
    {images[c[0]]&&<div className="case-detail-image"><img src={images[c[0]]} alt={c[1]} loading={i<3?"eager":"lazy"}/></div>}
    <div className="case-detail-copy"><span>{String(i+1).padStart(2,"0")} / CLIENT STORY</span><h3>{c[1]}</h3><strong>{c[2]}</strong><p>{c[3]}</p><Link href={`/case-studies/${c[0]}`}>View Case Study <ArrowUpRight size={15}/></Link></div>
   </article>)}
  </div>
  {visible<items.length&&<div className="case-load-more"><span>Showing {shown.length} of {items.length}</span><button type="button" onClick={()=>setVisible(v=>Math.min(v+9,items.length))}>Load more case studies <ArrowUpRight size={16}/></button></div>}
 </>;
}
