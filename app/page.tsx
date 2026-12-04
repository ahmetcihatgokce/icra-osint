"use client";
import { useEffect, useState } from "react";
import catalog from "./catalog.json";
import Guide from "./guide";
import { toolSections } from "./arac-dizini";

const norm = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
export default function Home() {
  const [tab, setTab] = useState("Takip rehberi"),
    [q, setQ] = useState(""),
    [who, setWho] = useState("Tümü"),
    [access, setAccess] = useState("Tüm erişimler"),
    [dark, setDark] = useState(false),
    [selected, setSelected] = useState(1);
  useEffect(() => {
    setDark(localStorage.getItem("icra-theme") === "dark");
    if (
      process.env.NEXT_PUBLIC_PORTABLE !== "1" &&
      "serviceWorker" in navigator
    )
      navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  const words = norm(q.trim()).split(/\s+/);
  const rows = catalog.filter(
    (r) =>
      (who === "Tümü" || r.person === who || (r.person === "Genel kaynaklar" && who !== "Genel kaynaklar")) &&
      (access === "Tüm erişimler" || r.access.includes(access)) &&
      words.every((w) =>
        norm(
          [r.name, r.group, r.purpose, r.limit, ...r.access, r.person].join(
            " ",
          ),
        ).includes(w),
      ),
  );
  const activeQuery = q.trim().length > 0;
  const tools = activeQuery && (who === "Tümü" || who === "Tüzel kişi")
    ? [...toolSections, ...localToolIndex].filter((tool) =>
        (access === "Tüm erişimler" || tool.access.includes(access)) &&
        words.every((word) => norm([tool.name, tool.keywords, ...tool.access, "Tüzel kişi"].join(" ")).includes(word)))
    : [];
  function openTool(id: string) {
    setTab("Araştırma araçları");
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) target.open = true;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "start" });
    });
  }
  const current = rows.find((r) => r.id === selected) || rows[0];
  return (
    <main data-theme={dark ? "dark" : "light"}>
      <header>
        <div className="brand">
          <b>İ</b> İcra<span>OSINT</span>
        </div>
        <nav>
          {["Takip rehberi", "Kaynak atlası", "Araştırma araçları"].map((x) => (
            <button
              aria-current={tab === x ? "page" : undefined}
              key={x}
              onClick={() => setTab(x)}
            >
              {x}
            </button>
          ))}
        </nav>
        <button
          className="theme"
          aria-label="Temayı değiştir"
          onClick={() => {
            setDark(!dark);
            localStorage.setItem("icra-theme", dark ? "light" : "dark");
          }}
        >
          {dark ? "☀" : "◐"}
        </button>
      </header>
      <div className="wrap">
        <div hidden={tab !== "Kaynak atlası"}>
          <div className="hero">
            <div>
              <small>TÜRKİYE / ARAŞTIRMA DİZİNİ</small>
              <h1>
                Kaynak atlası<span>.</span>
              </h1>
              <p>
                İcra ve alacak araştırmalarında doğru sicile, ilana ve belgeye
                ulaşın.
              </p>
            </div>
            <div className="seal" aria-hidden="true">
              §
            </div>
          </div>
          <div className="bar">
            <label className="search">
              ⌕{" "}
              <input
                aria-label="Kaynak ara"
                placeholder="Kaynak, kurum veya konu ara…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
            <select
              aria-label="Erişim filtresi"
              value={access}
              onChange={(e) => setAccess(e.target.value)}
            >
              {[
                "Tüm erişimler",
                "Ücretsiz",
                "Ücretli",
                "Üyelik",
                "Özel yetki",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <div className="filters">
            {["Tümü", "Tüzel kişi", "Gerçek kişi", "Genel kaynaklar"].map((x) => (
              <button
                key={x}
                aria-pressed={who === x}
                onClick={() => setWho(x)}
              >
                {x}
              </button>
            ))}
            <span role="status">{rows.length} atlas kaynağı{activeQuery && ` · ${tools.length} araştırma aracı`}</span>
          </div>
          {tools.length > 0 && (
            <section className="tool-matches" aria-label="Eşleşen araştırma araçları">
              <h2>Araştırma araçlarında</h2>
              <ul>{tools.map((tool) => <li key={tool.id}><button onClick={() => openTool(tool.id)}>{tool.name} →</button></li>)}</ul>
            </section>
          )}
          {(rows.length > 0 || tools.length === 0) && <div className="columns">
            <section className="tree">
              <small>KAYNAK AĞACI</small>
              {["Tüzel kişi", "Gerçek kişi", "Genel kaynaklar"].map((person) => {
                const list = rows.filter((r) => r.person === person);
                return (
                  list.length > 0 && (
                    <details key={person} open>
                      <summary>{person}</summary>
                      {Array.from(new Set(list.map((r) => r.group))).map(
                        (g, i) => (
                          <details
                            className="branch"
                            key={g + q + who + access}
                            open={i === 0 || !!q || access !== "Tüm erişimler"}
                          >
                            <summary>{g}</summary>
                            {list
                              .filter((r) => r.group === g)
                              .map((r) => (
                                <button
                                  className={current?.id === r.id ? "sel" : ""}
                                  key={r.id}
                                  onClick={() => setSelected(r.id)}
                                >
                                  {r.name}
                                </button>
                              ))}
                          </details>
                        ),
                      )}
                    </details>
                  )
                );
              })}
            </section>
            <article className="card" aria-live="polite">
              {current ? (
                <>
                  <small>
                    {current.person.toLocaleUpperCase("tr")}　/　
                    {current.group.toLocaleUpperCase("tr")}
                  </small>
                  <h2>{current.name}</h2>
                  <div className="tags">
                    {current.access.map((a) => (
                      <em key={a}>{a}</em>
                    ))}
                  </div>
                  <h3>Araştırma amacı</h3>
                  <p>{current.purpose}</p>
                  <h3>Erişim ve kullanım sınırı</h3>
                  <p>{current.limit}</p>
                  <a
                    className="primary"
                    href={current.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Kaynağı aç ↗
                  </a>
                  <footer>{new URL(current.url).hostname}{current.alternativeUrl && <p><a href={current.alternativeUrl} target="_blank" rel="noreferrer">TOBB Gazete Portalı (alternatif giriş) ↗</a></p>}</footer>
                </>
              ) : (
                <>
                  <h2>Kaynak bulunamadı</h2>
                  <button
                    onClick={() => {
                      setQ("");
                      setWho("Tümü");
                      setAccess("Tüm erişimler");
                    }}
                  >
                    Filtreleri temizle
                  </button>
                </>
              )}
            </article>
          </div>}
        </div>
        <div hidden={tab !== "Takip rehberi"}>
          <Guide />
        </div>
        <div hidden={tab !== "Araştırma araçları"}><ResearchLab /></div>
      </div>
      <aside>
        {process.env.NEXT_PUBLIC_PORTABLE !== "1" && (
          <a href="/kaynaklar">Tüm kaynaklar</a>
        )}
        İcraOSINT　·　acgokce　 /　{" "}
        <a href="https://github.com/ahmetcihatgokce/icra-osint">
          Kaynak kodu ↗
        </a>
      </aside>
    </main>
  );
}

const researchQueries = [
  ["Müşteri ve referanslar", '("referanslarımız" OR "müşterilerimiz" OR "case study")', "İlişkinin tarihini ve karşı tarafın duyurusunu kontrol edin."],
  ["Proje ve sözleşmeler", '("sözleşme" OR "sipariş" OR "proje")', "Tarafları, proje dönemini ve açıklamanın aslını doğrulayın."],
  ["Kamu ihaleleri", 'site:gov.tr filetype:pdf ("ihale" OR "yüklenici")', "İhale numarasını mevcut Kaynak atlasındaki EKAP ile eşleştirin."],
  ["KAP iş ilişkileri", 'site:kap.org.tr ("iş ilişkisi" OR "sözleşme")', "Sonraki bildirimleri ve iptal/değişiklikleri de inceleyin."],
  ["Bayi ve distribütörler", '("bayi" OR "distribütör" OR "yetkili servis")', "Marka sahibinin güncel kurumsal listesiyle karşılaştırın."],
  ["Fuar ve etkinlik", '("fuar" OR "katılımcı" OR "sponsor")', "Katılım listesi yalnızca etkinlik ilişkisini gösterir."],
  ["Faaliyet raporları", 'filetype:pdf ("faaliyet raporu" OR "annual report")', "Rapor dönemini ve ilgili dipnotları okuyun."],
  ["Uluslararası ticari duyurular", '("supplier" OR "distributor" OR "contract award")', "Ülke, resmi unvan ve kayıt numarasını doğrulayın."],
  ["İştirak ve değişiklikler", '("unvan değişikliği" OR "birleşme" OR "iştirak")', "Ticaret sicili ilanlarıyla tarih ve kimlik eşleştirmesi yapın."],
  ["LinkedIn kurumsal sayfaları", 'site:linkedin.com/company', "Şirketin resmi sitesinden kurumsal sayfayı teyit edin; kişisel profilleri hedeflemeyin."],
  ["Kurumsal duyurular", '("basın bülteni" OR "press release" OR "iş birliği")', "Duyuruyu her iki şirketin resmi yayınlarıyla karşılaştırın."],
  ["Şube ve faaliyet kayıtları", '("şubelerimiz" OR "mağazalarımız" OR "iletişim")', "Yalnızca şirketin ilan ettiği ticari faaliyet yerlerini resmi sicille karşılaştırın."],
  ["Resmi belgeler", 'site:gov.tr ("ticaret" OR "sözleşme")', "Yalnızca kamuya yayımlanmış kurumsal belgeleri inceleyin."],
  ["Kurumsal e-ticaret", '("mağaza" OR "satıcı" OR "e-ticaret")', "Kurumsal satıcı kaydını ETBİS ile karşılaştırın; ödeme alacağı varsaymayın."]
] as const;

const researchPrompts = [
  ["Kurumsal araştırma", "Kamuya açık ve hukuka uygun kurumsal kaynaklardan [TÜZEL KİŞİ UNVANI] şirketini araştır. Resmi sicil kimliği, eski unvanları, iştirakleri, projeleri ve ticari duyuruları incele. Her bulgu için tam URL, yayın tarihi, belge adı, kısa dayanak ve güncellik durumu ver. Aynı adlı şirketleri ayır; erişemediğin kaynakları belirt."],
  ["Ticari ilişki analizi", "[TÜZEL KİŞİ UNVANI] hakkında kamuya yayımlanmış müşteri, tedarikçi, bayi, distribütör ve proje ilişkilerini incele. Her satırda iki tüzel kişinin unvanı, ilişkinin türü, tarih, kaynak URL ve doğrulama durumu olsun. İlişki ile mevcut ödeme yükümlülüğünü ayır; ödeme yönünü ancak belgede açıkça belirtilmişse yaz."],
  ["İİK 89/1 ön değerlendirme", "[TÜZEL KİŞİ UNVANI] hakkındaki kamuya açık kurumsal belgeleri incele. Açıklanan sözleşme, proje veya ihale ilişkilerinin hangi bilgilerinin doğrulandığını ve hangi bilgilerin eksik olduğunu tabloya yaz. Sözleşmenin sürmesi, ödeme yönü, mevcut alacak ve muacceliyet konusunda varsayım yapma. Hangi hususların dosyayı inceleyen hukukçu tarafından resmi yollarla teyit edilmesi gerektiğini belirt. İhbarname gönderilecek kişi listesi veya otomatik işlem kararı üretme."],
  ["Yabancı şirket sicili", "[TÜZEL KİŞİ UNVANI] ve [ÜLKE] için resmi şirket sicilini, kayıt numarasını, statüyü ve varsa GLEIF LEI kaydını karşılaştır. Resmi sicil ile ticari veri derleyicisini ayrı göster. Tescil edilmiş iştirak ve ana şirket bağlantılarını tarihleriyle yaz; kayıt yoksa bunu yokluk kanıtı sayma."],
  ["Belge doğrulama", "Yalnızca kamuya açık kurumsal belge bağlantılarını incele. Her belge için yayınlayan kurum, başlık, tarih, sayfa numarası, URL, çelişen bilgi ve doğrulama düzeyi belirt. Belge ile yorum arasındaki farkı açıkça göster. Erişemediğin belgeleri okumuş gibi davranma."],
  ["Kurumsal kimlik eşleştirme", "[A ŞİRKETİ] ve [B ŞİRKETİ] için resmi sicil, kurumsal duyuru ve faaliyet raporlarındaki tüzel kişi bağlantılarını karşılaştır. Birleşme, iştirak, unvan ve marka değişikliklerini tarih sırasına koy. Benzer unvan veya marka tek başına aynı tüzel kişilik ya da borç sorumluluğu kanıtı değildir."]
] as const;

const researchTools = [
  {name:"ripgrep",url:"https://github.com/BurntSushi/ripgrep",install:"winget install BurntSushi.ripgrep.MSVC",run:'rg -i -n -F "ÖRNEK A.Ş." -g "*.txt" -g "*.csv" .',desc:"Yerel metin ve CSV dosyalarında sabit ifade arar. PDF için önce metne dönüştürme gerekir."},
  {name:"OpenRefine",url:"https://github.com/OpenRefine/OpenRefine",install:"https://openrefine.org/download",run:"Create Project → dosyayı seç → Text facet / Cluster",desc:"Kurumsal unvan listelerini yerelde temizler. Benzerlik önerilerini elle doğrulayın; harici uzlaştırma servislerine dosya göndermeyin."},
  {name:"Gephi",url:"https://github.com/gephi/gephi",install:"https://gephi.org/",run:"File → Import Spreadsheet → Nodes / Edges",desc:"Doğrulanmış kurumsal ilişkilerin yerel grafiğini oluşturur; çizgi, borç veya hukuki sorumluluk ispatı değildir."},
  {name:"PowerShell (Windows yerleşik)",url:"https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/get-filehash",install:"Windows PowerShell'i ilgili yerel klasörde açın.",run:'Get-FileHash -LiteralPath ".\\belge.pdf" -Algorithm SHA256',desc:"Dosya bütünlüğü için özet üretir. Özet, içeriğin doğruluğunu veya yayın zamanını tek başına ispatlamaz."},
  {name:"PowerShell metin araması",url:"https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/select-string",install:"Ek kurulum gerekmez.",run:'Get-ChildItem -Recurse -File -Include *.txt,*.csv | Select-String -SimpleMatch "ÖRNEK A.Ş."',desc:"Hukuka uygun elde edilmiş yerel metinleri arar."}
] as const;

const localToolIndex = researchTools.map((tool, index) => ({
  id: `yerel-arac-${index}`, name: tool.name,
  keywords: "yerel araç " + tool.desc + " " + tool.run, access: ["Ücretsiz"],
}));

function ResearchLab() {
  const [company,setCompany] = useState("");
  const [engine,setEngine] = useState("Google");
  const [status,setStatus] = useState("");
  const term = company.replace(/["\r\n]/g," ").trim();
  const queryFor = (suffix:string) => '"' + (term || "ÖRNEK A.Ş.") + '" ' + suffix;
  async function copy(value:string) {
    try { await navigator.clipboard.writeText(value); setStatus("Panoya kopyalandı."); }
    catch { setStatus("Pano erişimi yok; metni seçerek elle kopyalayabilirsiniz."); }
  }
  const link = (name:string,url:string) => <a href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>;
  const common = " Sadece kamuya açık kurumsal kayıtları kullan. Özel kişisel veri, dosya numarası, erişim bilgisi veya meslek sırrı isteme; kaynak uydurma. Bulguları araştırma ipucu olarak değerlendir.";
  return <article className="journey guide">
    <div className="hero"><div><small>UYGULAMALI OSINT / TÜZEL KİŞİLER</small><h1>Araştırma araçları<span>.</span></h1><p>Mevcut kaynak atlasını nasıl kullanacağınızı gösteren yöntemler, hazır komutlar ve promptlar.</p></div></div>
    <p role="status" aria-live="polite">{status}</p>
    <section><h2>İcra araştırmasının sırası</h2><p>Mevcut Takip rehberi ve Kaynak atlası ile birlikte kullanın. Bu sıra eğitim amaçlı bir kontrol listesidir; her dosyada bütün işlemler gerekli olmayabilir.</p><ol>
      <li><strong>Dosyanın hukuki durumunu kontrol et.</strong> Takip türü, tebliğ, kesinleşme veya icra edilebilirlik, haciz talebinin şartları ve varsa durdurma kararları.</li>
      <li><strong>Yetkili UYAP sorgularını gerçekleştir.</strong> Dosya aşaması ve yetki kapsamında mal, hak ve alacakların resmi araştırılması. UYAP otomasyonu yapılmaz.</li>
      <li><strong>Kurumsal kimliği doğrula.</strong> Ticari unvan, sicil, şirket statüsü ve resmi kurumsal kayıtlar.</li>
      <li><strong>Açık kaynak araştırması yap.</strong> KAP, EKAP, resmi kurumsal duyurular ve yayımlanmış sözleşmeler.</li>
      <li><strong>Ticari bağlantıları sınıflandır.</strong> Müşteri, tedarikçi, bayi, distribütör, iştirak ve iş ortaklığı; bağlantı ile mevcut alacak birbirinden ayrılır.</li>
      <li><strong>Bulguları doğrula ve belgele.</strong> Kaynak URL, tarih, sicil eşleşmesi, belge ve delil niteliği; gerekiyorsa yetkili resmi adres doğrulaması.</li>
      <li><strong>Hukuki işlem seçeneklerini değerlendir.</strong> Maaş haczi, alacak haczi, İİK m.89 ve diğer uygun yollar dosya ve yetki kapsamında hukukçu tarafından değerlendirilir.</li>
    </ol></section>
    <section><h2 id="sorgu" tabIndex={-1}>Google Dork üreticisi</h2><p>Şirketin kamuya açık ticari unvanını girin. Gerçek kişi adı, kimlik numarası, dosya bilgisi veya sır içeren veri girmeyin. Bu araç yalnızca tarayıcı belleğinde çalışır; arama bağlantısına tıklarsanız sorgu seçtiğiniz arama motoruna iletilir.</p>
      <div className="bar"><label className="search">⌕ <input aria-label="Tüzel kişi unvanı" placeholder="Örnek: ÖRNEK A.Ş." maxLength={160} value={company} onChange={e=>setCompany(e.target.value)}/></label><select aria-label="Arama motoru" value={engine} onChange={e=>setEngine(e.target.value)}><option>Google</option><option>Bing</option></select></div>
      <p><code>"ifade"</code> tam ifade, <code>site:</code> site sınırı, <code>filetype:</code> dosya türü, <code>-kelime</code> dışlama; Google'da <code>after:</code> ve <code>before:</code> tarih filtresi için kullanılır. Operatör desteği değişebilir. {link("Google arama yardımı","https://support.google.com/websearch/answer/2466433")} · {link("Bing gelişmiş arama seçenekleri","https://support.microsoft.com/en-us/bing/advanced-search-options")} · {link("Bing gelişmiş arama anahtar kelimeleri","https://support.microsoft.com/en-us/bing/advanced-search-keywords")}</p>
      {researchQueries.map(([title,suffix,note])=>{const query=queryFor(suffix);return <details key={title}><summary><strong>{title}</strong></summary><p>{note}</p><p><code style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{query}</code></p><div className="bar" style={{flexWrap:"wrap"}}><button onClick={()=>copy(query)}>Komutu kopyala</button><a className="primary" href={(engine==="Google"?"https://www.google.com/search?q=":"https://www.bing.com/search?q=")+encodeURIComponent(query)} target="_blank" rel="noopener noreferrer">{engine} ile ara ↗</a></div></details>})}
    </section>
    <section><h2 id="prompt" tabIndex={-1}>OSINT prompt kütüphanesi</h2><p>Web erişimli ChatGPT, Gemini ve Claude gibi araçlara kopyalanabilen örnekler. Gerçek dosya belgelerini veya mesleki sırları üçüncü taraf yapay zekâya yüklemeyin; yalnızca açık kurumsal kaynaklarla çalışın.</p>
      {researchPrompts.map(([title,prompt])=><details key={title}><summary><strong>{title}</strong></summary><p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{prompt+common}</p><button onClick={()=>copy(prompt+common)}>Promptu kopyala</button></details>)}
    </section>
    <section><h2 id="ticari-iliski" tabIndex={-1}>Ticari ilişki araştırması</h2><ol><li>Şirketin resmi sicil kimliğini, ülkesini ve unvanını doğrulayın.</li><li>Mevcut Kaynak atlasındaki KAP, EKAP, TTSG ve ETBİS kayıtlarını kurumsal referans, fuar, bayi, faaliyet raporu ve proje duyurularıyla karşılaştırın.</li><li>Her bulgu için taraflar, ilişki türü, yayın tarihi, URL, belge sayfası ve bağımsız doğrulama bilgisi kaydedin.</li><li>İlişkinin devam ettiğini, ödeme yönünü veya bakiye bulunduğunu belgesiz kabul etmeyin. Eski ilişki ve aynı sektör kanıt değildir.</li></ol>
      <h3>İİK 89/1 araştırma kontrolü</h3><p>Takibin haciz şartları, doğru muhatap ve hukuki dayanak dosyada yetkili hukukçu tarafından değerlendirilir. Açık kaynak sözleşme veya ihale ilanı, üçüncü kişide mevcut bir alacağın varlığını kendiliğinden ispatlamaz. Kişisel veriler için amaçla sınırlılık, gereklilik ve meslek sırrı gözetilir. Gerçek kişi, maaş, SGK, banka, araç ve tapu araştırmaları yalnızca yetkili resmi kanallardan yapılmalıdır. Bu bölüm otomatik ihbarname göndermez.</p><p>{link("KVKK 2021/909","https://www.kvkk.gov.tr/Icerik/7141/2021-909")} · {link("KVKK 2021/511-512-513","https://www.kvkk.gov.tr/Icerik/7022/2021-511-512-513")} · İİK m.78 ve 89 için mevcut Takip rehberine bakın.</p>
    </section>
    <section><h2 id="linkedin" tabIndex={-1}>LinkedIn — kurumsal kaynak incelemesi</h2><p>{link("LinkedIn","https://www.linkedin.com/")} üzerinde şirket sayfasını ve kuruluşun kendi yayımladığı proje, ürün, iş ortaklığı, fuar ve basın duyurularını inceleyin. Kurumsal internet sitesi bağlantısı ile doğru şirketi teyit edin; gönderinin tarihini ve karşı tarafın kurumsal açıklamasını karşılaştırın. Bazı içerikler üyelik gerektirebilir. Kişisel profiller, çalışan listeleri ve kişisel iletişim bilgileri bu yöntemin kapsamı dışındadır. {link("LinkedIn sayfaları yardım merkezi","https://www.linkedin.com/help/linkedin/answer/a550270")}</p><p>Yukarıdaki komut üreticisinde LinkedIn kurumsal sayfaları sorgusu bulunur. Arama sonucu veya bir paylaşım tek başına güncel alacak ispatı değildir.</p></section>
    <section><h2 id="harita" tabIndex={-1}>Kurumsal faaliyet yeri ve harita doğrulaması</h2><p>Fiili haciz öncesinde, yetkili makamın işlem dayanağı ve dosyada usulüne uygun belirlenmiş ticari faaliyet yeri bilgileri kontrol edilir. Harita servisleri yalnızca kamuya ilan edilmiş işyeri adreslerinin genel doğrulanmasına yardımcı olur; ikamet adresi, özel konum, kişilerin hareketleri veya fiziksel erişim ayrıntılarının araştırılması için kullanılmaz.</p>
      <ul><li>{link("Google Haritalar","https://www.google.com/maps")} — kamuya açık işletme kaydı; bilgiler işletme veya kullanıcılarca güncellenebilir.</li><li>{link("Bing Maps","https://www.bing.com/maps")} — alternatif harita kaynağı; bölgesel kapsama ve hizmet durumu değişebilir.</li><li>{link("Yandex Maps","https://yandex.com/maps/")} — alternatif işletme ve harita kayıtları.</li><li>{link("OpenStreetMap","https://www.openstreetmap.org/")} — topluluk katkılı harita; resmi adres kaydı değildir.</li><li>{link("Apple Maps","https://maps.apple.com/")} — alternatif işletme kayıtları; bölgesel kapsam değişebilir.</li></ul>
      <h3 id="keos" tabIndex={-1}>Belediye KEOS / CBS / Kent Rehberi</h3><p>İlgili il veya ilçe belediyesinin resmi web sitesinden Kent Rehberi, KEOS (Kent Otomasyon Sistemi), CBS veya e-İmar bağlantılarını bulun. Yalnızca kamuya açık ve hukuka uygun erişim sağlayan hizmetleri kullanın. Örnek: {link("Sakarya Büyükşehir Belediyesi Kent Rehberi","https://rehber.sakarya.bel.tr/")}. Her belediyenin hizmet adı, kapsamı ve erişim şartı farklıdır.</p><p>Belediye portalını bulmak için Google veya Bing arama kutusunda <code>site:bel.tr "kent rehberi" [BELEDİYE ADI]</code> veya <code>site:bel.tr ("KEOS" OR "CBS" OR "e-imar") [BELEDİYE ADI]</code> yazabilirsiniz. Bu aramalar belediyenin kurumsal hizmetini bulmak içindir.</p>
      <h3>Doğrulama sınırları</h3><p>Harita kaydı, eski görüntü veya imar bilgisi güncel faaliyeti, mülkiyeti, zilyetliği ya da haczin hukuka uygunluğunu ispatlamaz. Çelişen kayıtları resmi sicil ve dosya üzerinden teyit edin. Konutta haciz, üçüncü kişinin hakları ve İİK m.79/a koşulları ayrıca değerlendirilir. İşlemin kapsamı ve icrası yetkili makamın sorumluluğundadır.</p>
    </section>
    <section><h2>Uluslararası şirket araştırması</h2><p>Yabancı şirketi ticari marka değil resmi unvan, ülke ve sicil numarası üzerinden doğrulayın. Bir ülkenin kayıt kapsamı diğerinden farklıdır.</p><ul><li id="gleif" tabIndex={-1}>{link("GLEIF LEI Search","https://www.gleif.org/en/lei-data/lei-search")} — ücretsiz, üyelik gerektirmez; LEI kayıtları ve bildirilmiş ana şirket ilişkileri, tüm şirketleri kapsamaz.</li><li id="companies-house" tabIndex={-1}>{link("Companies House (Birleşik Krallık)","https://find-and-update.company-information.service.gov.uk/")} — temel kamuya açık şirket kayıtları; özel hizmetler farklı koşullara tabi olabilir.</li><li id="bris" tabIndex={-1}>{link("EU e-Justice / BRIS","https://e-justice.europa.eu/")} — AB şirket sicilleri araması; portalda Business registers bölümünü seçin, belge erişimi ülkeye göre değişir.</li><li id="opencorporates" tabIndex={-1}>{link("OpenCorporates","https://opencorporates.com/")} — sicil verisi derleyicisi; erişim ve API koşulları değişebilir, bulguyu asıl sicille karşılaştırın.</li></ul>
    </section>
    <section><h2 id="alan-adi" tabIndex={-1}>WHOIS ve RDAP — Alan adı kayıtları</h2><p>Şirketin resmi olarak duyurduğu kurumsal alan adının kayıt durumunu, kayıt kuruluşunu (registrar), kayıt ve güncelleme tarihlerini, varsa sona erme tarihini ve ad sunucularını kontrol edin. Genel uzantılarda RDAP, 28 Ocak 2025 itibarıyla ICANN'in esas kayıt sorgulama standardıdır.</p><ul><li>{link("ICANN Lookup – RDAP","https://lookup.icann.org/en")} — ücretsiz; örneğin example.com alan adını uzantısıyla girin ve Domain Information / Registrar alanlarını inceleyin.</li><li>{link("TRABİS – .tr WHOIS","https://www.trabis.gov.tr/whois")} — ücretsiz; .tr uzantılı kurumsal alan adını yazıp sorgulayın.</li><li>{link("ICANN RDAP açık kaynak istemcisi","https://github.com/icann/icann-rdap")} — kurulum için proje belgelerine bakın; örnek terminal komutu: <code>rdap example.com</code>. {link("Komut belgeleri","https://icann.github.io/icann-rdap/rdap-cli-tools/cli-client/bootstrapping/")}.</li></ul><h3>Sonuç nasıl yorumlanır?</h3><p>Alan adı kayıt tarihi şirketin kuruluş tarihi değildir. Kayıt kuruluşu, DNS veya barındırma sağlayıcısı şirketin müşterisi ya da borçlusu olduğu anlamına gelmez. Ortak DNS sağlayıcısı da organik bağ kanıtı değildir. Gizlenmiş kişisel kayıt sahipliği bilgilerini açığa çıkarmaya çalışmayın; yalnızca kurumsal kayıt ve teknik alan adı bilgilerini değerlendirin. Sorgular harici hizmetlerde yapılır ve o hizmetlerin koşullarına tabidir.</p><p>{link("ICANN RDAP açıklaması","https://www.icann.org/en/contracted-parties/registry-operators/registration-data-access-protocol/information-for-rdap-users-31-08-2018-en")}</p></section>
    <section><h2 id="builtwith" tabIndex={-1}>BuiltWith — Kurumsal web teknolojileri</h2><p>{link("BuiltWith","https://builtwith.com/")} ile kamuya açık kurumsal internet sitelerinin içerik yönetim sistemi, e-ticaret altyapısı, barındırma ve analiz teknolojileri hakkında bilgi edinebilirsiniz.</p><ol><li>BuiltWith sitesini açın.</li><li>Örnek olarak example.com gibi bir kurumsal alan adı girin.</li><li>Technology Profile sonucundaki teknoloji kategorilerini ve tespit tarihlerini inceleyin.</li></ol><p>Tekil alan adı teknoloji profili sorgulaması ücretsizdir; toplu raporlar, dışa aktarma ve bazı gelişmiş hizmetler ücretlidir. {link("BuiltWith resmi SSS","https://builtwith.com/faq")}. Sonuçlar kamuya açık teknik işaretlere dayalı tahminlerdir; güncelliği değişebilir. Ortak altyapı veya ödeme yazılımı kullanılması mülkiyet, ticari borç, alacak veya organik bağ ispatı değildir. Güvenlik açığı araştırması, özel alanlara erişim veya kişisel veri toplama amacıyla kullanılmamalıdır.</p></section>
    <section><h2>Açık kaynak OSINT araçları ve yerel komutlar</h2><p>Ücretsiz açık kaynak araçları ve Windows'un yerleşik komutları; yalnızca hukuka uygun edinilen kurumsal belgelerle yerelde çalışın. Kurulumları resmi proje sayfalarından kontrol edin.</p>{researchTools.map((t, i)=><details id={localToolIndex[i].id} tabIndex={-1} key={t.name}><summary><strong>{t.name}</strong></summary><p>{t.desc}</p><p>{link("Proje / resmi dokümantasyon",t.url)}</p><h3>Kurulum / açılış</h3><p><code style={{overflowWrap:"anywhere"}}>{t.install}</code></p><h3>Kullanım</h3><p><code style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{t.run}</code></p><button onClick={()=>copy(t.run)}>Kullanımı kopyala</button></details>)}
    <h3 id="belge-dogrulama" tabIndex={-1}>Belge doğrulama</h3><p>{link("Wayback Machine","https://web.archive.org/")} ile kamuya açık kurumsal sayfanın geçmişini karşılaştırın. Arşiv tarihi, içeriğin güncel veya doğru olduğunu garanti etmez. Resmi tespit için mevcut Kaynak atlasındaki e-Tespit bağlantısını kullanın. URL, erişim tarihi, belge adı, sayfa ve SHA-256 kaydı tutun.</p></section>
  </article>;
}
