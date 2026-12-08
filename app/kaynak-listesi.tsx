import catalog from "./catalog.json";
import { atlas, companyCollection, directory, guideHref } from "./rehber-adresleri";
import { GuideLayout, PageIntro } from "./rehber-yerlesimi";
import { CompanyCollection } from "./sirket-tahsilat";

export function SourceDirectory({ base = "" }: { base?: string }) {
  return <GuideLayout base={base} page={directory}>
    <PageIntro section="Kaynak ve araştırma" title="Kaynak listesi"
      actions={<><a href={"#" + companyCollection}>Şirket ve tahsilat rehberi ↓</a><a href="#kurum-listesi">Kurum listesi ↓</a><a href={guideHref(base, atlas)}>Kaynak atlasında ara →</a></>}>
      Borçlu şirketin fatura ve ticari alacak araştırması, örnek talepler, kurumlar ve erişim şartları.
    </PageIntro>
    <CompanyCollection base={base} />
    <h2 id="kurum-listesi">Kurum ve kaynak listesi</h2>
    <div className="directory-list">{catalog.map(r => <section key={r.id} className="card">
      <small>{r.person} / {r.group}</small><h2>{r.name}</h2>
      <p className="tags">{r.access.map(tag => <em key={tag}>{tag}</em>)}</p>
      <p>{r.purpose}</p><p>{r.limit}</p>
      <a href={r.url} rel="noreferrer">{r.name} ↗</a>
      {r.alternativeUrl && <p><a href={r.alternativeUrl}>TOBB Gazete Portalı (alternatif giriş) ↗</a></p>}
    </section>)}</div>
  </GuideLayout>;
}
