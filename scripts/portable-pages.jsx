import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync, writeFileSync } from "node:fs";
import { OpeningGuide, DeadlinesGuide } from "../app/uygulama-sayfalari";
import { SourceDirectory } from "../app/kaynak-listesi";
import { GuideLayout } from "../app/rehber-yerlesimi";
import { canonicalBase, directory, guideMetadata, home, mountedBase, opening, timing } from "../app/rehber-adresleri";
import Guide from "../app/guide";
import css from "../app/style.css";

const themeScript = `const main = document.querySelector("main");
const button = document.querySelector("[data-reader-theme]");
try { main.dataset.theme = localStorage.getItem("icra-theme") || "light"; } catch {}
button.addEventListener("click", () => {
  main.dataset.theme = main.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("icra-theme", main.dataset.theme); } catch {}
});`;
const payload = JSON.stringify(readFileSync(0, "utf8"));
const startup = `const payload=${payload};
try {
  const bytes = Uint8Array.from(atob(payload), char => char.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  const script = document.createElement("script");
  script.src = URL.createObjectURL(new Blob([await new Response(stream).arrayBuffer()], { type: "text/javascript" }));
  document.body.append(script);
} catch { document.getElementById("uyumluluk").hidden = false; }`;

const landing = <div id="app"><GuideLayout base={mountedBase} page={home} workspace>
  <Guide base={mountedBase} />
  <noscript>Atlas araması için JavaScript gerekir. <a href={mountedBase + "/" + directory}>Kaynak listesini aç</a>.</noscript>
  <p hidden id="uyumluluk">Atlas araması için güncel bir tarayıcı kullanın. <a href={mountedBase + "/" + directory}>Kaynak listesi</a></p>
</GuideLayout></div>;
const pages = [
  { id: home, body: landing },
  { id: opening, body: <OpeningGuide base={mountedBase} /> },
  { id: timing, body: <DeadlinesGuide base={mountedBase} /> },
  { id: directory, body: <SourceDirectory base={mountedBase} /> },
];
for (const { id, body } of pages) {
  const { title, description } = guideMetadata[id];
  const url = id === home ? canonicalBase : canonicalBase + "/" + id;
  const data = { "@context":"https://schema.org", "@type":"WebPage", name:title, description, url, inLanguage:"tr", isAccessibleForFree:true, isPartOf:{"@type":"WebSite",name:"İcraOSINT",url:canonicalBase} };
  const page = <html lang="tr"><head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>{title}</title>
    <meta name="description" content={description}/><link rel="canonical" href={url}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={url}/>
    <style dangerouslySetInnerHTML={{__html:css}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/></head>
    <body>{body}{id === home ? <script type="module" dangerouslySetInnerHTML={{__html:startup}}/> : <script dangerouslySetInnerHTML={{__html:themeScript}}/>}</body></html>;
  writeFileSync("dist/" + (id === home ? "icra-osint" : id) + ".html", "<!doctype html>" + renderToStaticMarkup(page));
}
