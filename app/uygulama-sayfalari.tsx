import type { ReactNode } from "react";
import { opening, timing } from "./rehber-adresleri";
import ReaderTheme from "./okuma-temasi";
import { deadlines } from "./sureler";

const iik = "https://mevzuat.adalet.gov.tr/mevzuat/102993";
const hmk = "https://mevzuat.adalet.gov.tr/mevzuat/103103";
const fees = "https://mevzuat.adalet.gov.tr/mevzuat/103011";
const notices = "https://mevzuat.adalet.gov.tr/mevzuat/103234";
const portal = "https://avukat.uyap.gov.tr/";
const portalHelp = "https://kurum.uyap.gov.tr/main/avukat/sss.jsp";
const training = "https://edb.adalet.gov.tr/Resimler/SayfaDokuman/832021114600uyap_bilisim_sistemi_kitabi.pdf#page=104";
const forms = "https://aksaray.adalet.gov.tr/icra-mudurlugu-ornek-form-ve-dilekceler";
const formDoc = "https://rayp.adalet.gov.tr/resimler/11/dosya/ornek118-07-202011-18-am.doc";
const imer = "https://imer.av.tr/icra-hukuku/icra-takibi-nasil-acilir#hizli-rehber";
const yol = "https://www.yolhukukburosu.com/post/uyap-%C3%BCzerinden-ilaml%C4%B1-icra-takibi";

function ref(label: string, url: string) {
  return <a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>;
}

function Reader({ base, page, children }: { base: string; page: string; children: ReactNode }) {
  return <main className="field-guide">
    <a className="skip" href="#icerik">İçeriğe geç</a>
    <header>
      <a className="brand" href={base || "/"} aria-label="İcraOSINT ana sayfası"><b aria-hidden="true">İ</b> İcra<span>OSINT</span></a>
      <nav aria-label="Rehber sayfaları">
        <a href={base || "/"}>Takip rehberi</a>
        <a href={base + "/" + opening} aria-current={page === opening ? "page" : undefined}>Takip açılışı</a>
        <a href={base + "/" + timing} aria-current={page === timing ? "page" : undefined}>Süre ve merci</a>
      </nav>
      <ReaderTheme />
    </header>
    <div className="reading-wrap" id="icerik">{children}</div>
    <footer className="reader-footer"><a href={base || "/"}>← İcraOSINT ana rehberi</a><span>acgokce</span></footer>
  </main>;
}

const routes = [
  ["Genel haciz yoluyla ilamsız takip", "Para veya teminat alacağının kaynağını ve muacceliyetini belirleyin. Sözleşme, fatura ve teslim belgesinin hangi olguyu gösterdiğini inceleyin.", "Örnek 7 ödeme emri. Süresinde itiraz, itiraz edilen kısım yönünden takibi durdurur.", "58, 60, 62, 66"],
  ["İlamlı para takibi", "Hüküm fıkrasında kimin kime ne ödeyeceğini okuyun. İlam niteliğindeki bir belgenin dayanağını ve icra edilebilirlik koşullarını ayrıca kontrol edin.", "Para alacağına ilişkin icra emri. Kararın niteliğine göre kesinleşme ve icranın geri bırakılması ayrı incelenir.", "32, 33, 36, 38"],
  ["Kambiyo senedine özgü haciz", "Çek, bono veya poliçenin kambiyo vasfını, hamilin yetkisini, vadeyi ve gerektiğinde ibraz veya protesto şartını kontrol edin.", "Senedin aslına ilişkin sunum yükümlülüğünü inceleyin. Ödeme ile borca veya imzaya itirazın süresi ve yeri farklıdır.", "167–170/a"],
  ["Kira borcu ve tahliye", "İstenen sonuca göre yalnız kira alacağını, temerrüt nedeniyle tahliyeyi ve yazılı tahliye taahhüdüne dayalı yolu ayırın.", "Ödeme emriyle tahliye ihtarı ve tahliye emri farklı işlemlerdir. İhtarın içeriği ve ödeme süresi kira türüne bağlıdır.", "269–276"],
  ["Rehnin paraya çevrilmesi", "Alacağın hangi rehinle güvenceye alındığını, rehin veren ile borçlunun aynı kişi olup olmadığını ve önce rehne başvurma kuralının istisnalarını inceleyin.", "Takip türü ile ödeme veya icra emrini rehin belgesine ve alacağın niteliğine göre belirleyin.", "45, 145–153"],
];

const steps = [
  ["Takip türünü ve birimi seçin", "Yetkili hesabınızla UYAP Avukat Portal’a girin. İcra takip açılışında ilamlı takip ve hükmedilen edime uygun yolu seçin. Para ödenmesine ilişkin hükümle taşınmaz teslimine ilişkin hükmün gerektirdiği icra emirleri farklıdır."],
  ["Tarafları ve temsil sıfatını eşleştirin", "Hükümdeki alacaklı ve borçluyu temsil ve vekâlet belgeleriyle karşılaştırın. Aynı unvanlı şirketleri, birden çok borçlunun sorumlu olduğu tutarları ve her bir muhatabın adresini kontrol edin."],
  ["İlamı dosyayla eşleştirin", "Mahkemeyi, esas ve karar numaralarını, karar tarihini ve hükmün ilgili bendini karşılaştırın. Portalın getirdiği evrakı açıp kontrol edin. Gerekli hâllerde kesinleşme şerhini ve kapsamını da inceleyin."],
  ["Tutarları ve faizi ayrı girin", "Asıl alacağı, hükmedilen yargılama giderini ve vekâlet ücretini ayrı satırlara alın. İşlemiş faizin hangi anapara ve dönem üzerinden hesaplandığını, işleyecek faizin başlangıcını ve önceki tahsilatın mahsubunu kontrol edin."],
  ["Harç ve giderleri karşılaştırın", "Başvurma harcı, varsa muafiyet, vekâlet işlemi ve her muhatabın tebligat giderini ayrı inceleyin. Takip türüne göre doğan kalemi seçin. Ön izleme tutarı ile işlem tarihindeki tarife ve ödeme dökümünü karşılaştırın."],
  ["Tevzi referansını kaydedin", "Özette takip türünü, tarafları, talep sonucunu, faiz ve ekleri son kez okuyun. Tevzi numarasıyla kaydın hangi başvuruya ait olduğunu izleyin. Dosyanın hangi müdürlüğe ve esasa kaydolduğunu açılış sonucundan doğrulayın."],
  ["Evrakı imzalayın ve gönderimi doğrulayın", "Takip talebinin son sürümünü, ilamı ve gerekiyorsa temsil belgesini doğru evrak türüyle eşleştirin. İmza gereken evrakı yetkili imzayla tamamlayın. Gönderimden sonra dosyadaki nüshanın açıldığını kontrol edin."],
  ["Ödemeyi ve dosyanın açıldığını kontrol edin", "Portalın gösterdiği ödeme adımını tamamlayın. Makbuzu, müdürlük adını ve esas numarasını eşleştirin. Ödeme kesilir veya ekran kapanırsa yeniden talep göndermeden önce ödeme hareketini ve mevcut başvurunun sonucunu kontrol edin."],
];

export function OpeningGuide({ base = "" }: { base?: string }) {
  return <Reader base={base} page={opening}>
    <div className="reader-intro"><p className="eyebrow">Yeni avukatlar için uygulama rehberi</p>
      <h1>İcra takibi nasıl açılır?</h1>
      <p>Önce takip yolunu belirleyin. Ardından bir para ilamının hüküm fıkrasından takip talebine, UYAP kaydından ilk tebligata nasıl taşındığını örnek dosya üzerinden izleyin.</p>
      <a className="primary" href="#uyap">UYAP adımlarına git ↓</a> <a className="text-action" href={base + "/rehber/takip-acilisi-kontrol-foyu.pdf"} download>Kontrol föyünü indir (PDF)</a>
    </div>
    <nav className="section-links" aria-label="Takip açılışı içindekiler">
      <a href="#yollar">Takip yolları</a><a href="#ornek">Örnek dosya</a><a href="#uyap">UYAP adımları</a><a href="#sonra">Açılış sonrası</a><a href="#belgeler">Belgeler ve kaynaklar</a>
    </nav>
    <section className="reader-section" id="yollar"><h2>Başvuru hazırlığı ve takip yolu</h2>
      <p>Önce müvekkilin yetkisini, alacağın kime karşı doğduğunu, vadesini, ödemeleri ve aynı alacak için açılmış dosyaları kontrol edin. İlamlı takipte İİK m.34’ü, ilamsız takipte m.50 ile ilgili genel ve özel yetki kurallarını inceleyin.</p>
      <div className="routes">{routes.map(([name, check, result, article]) => <details key={name}><summary>{name}</summary><p>{check}</p><p>{result}</p><p>{ref("İİK m." + article, iik)}</p></details>)}</div>
    </section>
    <section className="reader-section" id="ornek"><h2>Bir para ilamını takip talebine aktarın</h2>
      <div className="illustrated"><figure><img src={base + "/rehber/hukumden-talebe.png"} width="1000" height="1000" alt="Hükümdeki 24.000 TL asıl alacaktan 6.000 TL ödeme düşülür. Örnekteki kalan asıl alacak 18.000 TL’dir."/><figcaption>Özgün eğitim görseli · Kurgusal para ilamı</figcaption></figure>
        <div><h3>Ödeme varken hangi tutar yazılır?</h3>
        <p>Bu örnekte hüküm 24.000 TL asıl alacağa ilişkindir. Takipten önce ödenen 6.000 TL’nin asıl alacağa mahsup edildiği taraflarca açıkça kabul edilmiştir. Talepteki asıl alacak <strong>18.000 TL</strong> olur.</p>
        <p>Gerçek dosyada ödeme tarihini, açıklamasını ve geçerli mahsup kurallarını inceleyin. Mahsup sırası değişirse bakiye de değişebilir. Faiz ve giderleri ayrıca hesaplayın.</p>
        <h3>Hangi belge hangi kontrolü sağlar?</h3><ul><li>Hüküm fıkrası, edimi ve tarafların sorumluluğunu gösterir.</li><li>Ödeme kaydı ve mahsup dayanağı, hangi tutarın kaldığını gösterir.</li><li>Faiz dökümü, başlangıç, bitiş, oran değişiklikleri ve hesap tabanının karşılaştırılmasını sağlar.</li></ul>
        <p>{ref("İİK m.32 ve 58", iik)} · {ref("TBK m.100–102", "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6098.pdf")}</p></div>
      </div>
      <div className="reader-note"><strong>Kesinleşme kontrolü</strong><p>Para alacağına ilişkin bir hükümde kanun yoluna başvurulması kural olarak icrayı kendiliğinden durdurmaz. Hükmün niteliğini, kesinleşme gerektiren hükümleri, özel kanunları ve varsa icranın geri bırakılması kararının kapsamını inceleyin.</p><p>{ref("HMK m.350 ve 367", hmk)} · {ref("İİK m.36", iik)}</p></div>
    </section>
    <section className="reader-section" id="uyap"><h2>UYAP’ta ilamlı para takibinin açılışı</h2>
      <p>Avukat Portal’daki menü adları ve alanların sırası sürüme göre değişebilir. Aşağıdaki adımlar, her işlemin sonunda hangi bilgiyi dosyanızdan doğrulayacağınızı gösterir.</p>
      <ol className="filing-steps">{steps.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
      <p>{ref("UYAP Avukat Portal", portal)} · {ref("UYAP’ın takip açılışı açıklaması", portalHelp)} · {ref("Harçlar Kanunu ve (1) sayılı tarife", fees)} · {ref("2026 harç tarifesi", "https://mevzuat.adalet.gov.tr/mevzuat/350591")}</p>
    </section>
    <section className="reader-section" id="sonra"><h2>Dosya açıldıktan sonra</h2>
      <div className="illustrated"><figure><img loading="lazy" src={base + "/rehber/dosya-acilis-kontrolu.png"} width="1000" height="1000" alt="Dört ayrı kayıt incelenir. Tevzi başvuruyu, makbuz ödemeyi, müdürlük ve esas numarası dosyayı, tebliğ kaydı ise tebligatın sonucunu gösterir."/><figcaption>Başvurudan tebliğe · Dosyada karşılaştırılacak kayıtlar</figcaption></figure>
        <div><h3>İcra emrini takip talebiyle karşılaştırın</h3><p>Her muhatap için ad veya unvan, hüküm, kalemler, faiz ve ihtarları kontrol edin. Hata varsa düzeltme talebini müdürlüğe iletin ve verilen kararı dosyadan izleyin.</p>
        <h3>Süreyi belgeye bağlayın</h3><p>Fizikî tebligatta tebliğ mazbatasını, elektronik tebligatta UETS delil kaydını okuyun. Her borçlunun tebliğini ayrı izleyin. PTT barkod takibi dağıtım hakkında bilgi verir. Tebliğ tarihi ve usulü için dosyadaki tebliğ belgesini inceleyin.</p>
        <h3>Tahsile geçmeden önce</h3><p>Güncel bakiyeyi, yapılan ödemeleri, işleme engel kararı ve haciz isteme koşullarını kontrol edin. Kısmi ödemede kalan tutarı güncelleyin. Ödemeyi veya dosya bilgisini ilgisiz üçüncü kişilere açıklamayın.</p>
        <p>{ref("PTT kayıtlı gönderi takibi", "https://www.turkiye.gov.tr/ptt-gonderi-takip")} · {ref("Tebligat Kanunu", notices)}</p>
        <a className="text-action" href={base + "/" + timing}>Süre ve başvuru mercii tablosu →</a></div>
      </div>
    </section>
    <section className="reader-section" id="belgeler"><h2>Belgeler ve kaynaklar</h2>
      <ul className="document-links">
        <li><a href={base + "/rehber/takip-acilisi-kontrol-foyu.pdf"} download>Takip açılışı kontrol föyü (PDF)</a><span>İcraOSINT’in iki sayfalık örneği ve yazdırılabilir kontrol listesi.</span></li>
        <li>{ref("Örnek 1 takip talebi (Word)", formDoc)}<span>Aksaray Adliyesinin yayımladığı boş form. Kullanacağınız güncel alanları ve takibe özgü ekleri resmî sistemden kontrol edin. {ref("Adliyenin form dizini", forms)}</span></li>
        <li>{ref("UYAP Bilişim Sistemi eğitim kitabı (PDF, s. 104)", training)}<span>Adalet Bakanlığı Eğitim Dairesinin önceki sürüme ait şekilli takip açılışı anlatımı.</span></li>
        <li>{ref("İmer Hukuk · İcra takibi nasıl açılır?", imer)}<span>Takip yolları ve başvuru hazırlığı hakkında ek okuma.</span></li>
        <li>{ref("Av. Ebrar Akkuş · UYAP üzerinden ilamlı icra takibi", yol)}<span>Yol Hukuk Bürosunun 2025 tarihli yazısında yayımlanan özgün portal ekranlarını adım adım inceleyebilirsiniz.</span></li>
      </ul>
    </section>
  </Reader>;
}

export function DeadlinesGuide({ base = "" }: { base?: string }) {
  const groups = Array.from(new Set(deadlines.map(row => row.group)));
  return <Reader base={base} page={timing}>
    <div className="reader-intro"><p className="eyebrow">İcra takibinde başvuru yolları</p>
      <h1>Süre ve başvuru mercii</h1><p>Önce takip yolunu, ardından işlem ve muhatabı belirleyin. Aşağıdaki her satırda süreyi başlatan olay, başvurunun yapılacağı yer ve kanuni dayanak birlikte gösterilir.</p>
      <a className="text-action" href={base + "/" + opening}>Örnek takip açılışını incele →</a>
    </div>
    <nav className="section-links" aria-label="Süre tablosu bölümleri">{groups.map((group, i) => <a key={group} href={"#grup-" + (i + 1)}>{group}</a>)}</nav>
    {groups.map((group, i) => <section className="reader-section periods" key={group} id={"grup-" + (i + 1)}>
      <h2>{group}</h2>
      <table><caption className="sr-only">{group} işlemlerinde başlangıç, süre, merci ve dayanak</caption><thead><tr><th scope="col">İşlem ve başlangıç</th><th scope="col">Süre</th><th scope="col">Merci ve uygulama notu</th></tr></thead>
        <tbody>{deadlines.filter(row => row.group === group).map(row => <tr key={row.id} id={row.id}>
          <th scope="row"><strong>{row.action}</strong><span><b>Başlangıç</b> {row.trigger}</span></th>
          <td className="period-length"><strong>{row.length}</strong></td>
          <td><strong>{row.authority}</strong><p>{row.note}</p>{ref(row.law, row.url)}</td>
        </tr>)}</tbody>
      </table>
    </section>)}
    <p className="reader-note">Takvime her tebligat için ayrı kayıt açın. Özel süreleri, usulsüz tebliğ iddiasını, kararla durdurulan işlemleri ve son güne rastlayan tatili ilgili dosyaya göre inceleyin. <a href={base + "/" + opening + "#sonra"}>Açılış sonrasındaki belge kontrolleri →</a></p>
  </Reader>;
}
