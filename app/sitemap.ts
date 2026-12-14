import type {MetadataRoute} from "next";

const base="https://contractmeetings.com";
const caseStudies=[
"drain-ridge","automatic-masonry","blackstone-home-services","hair-transplant-centre-toronto",
"stonebridge-tax-resolutions","morgan-model-management","revamp-wellness","knd-complex-litigation",
"the-monterey-ottawa","pe-management-group","alpina-solutions","tcl-electrical","vorob-kitchens",
"isa-cybersecurity","vester-pest-control","viguiliouk-law","envision-improvements","pulse-pain-relief",
"nextgolf","destiny-roofing","kozak-company-group","aura-panel","drobot-construction","keydata",
"bryer-roofing","fcp-dermatology","abacus-furniture","mk-legacy-millwork","new-toronto-group",
"dearborn-west-dental","greenvalley-flooring","drain-express"
];
const articles=[
"ai-receptionist-for-service-businesses","how-much-do-google-ads-cost","google-local-service-ads",
"forecasting-seo-traffic","how-much-does-seo-cost","how-to-show-up-in-ai-overviews",
"llm-seo-for-service-businesses","answer-engine-optimization","med-spa-aesthetics-marketing"
];
export default function sitemap():MetadataRoute.Sitemap {
 const routes=[
 "/","/solutions/paid-media","/solutions/website","/solutions/seo","/solutions/ai-consulting",
 "/industries/home-services","/industries/healthcare","/industries/legal","/our-story","/careers",
 "/tech-partners","/faqs","/privacy-policy","/terms-of-service","/case-studies","/blog","/contact",
 ...caseStudies.map(slug=>`/case-studies/${slug}`),
 ...articles.map(slug=>`/blog/${slug}`)
 ];
 return routes.map(route=>({url:base+route,lastModified:new Date(),changeFrequency:"monthly",priority:route==="/"||route==="/solutions/paid-media"||route==="/industries/home-services"?0.9:route.startsWith("/case-studies/")||route.startsWith("/blog/")?0.5:0.7}));
}
