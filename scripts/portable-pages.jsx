import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "node:fs";
import { OpeningGuide, DeadlinesGuide } from "../app/uygulama-sayfalari";
import { canonicalBase, guideMetadata, opening, timing } from "../app/rehber-adresleri";
import css from "../app/style.css";

const themeScript = `const main=document.querySelector("main");const button=document.querySelector("[data-reader-theme]");try{main.dataset.theme=localStorage.getItem("icra-theme")||"light"}catch{}button.addEventListener("click",()=>{main.dataset.theme=main.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("icra-theme",main.dataset.theme)}catch{}});`;
const pages = [
  { slug: opening, body: <OpeningGuide base="/icra-osint" /> },
  { slug: timing, body: <DeadlinesGuide base="/icra-osint" /> },
];
for (const { slug, body } of pages) {
  const { title, description } = guideMetadata[slug];
  const url = canonicalBase + "/" + slug;
  const data = { "@context":"https://schema.org", "@type":"WebPage", name:title, description, url, inLanguage:"tr", isAccessibleForFree:true, isPartOf:{"@type":"WebSite",name:"İcraOSINT",url:canonicalBase} };
  const page = <html lang="tr"><head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>{title}</title>
    <meta name="description" content={description}/><link rel="canonical" href={url}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={url}/>
    <style dangerouslySetInnerHTML={{__html:css}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/></head>
    <body>{body}<script dangerouslySetInnerHTML={{__html:themeScript}}/></body></html>;
  writeFileSync("dist/" + slug + ".html", "<!doctype html>" + renderToStaticMarkup(page));
}
