"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X, ChevronDown, Check, Plus, Minus } from "lucide-react";
import Link from "next/link";

const A = "https://www.explore.agency";
const clients = [
 ["Vester", "/figma/brands/vester.png"], ["GreenValley Flooring", "/figma/brands/greenvalley-flooring.png"],
 ["Envision Improvements", "/figma/brands/envision-improvements.png"], ["Drobot", "/figma/brands/drobot.png"],
 ["Bryer Roofing", "/figma/brands/bryer-roofing.png"], ["Kozak Group", "/figma/brands/kozak-group.png"],
 ["New Toronto Group", "/figma/brands/new-toronto-group.png"], ["BlackStone Home Services", "/figma/brands/blackstone-home-services.png"],
 ["Destiny Roofing", "/figma/brands/destiny-roofing.png"], ["Spectre Sealing", "/figma/brands/spectre-sealing.png"],
 ["Abacus Furniture", "/figma/brands/abacus-furniture.png"], ["Nuova Stone", "/figma/brands/nuova-stone.png"],
 ["PE Management Group", "/figma/brands/pe-management-group.png"], ["Drain Express", "/figma/brands/drain-express.png"],
];
const caseStudies = [
  {name:"GreenValley Flooring",slug:"greenvalley-flooring",image:"https://cdn.sanity.io/images/osbx04ly/production/db92aac7d13a9e936595a314654a3fd642c7d90b-1472x800.jpg?fit=crop&h=400&w=736",result:"33%",detail:"More conversions in the first four months."},
  {name:"FCP Dermatology",slug:"fcp-dermatology",image:"https://cdn.sanity.io/images/osbx04ly/production/e8e8b06711d34b51e269949803c8cc6821e02374-1174x1446.jpg?fit=crop&h=400&rect=0%2C404%2C1174%2C638&w=736",result:"52%",detail:"Conversion growth with lower cost per conversion."},
  {name:"Dearborn West Dental",slug:"dearborn-west-dental",image:"https://cdn.sanity.io/images/osbx04ly/production/c2b9f031f462365d8692c300d301d8058bf04f2a-752x1344.jpg?fit=crop&h=400&rect=0%2C468%2C752%2C409&w=736",result:"71%",detail:"Lower cost per click in the first full month."},
  {name:"Automatic Masonry",slug:"automatic-masonry",image:"https://cdn.sanity.io/images/osbx04ly/production/6d0ec5590fced269919c5073b63413bd318d325e-430x606.jpg?fit=crop&h=400&rect=0%2C186%2C430%2C234&w=736",result:"#1",detail:"Search positions for priority masonry terms."},
  {name:"Abacus Furniture",slug:"abacus-furniture",image:"https://cdn.sanity.io/images/osbx04ly/production/36a5ad66fd8eaf6e0f1815ddb5fa9a4ad8536b60-640x896.jpg?fit=crop&h=400&rect=0%2C274%2C640%2C348&w=736",result:"450%",detail:"Higher Meta reach for custom wood tables."},
  {name:"Stonebridge Tax Resolutions",slug:"stonebridge-tax-resolutions",image:"https://cdn.sanity.io/images/osbx04ly/production/77ae2982322ff673f3a396deafda77679b1872f4-1472x800.jpg?fit=crop&h=400&w=736",result:"6 → 1",detail:"Services organized into one consultation journey."},
  {name:"Viguiliouk Law",slug:"viguiliouk-law",image:"https://cdn.sanity.io/images/osbx04ly/production/543e50ee95e190c89abae0d994e9b01c7b02fc25-430x606.jpg?fit=crop&h=400&rect=0%2C186%2C430%2C234&w=736",result:"UX",detail:"A client-centred website for a family law practice."},
];
const articles = [
  {category:"AI Consulting",date:"December 11, 2026",title:"AI Receptionist for Service Businesses: What Happens to the Calls You Miss",slug:"ai-receptionist-for-service-businesses",image:"https://cdn.sanity.io/images/osbx04ly/production/1adb710edb2ba2d50f58322b2624a9d66843152b-2752x1536.webp?fit=crop&h=520&rect=147%2C0%2C2458%2C1536&w=832",alt:"AI receptionist for service businesses"},
  {category:"Paid Media",date:"December 10, 2026",title:"How Much Do Google Ads Cost for a Service Business?",slug:"how-much-do-google-ads-cost",image:"https://cdn.sanity.io/images/osbx04ly/production/e783a92cfb12012a0b032d759d364c09353c251c-2752x1536.webp?fit=crop&h=520&rect=147%2C0%2C2458%2C1536&w=832",alt:"Google Ads costs"},
  {category:"Paid Media",date:"December 9, 2026",title:"Google Local Service Ads: How They Work and What a Booked Job Really Costs",slug:"google-local-service-ads",image:"https://cdn.sanity.io/images/osbx04ly/production/8452346c8162f2a0183bea009620b7b3484121d1-2752x1536.webp?fit=crop&h=520&rect=147%2C0%2C2458%2C1536&w=832",alt:"Google Local Service Ads"},
  {category:"SEO & AI SEO",date:"December 8, 2026",title:"Forecasting SEO Traffic Your CFO Will Accept: From Search Clicks to Booked Jobs",slug:"forecasting-seo-traffic",image:"https://cdn.sanity.io/images/osbx04ly/production/819ffbcd44953e8c75a6469db20cdb3f63cf76e4-2752x1536.webp?fit=crop&h=520&rect=147%2C0%2C2458%2C1536&w=832",alt:"SEO traffic forecasting"}
];
const faqs = [
  ["Which industries do you actually specialize in?","Our core focus is on service businesses, particularly home services (roofing, HVAC, plumbing, renovation, landscaping, waterproofing), healthcare (dental, aesthetics, specialist clinics, allied health), and legal (personal injury, criminal defence, family law, employment law). These are the industries where we've built the most playbooks, benchmarks, and repeatable systems. If you're outside these industries, reach out. We'll let you know if we're the right fit."],
  ["What does Explore Agency actually do?","We lead and run full-funnel marketing for service businesses: Google Ads, Meta Ads, SEO and AI search, email marketing, landing pages, local search and call tracking. Most of our clients are in home services, healthcare and legal. We don't just drive traffic. We build the system behind it, from the first click to the booked job or consultation, and manage it month over month so the numbers actually move."],
  ["How fast will we start seeing results?","With paid ads, leads typically start coming in shortly after launch. But meaningful, optimized performance takes longer as we gather data, refine targeting, test creatives, and tighten the funnel. SEO operates on a longer timeline. Every business and market is different, so we set clear expectations during onboarding based on your specific situation."],
  ["Are we locked into a long-term contract?","We offer both flexible month-to-month arrangements and longer-term agreements. Month-to-month gives you the freedom to reassess at any time. Longer-term commitments often come with more favourable terms and allow us to plan bigger strategic moves (like SEO campaigns or website builds) that need time to play out. Either way, we don't rely on contracts to keep clients. We rely on results."],
  ["What's the first step to working together?","It starts with a discovery call. We'll ask about your services, your service area, where your leads are coming from today, and what's working or not. From there, we put together a market read (demand, competition, realistic unit economics) so we can tell you honestly whether paid media or SEO makes sense, and what kind of results to expect before any money gets spent. No pitch deck, no pressure. If it's a fit, we scope it out and get started. If it's not, we'll tell you."],
  ["Who owns the accounts, data, and creatives?","You do. Your Google Ads account, your Meta account, your analytics, your website, your landing pages, your creatives. All of it belongs to you. If we ever part ways, you keep everything. We believe that's how it should be. You're investing in your business's marketing infrastructure, and it should stay with you regardless of who's managing it."],
  ["Do you use AI in the work?","Yes, where it makes sense. We use AI tools across research, content development, data analysis, creative iteration, and reporting. It helps us move faster and dig deeper without sacrificing quality. But we don't automate decisions blindly. Every strategy, every campaign change, and every piece of content that goes out is reviewed and approved by a real person on our team. AI makes us more efficient. It doesn't replace the thinking."],
];

function CTA({children="Book a discovery call",light=false}:{children?:React.ReactNode;light?:boolean}) {
  return <Link className={`button ${light?"button-light":""}`} href="/contact">{children}<ArrowUpRight size={16}/></Link>;
}
function Eyebrow({children,dark=false}:{children:React.ReactNode;dark?:boolean}) {
  return <div className={`eyebrow ${dark?"dark":""}`}><i/>{children}</div>;
}
function Logo({light=false}:{light?:boolean}) {
  return <Link href="/" className={`brand ${light?"brand-light":""}`} aria-label="Explore Agency home"><span className="brand-wordmark">EXPLORE<span>AGENCY</span></span></Link>;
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
    "Paid Media":{title:"Turning Ad Spend Into Booked Jobs.",points:["Daily campaign optimization","Track every dollar to real booked jobs","Shift budget to what's working","Show up when homeowners are searching for your services"],image:"/figma/tab-bars/paid-media.svg",metrics:["Revenue","$1.4M","+19% vs last quarter","Avg ROAS","3.75×","↑ from 2.53× baseline"]},
    "Website":{title:"Websites built to turn visits into enquiries.",points:["Clear conversion paths across devices","Landing pages aligned with campaign intent","Fast, accessible and responsive experiences","Measure the actions that matter"],image:"/figma/tab-bars/website.svg",metrics:["Conversion","Optimized","Built around enquiries","Experience","Responsive","Designed for every screen"]},
    "SEO & AI SEO":{title:"Be visible when customers are ready to choose.",points:["Technical and local search foundations","Content built around real customer intent","Structured data and search visibility","Prepare your brand for AI-powered discovery"],image:"/figma/tab-bars/seo.svg",metrics:["Visibility","Organic","Long-term growth","Search","Local + AI","Built for discovery"]},
  };
  const selected=serviceContent[service];
  return <main id="top">
    <div className="announcement">Now accepting for Q1, 2027 <span>·</span> <a href="/contact">Book a discovery call <ArrowUpRight size={12}/></a></div>
    <header className="header">
      <Logo/>
      <nav className={menuOpen?"nav nav-open":"nav"}>
        <div className="nav-group"><button>Services <ChevronDown size={13}/></button><div className="dropdown">{["Paid Media","Website","SEO & AI SEO","AI Consulting"].map((v,i)=><Link key={v} href={["/solutions/paid-media","/solutions/website","/solutions/seo","/solutions/ai-consulting"][i]}>{v}</Link>)}</div></div>
        <div className="nav-group"><button>Industries <ChevronDown size={13}/></button><div className="dropdown mega-dropdown"><b>Business types</b><Link href="/solutions/startups">Startups</Link><Link href="/solutions/mid-market">Mid-Market</Link><Link href="/solutions/small-business">Small Business</Link><Link href="/solutions/enterprise">Enterprise</Link><b>Home services</b><Link href="/industries/kitchen-bath">Kitchen & Bath</Link><Link href="/industries/flooring">Flooring Companies</Link><Link href="/industries/roofing">Roofing Companies</Link><Link href="/industries/plumbing-drain">Plumbing & Drain</Link><Link href="/industries/electrical">Electrical</Link><b>Healthcare</b><Link href="/industries/private-practices">Private Practices</Link><Link href="/industries/specialist-clinics">Specialist Clinics</Link><Link href="/industries/dental">Dental</Link><Link href="/industries/aesthetics">Aesthetics</Link><Link href="/industries/allied-health">Allied Health</Link><b>Legal</b><Link href="/industries/corporate-law">Corporate Law</Link><Link href="/industries/criminal-defence">Criminal Defence</Link><Link href="/industries/personal-injury">Personal Injury</Link><Link href="/industries/employment-law">Employment Law</Link><Link href="/industries/family-law">Family Law</Link></div></div>
        <Link href="/our-story">Our Story</Link><Link href="/careers">Careers</Link><Link href="/tech-partners">Tech Partners</Link><Link href="/contact">Contact</Link>
        <div className="nav-group"><button>Resources <ChevronDown size={13}/></button><div className="dropdown"><Link href="/blog">Blogs</Link><Link href="/case-studies">Case Studies</Link><Link href="/faqs">FAQs</Link><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-of-service">Terms of Service</Link></div></div>
        <CTA/>
      </nav>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <Eyebrow>GROWTH STRATEGY · DATA · EXECUTION</Eyebrow>
        <h1>Growth, without<br/>the <em>guesswork.</em></h1>
        <p className="hero-lede">A better approach to customer acquisition, conversion, and growth, backed by strategy, data, and execution.</p>
        <div className="hero-actions"><CTA>Discovery with Co-Founder</CTA><Link className="text-link" href="/case-studies">See Our Work <ArrowUpRight size={15}/></Link></div>
      </div>
      <div className="hero-visual">
        <div className="hero-visual-image"><div className="hero-dashboard"><span>CAMPAIGN PERFORMANCE</span><strong>3.75×</strong><small>Average return on ad spend</small><div className="hero-bars"><i/><i/><i/><i/><i/><i/></div><footer><b>Revenue growth</b><em>+19% this quarter</em></footer></div></div>
        <div className="hero-visual-note"><span><Check size={15}/></span><div><b>From first click to booked job</b><small>Connected acquisition and conversion</small></div></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"></div><span>01 / 06</span></div>
    </section>

    <section className="client-strip"><p>TRUSTED BY AMBITIOUS TEAMS</p><div className="logo-marquee"><div className="logo-track">{[...clients.slice(0,7),...clients.slice(0,7)].map(([name,src],i)=><span className="client-logo" key={name+i}><span className="client-wordmark">{name}</span></span>)}</div></div><div className="logo-marquee second"><div className="logo-track reverse">{[...clients.slice(7),...clients.slice(7)].map(([name,src],i)=><span className="client-logo" key={name+i}><img src={A+src} alt={name}/></span>)}</div></div></section>

    <section className="section services-section" id="services">
      <SectionTitle tag="WHAT WE DO" title="Turning strategy into" italic="measurable growth." description="A connected approach to acquisition and conversion, built around the numbers that move your business forward."/>
      <div className="service-tabs">{Object.keys(serviceContent).map(v=><button key={v} onClick={()=>setService(v)} className={service===v?"active":""}>{v}</button>)}</div>
      <div className="service-feature">
        <div className="service-feature-copy"><div className="service-index">0{Object.keys(serviceContent).indexOf(service)+1} / {service.toUpperCase()}</div><h3>{selected.title}</h3><ul>{selected.points.map(p=><li key={p}><Check size={15}/>{p}</li>)}</ul><Link className="card-link" href={service==="Paid Media"?"/solutions/paid-media":service==="Website"?"/solutions/website":"/solutions/seo"}>Learn More <ArrowUpRight size={16}/></Link></div>
        <div className="service-feature-visual"><div className="service-artwork" aria-label={service+" performance illustration"}><span>EXPLORE / PERFORMANCE</span><div className="artwork-chart"><i/><i/><i/><i/><i/><i/><i/></div><b>{selected.metrics[1]}</b><small>{selected.metrics[0]} · {selected.metrics[2]}</small></div><div className="performance-card"><div><small>{selected.metrics[0]}</small><strong>{selected.metrics[1]}</strong><em>{selected.metrics[2]}</em></div><div><small>{selected.metrics[3]}</small><strong>{selected.metrics[4]}</strong><em>{selected.metrics[5]}</em></div></div></div>
      </div>
      <div className="service-ai"><span>ALSO AVAILABLE</span><b>AI Consulting</b><p>Practical AI systems for better response times, smarter operations and stronger customer experiences.</p><Link href="/solutions/ai-consulting">Learn More <ArrowUpRight size={15}/></Link></div>
    </section>

    <section className="section clients-section">
      <SectionTitle tag="OUR CLIENTS" title="Powering the world's" italic="best teams." description="From startups to public companies, we partner with teams who care about real, sustainable growth."/>
      <div className="client-grid">{clients.slice(0,showClients?14:7).map(([name,src])=><div className="client-tile" key={name}><img src={A+src} alt={name}/></div>)}</div>
      <button className="show-more" onClick={()=>setShowClients(!showClients)}>{showClients?"Show Fewer Clients":"Show More Clients"} {showClients?<Minus size={15}/>:<Plus size={15}/>}</button>
    </section>

    <section className="section industries" id="industries">
      <SectionTitle tag="WHO WE HELP" title="Built for industries where" italic="performance matters." description="Specialized marketing systems for service businesses operating in competitive, high-consideration markets."/>
      <div className="industry-grid">
        <Link href="/industries/home-services" className="industry-card"><div className="industry-art home-art" aria-hidden="true"/><div><span>01 / HOME SERVICES</span><h3>Home Services</h3><p>Paid media, landing pages, call tracking, and follow-up systems built to turn local demand into booked jobs.</p><b>Learn More <ArrowUpRight size={16}/></b></div></Link>
        <Link href="/industries/healthcare" className="industry-card"><div className="industry-art health-art" aria-hidden="true"/><div><span>02 / HEALTHCARE</span><h3>Healthcare</h3><p>HIPAA-aware campaigns, patient funnels, and reporting systems designed to attract the right inquiries and improve intake quality.</p><b>Learn More <ArrowUpRight size={16}/></b></div></Link>
        <Link href="/industries/legal" className="industry-card"><div className="industry-art legal-art" aria-hidden="true"/><div><span>03 / LEGAL</span><h3>Legal</h3><p>Marketing systems for law firms that connect high-intent traffic with better intake, tracking, and case qualification.</p><b>Learn More <ArrowUpRight size={16}/></b></div></Link>
      </div>
    </section>

    <section className="snapshot"><div className="snapshot-copy"><Eyebrow>YOUR NEXT STAGE OF GROWTH</Eyebrow><h2>See what growth<br/>could look like <em>for you.</em></h2><p>In a discovery call, we'll learn about your business, walk through your current setup, and identify practical opportunities across marketing, conversion, and operations.</p><CTA light>Book a Discovery Call</CTA><small>Leave with a clearer view of what to improve next.</small></div><div className="snapshot-panel"><div className="snapshot-top"><span>GROWTH CLARITY SNAPSHOT</span><span>OPPORTUNITY REVIEW</span></div><h3>Growth Clarity Snapshot</h3><p>Walk away with a clearer picture of what to improve next.</p>{[["Ads Performance","Opportunity Found"],["Website Conversion","Needs Improvement"],["Lead Quality","Strong Potential"],["Tracking","Gaps Found"],["Next Steps","Clear Direction"]].map(([a,b])=><div className="snapshot-row" key={a}><span className="snapshot-check"><Check size={14}/></span><span>{a}</span><b>{b}</b></div>)}</div></section>

    <section className="section work-section" id="work">
      <SectionTitle tag="CASE STUDIES" title="Built to create" italic="measurable momentum." description="A selection of client work across home services, healthcare and professional services."/>
      <div className="case-grid">{caseStudies.map((c,i)=><Link href={`/case-studies/${c.slug}`} className="case-card" key={c.slug}><div className="case-image"><img src={c.image} alt={c.name} loading="lazy"/><span>0{i+1}</span><i><ArrowUpRight size={18}/></i></div><div className="case-meta"><span>{c.name}</span><span>CASE STUDY</span></div><div className="case-result"><strong>{c.result}</strong><p>{c.detail}</p></div><b className="case-link">View Case Study <ArrowUpRight size={15}/></b></Link>)}</div>
      <div className="center-action"><CTA>See All Case Studies</CTA></div>
    </section>

    <section className="metrics"><Eyebrow>EXPLORE AGENCY AT A GLANCE</Eyebrow><h2>Practical growth<br/><em>infrastructure.</em></h2><p>Explore Agency works closely with each client to build systems that can be measured, improved, and scaled.</p><div className="metric-grid"><div><strong>2019</strong><span>Established Since</span></div><div><strong>12+</strong><span>Awards Won</span></div><div><strong>$100M</strong><span>Client Generated Revenue</span></div><div><strong>50+</strong><span>Clients</span></div></div></section>

    <section className="section partner-section"><SectionTitle tag="OUR APPROACH" title="Growth works better" italic="with the right partner." description="We combine strategy, execution, tracking, and AI-supported optimization to help companies move faster and turn marketing into measurable growth."/><div className="principles">{["Tailored Onboarding","Daily Optimization","Complete Integration","Speed to Lead Systems","Clear Revenue Tracking","Partner Level Support","Strategy Before Spend"].map((p,i)=><div className="principle" key={p}><span>0{i+1}</span><b>{p}</b><ArrowUpRight size={16}/></div>)}</div><div className="partner-logos"><span>GOOGLE ADS PARTNER</span><span>DigitalOcean</span><span>WhatConverts</span><span>Microsoft</span><span>META ADS PARTNER</span></div><div className="center-action"><CTA>Become a Partner</CTA></div></section>

    <section className="section insights" id="insights"><SectionTitle tag="ARTICLES" title="Latest from" italic="Explore Agency." description="Ideas and practical guidance on marketing, technology and building better growth systems."/><div className="article-grid">{articles.map((a,i)=><Link className="article-card" href={`/blog/${a.slug}`} key={a.slug}><div className={`article-image article-${i+1}`}>{a.image&&<img src={a.image} alt={a.alt} loading="lazy"/>}<span>{a.category}</span><b>{["AI","ADS","LOCAL","SEO"][i]}</b><ArrowUpRight size={18}/></div><div className="article-date">{a.date}</div><h3>{a.title}</h3><span className="read-link">Read article <ArrowUpRight size={15}/></span></Link>)}</div><div className="center-action"><Link className="text-link" href="/blog">View All Articles <ArrowUpRight size={15}/></Link></div></section>

    <section className="faq-section" id="faq"><div className="faq-intro"><Eyebrow>FAQ</Eyebrow><h2>Common questions,<br/><em>clear answers.</em></h2><p>Still have questions? We're here to help you build a marketing system that actually drives revenue.</p><CTA light>Contact Us</CTA></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={faqOpen===i?"faq-item faq-active":"faq-item"} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?null:i)} aria-expanded={faqOpen===i}><span>0{i+1}</span><b>{q}</b>{faqOpen===i?<Minus size={17}/>:<Plus size={17}/>}</button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></section>

    <section className="contact-cta"><Eyebrow dark>LET'S TALK</Eyebrow><h2>Ready to make<br/>growth <em>make sense?</em></h2><p>Tell us what you are working toward. We'll help identify the next practical step.</p><CTA light>Contact Us</CTA></section>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><Logo light/><p>Strategy, systems and execution for businesses ready to grow with clarity.</p><Link href="/contact">Contact Us <ArrowUpRight size={14}/></Link></div><div className="footer-col"><b>INDUSTRIES</b><Link href="/industries/home-services">Home Services</Link><Link href="/industries/healthcare">Healthcare</Link><Link href="/industries/legal">Legal</Link><Link href="/solutions/startups">Startups</Link><Link href="/solutions/enterprise">Enterprise</Link></div><div className="footer-col"><b>SERVICES</b><Link href="/solutions/paid-media">Paid Media</Link><Link href="/solutions/website">Website</Link><Link href="/solutions/seo">SEO & AI SEO</Link><Link href="/solutions/ai-consulting">AI Consulting</Link></div><div className="footer-col"><b>EXPLORE</b><Link href="/our-story">Our Story</Link><Link href="/careers">Careers</Link><Link href="/tech-partners">Tech Partners</Link><Link href="/blog">Blogs</Link><Link href="/case-studies">Case Studies</Link><Link href="/faqs">FAQs</Link></div><div className="newsletter"><b>STAY IN THE KNOW</b><p>Occasional updates on growth, marketing and technology.</p><form onSubmit={async e=>{e.preventDefault();setNewsletterError("");const r=await fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});if(r.ok){setSubscribed(true);setEmail("")}else{const data=await r.json().catch(()=>({}));setNewsletterError(data.error||"We could not complete your sign-up. Please try again.")}}}><input type="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} required/><button aria-label="Subscribe"><ArrowUpRight size={18}/></button></form>{subscribed&&<small className="success">Your request was received.</small>}{newsletterError&&<small className="form-error">{newsletterError}</small>}</div></div><div className="footer-bottom"><span>© 2026 Explore Agency. All rights reserved.</span><div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-of-service">Terms of Service</Link><a href="#top">Back to top ↑</a></div><span>BUILT FOR WHAT'S NEXT.</span></div></footer>
  </main>;
}
