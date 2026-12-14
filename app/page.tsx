"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X, ChevronDown, Check, Plus, Minus } from "lucide-react";

const A = "https://www.explore.agency";
const clients = [
  ["Vester", "/figma/brands/vester.png"], ["GreenValley Flooring", "/figma/brands/green-valley.png"],
  ["Envision Improvements", "/figma/brands/envision-improvements.png"], ["Drobot", "/figma/brands/drobot.png"],
  ["Bryer Roofing", "/figma/brands/bryer-roofing.png"], ["Kozak Group", "/figma/brands/kozak-group.png"],
  ["New Toronto Group", "/figma/brands/new-toronto.png"], ["BlackStone Home Services", "/figma/brands/blackstone.png"],
  ["Destiny Roofing", "/figma/brands/destiny-roofing.png"], ["Spectre Sealing", "/figma/brands/spectre-sealing.png"],
  ["Abacus Furniture", "/figma/brands/abacus-furniture.png"], ["Nuova Stone", "/figma/brands/nuova-stone.png"],
  ["PE Management Group", "/figma/brands/pe-management.png"], ["Drain Express", "/figma/brands/drain-express.png"],
];
const caseStudies = [
  {name:"GreenValley Flooring",slug:"greenvalley-flooring",image:"greenvalley-flooring.jpg",result:"33%",detail:"More conversions in the first four months."},
  {name:"FCP Dermatology",slug:"fcp-dermatology",image:"fcp-dermatology.jpg",result:"52%",detail:"Conversion growth with lower cost per conversion."},
  {name:"Dearborn West Dental",slug:"dearborn-west-dental",image:"dearborn-west-dental.jpg",result:"71%",detail:"Lower cost per click in the first full month."},
  {name:"Automatic Masonry",slug:"automatic-masonry",image:"automatic-masonry.jpg",result:"#1",detail:"Search positions for priority masonry terms."},
  {name:"Abacus Furniture",slug:"abacus-furniture",image:"abacus-furniture.jpg",result:"450%",detail:"Higher Meta reach for custom wood tables."},
  {name:"Stonebridge Tax Resolutions",slug:"stonebridge-tax-resolutions",image:"stonebridge-tax-resolutions-portrait.jpg",result:"6 → 1",detail:"Services organized into one consultation journey."},
  {name:"Viguiliouk Law",slug:"viguiliouk-law",image:"viguiliouk-law.jpg",result:"UX",detail:"A client-centred website for a family law practice."},
];
const articles = [
  {category:"AI Consulting",date:"December 11, 2026",title:"AI Receptionist for Service Businesses: What Happens to the Calls You Miss",slug:"ai-receptionist-for-service-businesses"},
  {category:"Paid Media",date:"December 10, 2026",title:"How Much Do Google Ads Cost for a Service Business?",slug:"how-much-do-google-ads-cost"},
  {category:"Paid Media",date:"December 9, 2026",title:"Google Local Service Ads: How They Work and What a Booked Job Really Costs",slug:"google-local-service-ads"},
  {category:"SEO & AI SEO",date:"December 8, 2026",title:"Forecasting SEO Traffic Your CFO Will Accept: From Search Clicks to Booked Jobs",slug:"forecasting-seo-traffic"},
];
const faqs = [
  ["Which industries do you actually specialize in?","Our deepest experience is in home services, healthcare and legal practices. We have developed repeatable approaches for the customer journeys, regulations and competitive dynamics common to these fields. Businesses in adjacent industries are welcome to reach out."],
  ["What does Explore Agency actually do?","We manage connected customer-acquisition programmes across paid search and social, SEO and AI search, email, landing pages, local visibility and call tracking. The work connects first touch through to the booked job or consultation."],
  ["How fast will we start seeing results?","Paid campaigns can begin producing enquiries soon after launch. Reliable optimization takes longer as conversion data builds and targeting, creative and follow-up are improved. Organic search follows a longer horizon."],
  ["Are we locked into a long-term contract?","Engagements can be structured month to month or around a longer commitment. The right arrangement depends on the work involved, the runway needed and the commercial goals."],
  ["What's the first step to working together?","It begins with a discovery conversation about your services, market, lead sources and current performance. A market and unit-economics review helps determine whether paid media, SEO or another investment is sensible."],
  ["Who owns the accounts, data, and creatives?","Client accounts, websites, analytics, landing pages and creative assets should remain under the client's ownership. Access and operating arrangements are agreed as part of onboarding."],
  ["Do you use AI in the work?","AI can support research, analysis, content workflows, creative exploration and reporting. Strategic decisions and client-facing work still need human review and accountability."],
];

function CTA({children="Book a discovery call",light=false}:{children?:React.ReactNode;light?:boolean}) {
  return <a className={`button ${light?"button-light":""}`} href="/contact">{children}<ArrowUpRight size={16}/></a>;
}
function Eyebrow({children,dark=false}:{children:React.ReactNode;dark?:boolean}) {
  return <div className={`eyebrow ${dark?"dark":""}`}><i/>{children}</div>;
}
function Logo({light=false}:{light?:boolean}) {
  return <a href="/" className={`brand ${light?"brand-light":""}`} aria-label="Explore Agency home"><img src={A+"/figma/footer/logo-wordmark.svg"} alt="Explore Agency"/></a>;
}
function SectionTitle({tag,title,italic,description}:{tag:string;title:string;italic?:string;description?:string}) {
  return <div className="section-head"><div><Eyebrow dark>{tag}</Eyebrow><h2>{title} {italic&&<em>{italic}</em>}</h2></div>{description&&<p>{description}</p>}</div>;
}

export default function Home() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [showClients,setShowClients]=useState(false);
  const [faqOpen,setFaqOpen]=useState<number|null>(null);
  const [service,setService]=useState("Paid Media");
  const [email,setEmail]=useState("");
  const [subscribed,setSubscribed]=useState(false);
  const [newsletterError,setNewsletterError]=useState("");
  const serviceContent:Record<string,{title:string;points:string[];image:string;metrics:[string,string,string,string,string,string]}> = {
    "Paid Media":{title:"Turning ad spend into booked jobs.",points:["Daily campaign optimization","Track spend through to real booked jobs","Move budget toward the strongest campaigns","Show up when customers search for your services"],image:"/figma/tab-bars/paid-media.svg",metrics:["Revenue","$1.4M","+19% vs last quarter","Avg ROAS","3.75×","↑ from 2.53× baseline"]},
    "Website":{title:"Websites built to turn visits into enquiries.",points:["Clear conversion paths across devices","Landing pages aligned with campaign intent","Fast, accessible and responsive experiences","Measure the actions that matter"],image:"/figma/tab-bars/website.svg",metrics:["Conversion","Optimized","Built around enquiries","Experience","Responsive","Designed for every screen"]},
    "SEO & AI SEO":{title:"Be visible when customers are ready to choose.",points:["Technical and local search foundations","Content built around real customer intent","Structured data and search visibility","Prepare your brand for AI-powered discovery"],image:"/figma/tab-bars/seo.svg",metrics:["Visibility","Organic","Long-term growth","Search","Local + AI","Built for discovery"]},
  };
  const selected=serviceContent[service];
  return <main id="top">
    <div className="announcement">Now accepting for Q1, 2027 <span>·</span> <a href="/contact">Book a discovery call <ArrowUpRight size={12}/></a></div>
    <header className="header">
      <Logo/>
      <nav className={menuOpen?"nav nav-open":"nav"}>
        <div className="nav-group"><button>Services <ChevronDown size={13}/></button><div className="dropdown">{["Paid Media","Website","SEO & AI SEO","AI Consulting"].map((v,i)=><a key={v} href={i===3?"/services/ai-consulting":`/services/${["paid-media","website","seo-ai-seo"][i]}`}>{v}</a>)}</div></div>
        <div className="nav-group"><button>Industries <ChevronDown size={13}/></button><div className="dropdown mega-dropdown"><b>Business types</b><a href="/solutions/startups">Startups</a><a href="/solutions/mid-market">Mid-Market</a><a href="/solutions/small-business">Small Business</a><a href="/solutions/enterprise">Enterprise</a><b>Home services</b><a href="/industries/kitchen-bath">Kitchen & Bath</a><a href="/industries/flooring">Flooring Companies</a><a href="/industries/roofing">Roofing Companies</a><a href="/industries/plumbing-drain">Plumbing & Drain</a><a href="/industries/electrical">Electrical</a><b>Healthcare</b><a href="/industries/private-practices">Private Practices</a><a href="/industries/specialist-clinics">Specialist Clinics</a><a href="/industries/dental">Dental</a><a href="/industries/aesthetics">Aesthetics</a><a href="/industries/allied-health">Allied Health</a><b>Legal</b><a href="/industries/corporate-law">Corporate Law</a><a href="/industries/criminal-defence">Criminal Defence</a><a href="/industries/personal-injury">Personal Injury</a><a href="/industries/employment-law">Employment Law</a><a href="/industries/family-law">Family Law</a></div></div>
        <a href="/our-story">Our Story</a><a href="/careers">Careers</a><a href="/tech-partners">Tech Partners</a><a href="/contact">Contact</a>
        <div className="nav-group"><button>Resources <ChevronDown size={13}/></button><div className="dropdown"><a href="/blog">Blogs</a><a href="/case-studies">Case Studies</a><a href="/faqs">FAQs</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms-of-service">Terms of Service</a></div></div>
        <CTA/>
      </nav>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <Eyebrow>GROWTH STRATEGY · DATA · EXECUTION</Eyebrow>
        <h1>Growth, without<br/>the <em>guesswork.</em></h1>
        <p className="hero-lede">A better approach to customer acquisition, conversion, and growth, backed by strategy, data, and execution.</p>
        <div className="hero-actions"><CTA>Discovery with Co-Founder</CTA><a className="text-link" href="/case-studies">See Our Work <ArrowUpRight size={15}/></a></div>
      </div>
      <div className="hero-visual">
        <div className="hero-visual-image"><img src={A+"/figma/tab-bars/paid-media.svg"} alt="Paid media campaign performance preview"/></div>
        <div className="hero-visual-note"><span><Check size={15}/></span><div><b>From first click to booked job</b><small>Connected acquisition and conversion</small></div></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"></div><span>01 / 06</span></div>
    </section>

    <section className="client-strip"><p>TRUSTED BY AMBITIOUS TEAMS</p><div className="logo-marquee"><div className="logo-track">{[...clients.slice(0,7),...clients.slice(0,7)].map(([name,src],i)=><span className="client-logo" key={name+i}><img src={A+src} alt={name}/></span>)}</div></div><div className="logo-marquee second"><div className="logo-track reverse">{[...clients.slice(7),...clients.slice(7)].map(([name,src],i)=><span className="client-logo" key={name+i}><img src={A+src} alt={name}/></span>)}</div></div></section>

    <section className="section services-section" id="services">
      <SectionTitle tag="WHAT WE DO" title="Turning strategy into" italic="measurable growth." description="A connected approach to acquisition and conversion, built around the numbers that move your business forward."/>
      <div className="service-tabs">{Object.keys(serviceContent).map(v=><button key={v} onClick={()=>setService(v)} className={service===v?"active":""}>{v}</button>)}</div>
      <div className="service-feature">
        <div className="service-feature-copy"><div className="service-index">0{Object.keys(serviceContent).indexOf(service)+1} / {service.toUpperCase()}</div><h3>{selected.title}</h3><ul>{selected.points.map(p=><li key={p}><Check size={15}/>{p}</li>)}</ul><a className="card-link" href={`/solutions/${service.toLowerCase().replaceAll(" ","-").replace("&-","")}`}>Learn More <ArrowUpRight size={16}/></a></div>
        <div className="service-feature-visual"><img src={A+selected.image} alt={service+" visual"}/><div className="performance-card"><div><small>{selected.metrics[0]}</small><strong>{selected.metrics[1]}</strong><em>{selected.metrics[2]}</em></div><div><small>{selected.metrics[3]}</small><strong>{selected.metrics[4]}</strong><em>{selected.metrics[5]}</em></div></div></div>
      </div>
      <div className="service-ai"><span>ALSO AVAILABLE</span><b>AI Consulting</b><p>Practical AI systems for better response times, smarter operations and stronger customer experiences.</p><a href="/solutions/ai-consulting">Learn More <ArrowUpRight size={15}/></a></div>
    </section>

    <section className="section clients-section">
      <SectionTitle tag="OUR CLIENTS" title="Powering the world's" italic="best teams." description="From early-stage companies to established operators, we partner with teams focused on durable, measurable growth."/>
      <div className="client-grid">{clients.slice(0,showClients?14:7).map(([name,src])=><div className="client-tile" key={name}><img src={A+src} alt={name}/></div>)}</div>
      <button className="show-more" onClick={()=>setShowClients(!showClients)}>{showClients?"Show Fewer Clients":"Show More Clients"} {showClients?<Minus size={15}/>:<Plus size={15}/>}</button>
    </section>

    <section className="section industries" id="industries">
      <SectionTitle tag="WHO WE HELP" title="Built for industries where" italic="performance matters." description="Specialized marketing systems for service businesses operating in competitive, high-consideration markets."/>
      <div className="industry-grid">
        <a href="/industries/home-services" className="industry-card"><img src={A+"/figma/services/home-services.jpg"} alt="Home services"/><div><span>01 / HOME SERVICES</span><h3>Home Services</h3><p>Acquisition, landing pages, call tracking and follow-up designed to turn local demand into booked jobs.</p><b>Learn More <ArrowUpRight size={16}/></b></div></a>
        <a href="/industries/healthcare" className="industry-card"><img src={A+"/figma/services/healthcare.jpg"} alt="Healthcare"/><div><span>02 / HEALTHCARE</span><h3>Healthcare</h3><p>Patient acquisition and reporting approaches designed around trust, privacy and better intake quality.</p><b>Learn More <ArrowUpRight size={16}/></b></div></a>
        <a href="/industries/legal" className="industry-card"><img src={A+"/figma/services/legal.jpg"} alt="Legal"/><div><span>03 / LEGAL</span><h3>Legal</h3><p>Connect high-intent enquiries with stronger intake, tracking and matter qualification.</p><b>Learn More <ArrowUpRight size={16}/></b></div></a>
      </div>
    </section>

    <section className="snapshot"><div className="snapshot-copy"><Eyebrow>YOUR NEXT STAGE OF GROWTH</Eyebrow><h2>See what growth<br/>could look like <em>for you.</em></h2><p>Use a discovery conversation to review your current marketing, understand where leads are being lost and identify practical improvements across acquisition and operations.</p><CTA light>Book a Discovery Call</CTA><small>Leave with a clearer view of what to improve next.</small></div><div className="snapshot-panel"><div className="snapshot-top"><span>GROWTH CLARITY SNAPSHOT</span><span>OPPORTUNITY REVIEW</span></div><h3>Growth Clarity Snapshot</h3><p>A practical first look at the areas that shape performance.</p>{[["Ads Performance","Opportunity Found"],["Website Conversion","Needs Improvement"],["Lead Quality","Strong Potential"],["Tracking","Gaps Found"],["Next Steps","Clear Direction"]].map(([a,b])=><div className="snapshot-row" key={a}><span className="snapshot-check"><Check size={14}/></span><span>{a}</span><b>{b}</b></div>)}</div></section>

    <section className="section work-section" id="work">
      <SectionTitle tag="CASE STUDIES" title="Built to create" italic="measurable momentum." description="A selection of client work across home services, healthcare and professional services."/>
      <div className="case-grid">{caseStudies.map((c,i)=><a href={`/case-studies/${c.slug}`} className="case-card" key={c.slug}><div className="case-image"><img src={A+`/figma/case-studies/${c.image}`} alt={c.name}/><span>0{i+1}</span><i><ArrowUpRight size={18}/></i></div><div className="case-meta"><span>{c.name}</span><span>CASE STUDY</span></div><div className="case-result"><strong>{c.result}</strong><p>{c.detail}</p></div><b className="case-link">View Case Study <ArrowUpRight size={15}/></b></a>)}</div>
      <div className="center-action"><CTA>See All Case Studies</CTA></div>
    </section>

    <section className="metrics"><Eyebrow>EXPLORE AGENCY AT A GLANCE</Eyebrow><h2>Practical growth<br/><em>infrastructure.</em></h2><p>We work alongside clients to build systems that can be measured, improved and scaled.</p><div className="metric-grid"><div><strong>2019</strong><span>Established Since</span></div><div><strong>12+</strong><span>Awards Won</span></div><div><strong>$100M</strong><span>Client Generated Revenue</span></div><div><strong>50+</strong><span>Clients</span></div></div></section>

    <section className="section partner-section"><SectionTitle tag="OUR APPROACH" title="Growth works better" italic="with the right partner." description="Strategy, execution, tracking and AI-supported optimization work together to make performance more visible and actionable."/><div className="principles">{["Tailored Onboarding","Daily Optimization","Complete Integration","Speed to Lead Systems","Clear Revenue Tracking","Partner Level Support","Strategy Before Spend"].map((p,i)=><div className="principle" key={p}><span>0{i+1}</span><b>{p}</b><ArrowUpRight size={16}/></div>)}</div><div className="partner-logos"><span>GOOGLE ADS PARTNER</span><span>DigitalOcean</span><span>WhatConverts</span><span>Microsoft</span><span>META ADS PARTNER</span></div><div className="center-action"><CTA>Become a Partner</CTA></div></section>

    <section className="section insights" id="insights"><SectionTitle tag="ARTICLES" title="Latest from" italic="Explore Agency." description="Ideas and practical guidance on marketing, technology and building better growth systems."/><div className="article-grid">{articles.map((a,i)=><a className="article-card" href={`/blog/${a.slug}`} key={a.slug}><div className={`article-image article-${i+1}`}><span>{a.category}</span><b>{["AI","ADS","LOCAL","SEO"][i]}</b><ArrowUpRight size={18}/></div><div className="article-date">{a.date}</div><h3>{a.title}</h3><span className="read-link">Read article <ArrowUpRight size={15}/></span></a>)}</div><div className="center-action"><a className="text-link" href="/blog">View All Articles <ArrowUpRight size={15}/></a></div></section>

    <section className="faq-section" id="faq"><div className="faq-intro"><Eyebrow>FAQ</Eyebrow><h2>Common questions,<br/><em>clear answers.</em></h2><p>Need more detail about working together? Start with a conversation and we'll point you in the right direction.</p><CTA light>Contact Us</CTA></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={faqOpen===i?"faq-item faq-active":"faq-item"} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?null:i)} aria-expanded={faqOpen===i}><span>0{i+1}</span><b>{q}</b>{faqOpen===i?<Minus size={17}/>:<Plus size={17}/>}</button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></section>

    <section className="contact-cta"><Eyebrow dark>LET'S TALK</Eyebrow><h2>Ready to make<br/>growth <em>make sense?</em></h2><p>Tell us what you are working toward. We'll help identify the next practical step.</p><CTA light>Contact Us</CTA></section>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><Logo light/><p>Strategy, systems and execution for businesses ready to grow with clarity.</p><a href="/contact">Contact Us <ArrowUpRight size={14}/></a></div><div className="footer-col"><b>INDUSTRIES</b><a href="/industries/home-services">Home Services</a><a href="/industries/healthcare">Healthcare</a><a href="/industries/legal">Legal</a><a href="/industries/startups">Startups</a><a href="/industries/enterprise">Enterprise</a></div><div className="footer-col"><b>SERVICES</b><a href="/solutions/paid-media">Paid Media</a><a href="/solutions/website">Website</a><a href="/solutions/seo">SEO & AI SEO</a><a href="/solutions/ai-consulting">AI Consulting</a></div><div className="footer-col"><b>EXPLORE</b><a href="/our-story">Our Story</a><a href="/careers">Careers</a><a href="/tech-partners">Tech Partners</a><a href="/blog">Blogs</a><a href="/case-studies">Case Studies</a><a href="/faqs">FAQs</a></div><div className="newsletter"><b>STAY IN THE KNOW</b><p>Occasional updates on growth, marketing and technology.</p><form onSubmit={async e=>{e.preventDefault();setNewsletterError("");const r=await fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});if(r.ok){setSubscribed(true);setEmail("")}else{const data=await r.json().catch(()=>({}));setNewsletterError(data.error||"We could not complete your sign-up. Please try again.")}}}><input type="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} required/><button aria-label="Subscribe"><ArrowUpRight size={18}/></button></form>{subscribed&&<small className="success">Your request was received.</small>}{newsletterError&&<small className="form-error">{newsletterError}</small>}</div></div><div className="footer-bottom"><span>© 2026 Explore Agency. All rights reserved.</span><div><a href="/privacy-policy">Privacy Policy</a><a href="/terms-of-service">Terms of Service</a><a href="#top">Back to top ↑</a></div><span>BUILT FOR WHAT'S NEXT.</span></div></footer>
  </main>;
}
