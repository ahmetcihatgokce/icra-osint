import catalog from "./catalog.json";
import { atlas, directory, guideHref } from "./rehber-adresleri";
import { GuideLayout, PageIntro } from "./rehber-yerlesimi";

export function SourceDirectory({ base = "" }: { base?: string }) {
  return <GuideLayout base={base} page={directory}>
    <PageIntro section="Kaynak ve araştırma" title="Kaynak listesi"
      actions={<a href={guideHref(base, atlas)}>Kaynak atlasında ara →</a>}>
      Türkiye’de icra ve alacak araştırması için kurumlar, kayıt türleri ve erişim şartları.
    </PageIntro>
    <div className="directory-list">{catalog.map(r => <section key={r.id} className="card">
      <small>{r.person} / {r.group}</small><h2>{r.name}</h2>
      <p className="tags">{r.access.map(tag => <em key={tag}>{tag}</em>)}</p>
      <p>{r.purpose}</p><p>{r.limit}</p>
      <a href={r.url} rel="noreferrer">{r.name} ↗</a>
      {r.alternativeUrl && <p><a href={r.alternativeUrl}>TOBB Gazete Portalı (alternatif giriş) ↗</a></p>}
    </section>)}</div>
  </GuideLayout>;
}
