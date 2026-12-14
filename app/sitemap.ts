import type {MetadataRoute} from "next";
const base="https://www.explore.agency";
export default function sitemap():MetadataRoute.Sitemap {
 const routes=["/solutions/paid-media","/solutions/website","/solutions/seo","/solutions/ai-consulting","/industries/home-services","/industries/healthcare","/industries/legal","/our-story","/careers","/tech-partners","/faqs","/privacy-policy","/terms-of-service","/case-studies","/blog"];
 return routes.map(route=>({url:base+route,lastModified:new Date(),changeFrequency:"monthly",priority:route==="/solutions/paid-media"||route==="/industries/home-services"?0.8:0.6}));
}
