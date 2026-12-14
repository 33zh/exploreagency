"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X, ChevronDown, ChevronRight, Check, Play } from "lucide-react";

const services = ["Paid Media", "Website", "SEO & AI SEO", "AI Consulting"];
const industries = ["Home Services", "Healthcare", "Legal"];
const questions = [
  ["Which industries do you focus on?", "We work primarily with home service companies, healthcare providers and legal practices. Our approach is built around the needs, economics and customer journeys of service businesses."],
  ["What does the agency handle?", "We bring together paid advertising, organic search, websites, landing pages, analytics and lead follow-up so that marketing performance can be measured from first visit to qualified enquiry."],
  ["When should we expect results?", "Paid campaigns can begin generating enquiries soon after launch. Sustainable performance improves as data accumulates and campaigns, creative and conversion paths are refined. Organic search generally takes longer."],
  ["Do we own our marketing accounts?", "Your advertising accounts, website, analytics and customer data should remain yours. We build around client-owned infrastructure and transparent reporting."],
  ["How do we get started?", "The first step is a discovery conversation about your goals, market, current acquisition channels and opportunities. From there, a practical plan can be scoped."],
];
const caseStudies = [
  ["GreenValley Flooring", "More qualified enquiries through a clearer conversion journey.", "33%", "Conversion lift"],
  ["FCP Dermatology", "Improved lead efficiency while increasing conversion volume.", "52%", "More conversions"],
  ["Dearborn West Dental", "A more efficient paid search programme for patient acquisition.", "71%", "Lower CPC"],
  ["Automatic Masonry", "Stronger local visibility for high-intent search terms.", "#1", "Search positions"],
];
const articles = [
  ["AI & AUTOMATION", "The missed-call problem: turning more enquiries into conversations", "DEC 11, 2026"],
  ["PAID MEDIA", "What should a service business budget for Google Ads?", "DEC 10, 2026"],
  ["LOCAL SEARCH", "Local service ads and the economics of a booked job", "DEC 09, 2026"],
];

function Button({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <a className={`button ${light ? "button-light" : ""}`} href="#contact">{children}<ArrowUpRight size={16}/></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showClients, setShowClients] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <main>
      <div className="announcement">Now welcoming new partnerships for Q1 2027 <span>·</span> <a href="#contact">Book a discovery call <ArrowUpRight size={12}/></a></div>
      <header className="header">
        <a href="#" className="brand" aria-label="Explore Agency home"><span className="brand-mark">e<span>.</span></span><span>explore<span className="brand-muted">agency</span></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <div className="nav-group"><a href="#services">Services <ChevronDown size={13}/></a><div className="dropdown">{services.map(s=><a key={s} href="#services">{s}</a>)}</div></div>
          <div className="nav-group"><a href="#industries">Industries <ChevronDown size={13}/></a><div className="dropdown">{industries.map(s=><a key={s} href="#industries">{s}</a>)}</div></div>
          <a href="#work">Our Work</a><a href="#about">About</a><a href="#insights">Insights</a>
          <Button>Let's talk</Button>
        </nav>
        <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
      </header>

      <section className="hero">
        <div className="hero-grid"></div>
        <div className="hero-copy">
          <div className="eyebrow"><i/> PERFORMANCE-LED GROWTH PARTNER</div>
          <h1>Growth, without<br/>the <em>guesswork.</em></h1>
          <p className="hero-lede">A smarter way to attract customers, turn attention into action, and build sustainable growth — powered by strategy, data and execution.</p>
          <div className="hero-actions"><Button>Book a discovery call</Button><a className="text-link" href="#work">Explore our work <ArrowUpRight size={15}/></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>EA</span><span>GV</span><span>FC</span><span>+</span></div><div><strong>Built around measurable outcomes</strong><small>Strategy first. Performance always.</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
          <div className="dashboard">
            <div className="dash-top"><span><i/> LIVE PERFORMANCE</span><span>LAST 90 DAYS⌄</span></div>
            <div className="dash-label">Revenue generated</div><div className="dash-number">$1,428,650 <b>↗ 19.4%</b></div>
            <div className="chart"><div className="chart-y"><span>$400k</span><span>$300k</span><span>$200k</span><span>$100k</span></div><svg viewBox="0 0 520 190" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#a9e8c8" stopOpacity=".38"/><stop offset="100%" stopColor="#a9e8c8" stopOpacity="0"/></linearGradient></defs><path d="M0 160 C40 145 55 150 85 126 S140 130 170 105 S220 115 255 78 S310 93 345 60 S400 70 430 36 S485 42 520 12 L520 190 L0 190Z" fill="url(#fill)"/><path d="M0 160 C40 145 55 150 85 126 S140 130 170 105 S220 115 255 78 S310 93 345 60 S400 70 430 36 S485 42 520 12" fill="none" stroke="#a9e8c8" strokeWidth="3"/></svg></div>
            <div className="chart-months"><span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span></div>
            <div className="dash-bottom"><div><small>AVG. RETURN</small><strong>3.75×</strong><em>↑ from 2.5× baseline</em></div><div><small>AD INVESTMENT</small><strong>$373K</strong><em>Across 5 months</em></div></div>
          </div>
          <div className="float-card"><span className="float-icon"><Check size={17}/></span><div><strong>More than clicks.</strong><small>Real business outcomes.</small></div></div>
          <div className="hero-stamp">STRATEGY<br/>× EXECUTION<br/>× GROWTH</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"></div><span>01 / 06</span></div>
      </section>

      <section className="client-strip"><p>GROWTH PARTNERSHIPS BUILT ON TRUST</p><div className="logo-marquee"><div className="logo-track">{["VESTER","GREENVALLEY","ENVISION","DROBOT","BRYER","KOZAK GROUP","NEW TORONTO GROUP","VESTER","GREENVALLEY","ENVISION","DROBOT","BRYER","KOZAK GROUP"].map((n,i)=><span key={i}>{n}</span>)}</div></div></section>

      <section className="section services-section" id="services">
        <div className="section-head"><div><div className="eyebrow dark"><i/> WHAT WE DO</div><h2>Make every part<br/>of growth <em>work harder.</em></h2></div><p>From the first impression to the final conversion, we connect the pieces that move your business forward.</p></div>
        <div className="service-grid">
          <article className="service-card service-dark"><div className="service-no">01 / PAID MEDIA</div><div className="service-art ad-art"><div className="ad-window"><div className="ad-window-top"><i/><i/><i/></div><div className="ad-big">$1.4M <small>revenue</small></div><div className="ad-bars"><i/><i/><i/><i/><i/><i/></div><div className="ad-caption">CAMPAIGN PERFORMANCE <span>+19.4%</span></div></div></div><h3>Turn ad spend into<br/>real opportunities.</h3><p>Campaign strategy and optimization focused on qualified leads, booked work and sustainable returns.</p><ul><li>Paid search & social</li><li>Campaign measurement</li><li>Continuous optimization</li></ul><a className="card-link" href="#contact">Explore paid media <ArrowUpRight size={16}/></a></article>
          <article className="service-card service-green"><div className="service-no">02 / WEBSITE</div><div className="service-art web-art"><div className="browser"><div className="browser-top"><i/><i/><i/></div><div className="browser-content"><div className="browser-kicker">BUILT TO CONVERT</div><div className="browser-title">Make your<br/>next move.</div><div className="browser-button">GET STARTED ↗</div><div className="browser-blocks"><i/><i/><i/></div></div></div></div><h3>Your website should<br/>do more than look good.</h3><p>Fast, clear digital experiences that build confidence and turn visits into qualified enquiries.</p><ul><li>Website strategy & design</li><li>Landing pages</li><li>Conversion optimization</li></ul><a className="card-link" href="#contact">Explore websites <ArrowUpRight size={16}/></a></article>
          <article className="service-card service-lilac"><div className="service-no">03 / SEO & AI SEARCH</div><div className="service-art seo-art"><div className="seo-circle">↗<span>01</span></div><div className="seo-tags"><b>SEARCH</b><b>DISCOVERY</b><b>AUTHORITY</b></div><div className="seo-wave"></div></div><h3>Be found where<br/>decisions begin.</h3><p>Build lasting visibility across search engines and the emerging AI discovery landscape.</p><ul><li>Technical & local SEO</li><li>Content strategy</li><li>AI search readiness</li></ul><a className="card-link" href="#contact">Explore SEO <ArrowUpRight size={16}/></a></article>
        </div>
      </section>

      <section className="dark-band" id="about"><div className="dark-band-inner"><div className="eyebrow"><i/> WHO WE PARTNER WITH</div><h2>Powering ambitious<br/>teams with <em>clarity.</em></h2><p>We partner with businesses that value thoughtful strategy, measurable performance and a team that takes ownership of the details.</p><div className="audience-pills"><span>STARTUPS</span><span>GROWING BUSINESSES</span><span>MID-MARKET</span><span>ENTERPRISE</span></div></div><div className="dark-band-orb"></div></section>

      <section className="section industries" id="industries"><div className="section-head"><div><div className="eyebrow dark"><i/> INDUSTRY EXPERIENCE</div><h2>Built for businesses<br/>where <em>every lead counts.</em></h2></div><p>Deep context matters. We bring practical marketing systems to complex, competitive service categories.</p></div><div className="industry-grid"><a href="#contact" className="industry-card"><div className="industry-image home-img"><span>01</span></div><div><h3>Home services</h3><p>From the first search to a booked job, make local demand work harder.</p><b>Explore industry <ArrowUpRight size={16}/></b></div></a><a href="#contact" className="industry-card"><div className="industry-image health-img"><span>02</span></div><div><h3>Healthcare</h3><p>Build trust, improve patient acquisition and make every enquiry count.</p><b>Explore industry <ArrowUpRight size={16}/></b></div></a><a href="#contact" className="industry-card"><div className="industry-image legal-img"><span>03</span></div><div><h3>Legal</h3><p>Connect high-intent demand with a more considered client journey.</p><b>Explore industry <ArrowUpRight size={16}/></b></div></a></div></section>

      <section className="snapshot"><div className="snapshot-copy"><div className="eyebrow"><i/> YOUR NEXT CHAPTER</div><h2>See what growth<br/>could look like <em>for you.</em></h2><p>A focused conversation to understand your goals, uncover opportunities and map out what to improve next.</p><Button light>Book a discovery call</Button><small>No pressure. Just a useful conversation.</small></div><div className="snapshot-panel"><div className="snapshot-top"><span>GROWTH CLARITY SNAPSHOT</span><span>YOUR BUSINESS / 2027</span></div><h3>Opportunity overview</h3><p>Potential areas to unlock meaningful progress.</p>{[["Acquisition performance","Opportunity identified"],["Website conversion","Room to improve"],["Lead quality","Strong potential"],["Measurement & tracking","Review recommended"],["Next steps","Clear direction"]].map(([a,b],i)=><div className="snapshot-row" key={a}><span className="snapshot-check"><Check size={14}/></span><span>{a}</span><b>{b}</b></div>)}</div></section>

      <section className="section work-section" id="work"><div className="section-head"><div><div className="eyebrow dark"><i/> SELECTED WORK</div><h2>Progress you can<br/><em>put a number on.</em></h2></div><p>Every business is different. The common thread is a clear plan, close execution and results that matter.</p></div><div className="case-grid">{caseStudies.map((c,i)=><a href="#contact" className="case-card" key={c[0]}><div className={`case-image case-${i+1}`}><span>EXPLORE / CASE {String(i+1).padStart(2,"0")}</span><div className="case-graphic">{i===0?"G":i===1?"F":i===2?"D":"A"}</div><div className="case-arrow"><ArrowUpRight/></div></div><div className="case-meta"><span>{c[0]}</span><span>0{i+1}</span></div><h3>{c[1]}</h3><div className="case-result"><strong>{c[2]}</strong><span>{c[3]}</span></div></a>)}</div><div className="center-action"><Button>Discuss your goals</Button></div></section>

      <section className="metrics" id="metrics"><div className="eyebrow"><i/> THE BIG PICTURE</div><h2>Practical growth<br/><em>infrastructure.</em></h2><p>Good marketing is more than a campaign. It is a system you can understand, measure and improve.</p><div className="metric-grid"><div><strong>2019</strong><span>Established</span></div><div><strong>12<span>+</span></strong><span>Industry awards</span></div><div><strong>$100M</strong><span>Client revenue generated</span></div><div><strong>50<span>+</span></strong><span>Client partnerships</span></div></div></section>

      <section className="section partner-section"><div className="section-head"><div><div className="eyebrow dark"><i/> HOW WE WORK</div><h2>Better systems.<br/><em>Better outcomes.</em></h2></div><p>We combine clear strategy, accountable execution and connected technology to help teams move with confidence.</p></div><div className="principles">{["Tailored onboarding","Daily optimization","Connected systems","Faster lead response","Clear revenue tracking","Partner-level support","Strategy before spend"].map((p,i)=><div className="principle" key={p}><span>0{i+1}</span><b>{p}</b><ArrowUpRight size={16}/></div>)}</div><div className="platforms"><span>GOOGLE ADS</span><span>DigitalOcean</span><span>WhatConverts</span><span>Microsoft</span><span>META BUSINESS</span></div></section>

      <section className="section insights" id="insights"><div className="section-head"><div><div className="eyebrow dark"><i/> IDEAS & PERSPECTIVES</div><h2>Latest from<br/><em>the agency.</em></h2></div><a href="#contact" className="text-link">All insights <ArrowUpRight size={16}/></a></div><div className="article-grid">{articles.map((a,i)=><a className="article-card" href="#contact" key={a[1]}><div className={`article-image article-${i+1}`}><span>{a[0]}</span><b>{["AI","ADS","LOCAL"][i]}</b><ArrowUpRight size={18}/></div><div className="article-date">{a[2]} <span>· 5 MIN READ</span></div><h3>{a[1]}</h3><span className="read-link">Read article <ArrowUpRight size={15}/></span></a>)}</div></section>

      <section className="faq-section"><div className="faq-intro"><div className="eyebrow"><i/> GOOD TO KNOW</div><h2>Common questions.<br/><em>Clear answers.</em></h2><p>Want to talk through something more specific? We're happy to help.</p><Button light>Talk to our team</Button></div><div className="faq-list">{questions.map(([q,a],i)=><div className={openFaq===i?"faq-item faq-active":"faq-item"} key={q}><button onClick={()=>setOpenFaq(openFaq===i?null:i)}><span>0{i+1}</span><b>{q}</b><ChevronDown size={18}/></button>{openFaq===i&&<p>{a}</p>}</div>)}</div></section>

      <section className="contact-cta" id="contact"><div className="eyebrow"><i/> LET'S BUILD WHAT'S NEXT</div><h2>Ready to make<br/>growth <em>make sense?</em></h2><p>Tell us where you want to go. We'll help you figure out what it takes to get there.</p><Button light>Start a conversation</Button><div className="cta-ring"></div></section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><a href="#" className="brand brand-light"><span className="brand-mark">e<span>.</span></span><span>explore<span className="brand-muted">agency</span></span></a><p>Strategy, creativity and performance for businesses ready to move forward.</p><a href="mailto:hello@explore.agency">hello@explore.agency <ArrowUpRight size={14}/></a></div><div className="footer-col"><b>EXPLORE</b><a href="#services">Services</a><a href="#industries">Industries</a><a href="#work">Case studies</a><a href="#about">Our story</a><a href="#contact">Contact</a></div><div className="footer-col"><b>WHAT WE DO</b>{services.map(s=><a href="#services" key={s}>{s}</a>)}</div><div className="footer-col"><b>RESOURCES</b><a href="#insights">Articles</a><a href="#work">Case studies</a><a href="#faq">FAQs</a><a href="#contact">Get in touch</a></div><div className="newsletter"><b>GOOD IDEAS, OCCASIONALLY.</b><p>Notes on marketing, technology and building better businesses.</p><form onSubmit={e=>{e.preventDefault();setSubmitted(true)}}><input type="email" placeholder="Your email address" value={email} onChange={e=>setEmail(e.target.value)} required/><button aria-label="Subscribe"><ArrowUpRight size={18}/></button></form>{submitted&&<small className="success">Thanks — your email is ready for our newsletter list.</small>}</div></div><div className="footer-bottom"><span>© 2026 Explore Agency. All rights reserved.</span><div><a href="#contact">Privacy</a><a href="#contact">Terms</a><a href="#top">Back to top ↑</a></div><span>BUILT FOR WHAT'S NEXT.</span></div></footer>
    </main>
  );
}
