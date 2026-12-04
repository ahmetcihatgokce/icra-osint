import { opening, timing } from "./rehber-adresleri";
import { GuideLayout, PageIntro } from "./rehber-yerlesimi";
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

function ref(label: string, url: string) {
  return <a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>;
}

const routes = [
  ["Genel haciz yoluyla ilamsız takip", "Para veya teminat alacağının kaynağını ve muacceliyetini belirleyin. Sözleşme, fatura ve teslim belgesinin hangi olguyu gösterdiğini inceleyin.", "Örnek 7 ödeme emri. Süresinde itiraz, itiraz edilen kısım yönünden takibi durdurur.", "58, 60, 62, 66"],
  ["İlamlı para takibi", "Hüküm fıkrasında kimin kime ne ödeyeceğini okuyun. İlam niteliğindeki bir belgenin dayanağını ve icra edilebilirlik koşullarını ayrıca kontrol edin.", "Para alacağına ilişkin icra emri. Kararın niteliğine göre kesinleşme ve icranın geri bırakılması ayrı incelenir.", "32, 33, 36, 38"],
  ["Kambiyo senedine özgü haciz", "Çek, bono veya poliçenin kambiyo vasfını, hamilin yetkisini, vadeyi ve gerektiğinde ibraz veya protesto şartını kontrol edin.", "Senedin aslına ilişkin sunum yükümlülüğünü inceleyin. Ödeme ile borca veya imzaya itirazın süresi ve yeri farklıdır.", "167–170/a"],
  ["Kira borcu ve tahliye", "İstenen sonuca göre yalnız kira alacağını, temerrüt nedeniyle tahliyeyi ve yazılı tahliye taahhüdüne dayalı yolu ayırın.", "Ödeme emriyle tahliye ihtarı ve tahliye emri farklı işlemlerdir. İhtarın içeriği ve ödeme süresi kira türüne bağlıdır.", "269–276"],
  ["Rehnin paraya çevrilmesi", "Alacağın hangi rehinle güvenceye alındığını, rehin veren ile borçlunun aynı kişi olup olmadığını ve önce rehne başvurma kuralının istisnalarını inceleyin.", "Takip türü ile ödeme veya icra emrini rehin belgesine ve alacağın niteliğine göre belirleyin.", "45, 145–153"],
];

const steps = [
  {
    title: "Takip türünü ve birimi seçin",
    body: "Yetkili hesabınızla UYAP Avukat Portal’a girin. İcra takip açılışında ilamlı takip ve hükmedilen edime uygun yolu seçin. Para ödenmesine ilişkin hükümle taşınmaz teslimine ilişkin hükmün gerektirdiği icra emirleri farklıdır.",
    example: [["Takip türü", "İlamlı takip"], ["Hükümdeki edim", "Para ödenmesi"]],
  },
  {
    title: "Tarafları ve temsil sıfatını eşleştirin",
    body: "Hükümdeki alacaklı ve borçluyu temsil ve vekâlet belgeleriyle karşılaştırın. Aynı unvanlı şirketleri, birden çok borçlunun sorumlu olduğu tutarları ve her bir muhatabın adresini kontrol edin.",
    example: [["Alacaklı", "Hükümde lehine ödeme kararı verilen A"], ["Borçlu", "Ödemeyle yükümlü tutulan B"]],
  },
  {
    title: "İlamı dosyayla eşleştirin",
    body: "Mahkemeyi, esas ve karar numaralarını, karar tarihini ve hükmün ilgili bendini karşılaştırın. Portalın getirdiği evrakı açıp kontrol edin. Gerekli hâllerde kesinleşme şerhini ve kapsamını da inceleyin.",
    example: [["Dayanak", "Para ödenmesine ilişkin ilam"], ["Karşılaştırılacak alanlar", "Mahkeme, esas ve karar numarası, karar tarihi ve hüküm fıkrası"]],
  },
  {
    title: "Tutarları ve faizi ayrı girin",
    body: "Asıl alacağı, hükmedilen yargılama giderini ve vekâlet ücretini ayrı satırlara alın. İşlemiş faizin hangi anapara ve dönem üzerinden hesaplandığını, işleyecek faizin başlangıcını ve önceki tahsilatın mahsubunu kontrol edin.",
    example: [["Hükmedilen asıl alacak", "24.000 TL"], ["Asıl alacağa mahsup edilen ödeme", "6.000 TL"], ["Talepteki asıl alacak", "18.000 TL"]],
  },
  {
    title: "Harç ve giderleri karşılaştırın",
    body: "Başvurma harcı, varsa muafiyet, vekâlet işlemi ve her muhatabın tebligat giderini ayrı inceleyin. Takip türüne göre doğan kalemi seçin. Ön izleme tutarı ile işlem tarihindeki tarife ve ödeme dökümünü karşılaştırın.",
    example: [["Tutarın kaynağı", "İşlem günündeki tarife ve portal dökümü"], ["Ayrı izlenecek kalemler", "Başvurma harcı ve tebligat gideri"]],
  },
  {
    title: "Tevzi referansını kaydedin",
    body: "Özette takip türünü, tarafları, talep sonucunu, faiz ve ekleri son kez okuyun. Tevzi numarasıyla kaydın hangi başvuruya ait olduğunu izleyin. Dosyanın hangi müdürlüğe ve esasa kaydolduğunu açılış sonucundan doğrulayın.",
    example: [["Kaydedilecek bilgi", "Tevzi başvuru referansı"], ["Sonraki doğrulama", "İşlem sonucundaki icra dairesi ve esas numarası"]],
  },
  {
    title: "Evrakı imzalayın ve gönderimi doğrulayın",
    body: "Takip talebinin son sürümünü, ilamı ve gerekiyorsa temsil belgesini doğru evrak türüyle eşleştirin. İmza gereken evrakı yetkili imzayla tamamlayın. Gönderimden sonra dosyadaki nüshanın açıldığını kontrol edin.",
    example: [["Gönderimden önce", "İmzalanan son talepte 18.000 TL asıl alacak"], ["Gönderimden sonra", "Dosyadaki evrak kaydı ve okunabilen ilam eki"]],
  },
  {
    title: "Ödemeyi ve dosyanın açıldığını kontrol edin",
    body: "Portalın gösterdiği ödeme adımını tamamlayın. Makbuzu, müdürlük adını ve esas numarasını eşleştirin. Ödeme kesilir veya ekran kapanırsa yeniden talep göndermeden önce ödeme hareketini ve mevcut başvurunun sonucunu kontrol edin.",
    example: [["Ödeme için", "Makbuz ve işlem tutarı"], ["Dosya için", "İcra dairesi ve esas numarası"], ["Tebliğ için", "İcra emri ve ayrıca tebliğ belgesi"]],
  },
];

export function OpeningGuide({ base = "" }: { base?: string }) {
  return <GuideLayout base={base} page={opening}>
    <PageIntro section="Yeni avukatlar için uygulama rehberi" title="İcra takibi nasıl açılır?"
      actions={<><a href="#uyap">UYAP adımlarına git ↓</a><a href={base + "/rehber/takip-acilisi-kontrol-foyu.pdf"} download>Kontrol föyünü indir (PDF)</a></>}>
      Önce takip yolunu belirleyin. Ardından bir para ilamının hüküm fıkrasından takip talebine, UYAP kaydından ilk tebligata nasıl taşındığını örnek dosya üzerinden izleyin.
    </PageIntro>
    <nav className="section-links" aria-label="Takip açılışı içindekiler">
      <a href="#yollar">Takip yolları</a><a href="#ornek">Örnek dosya</a><a href="#uyap">UYAP adımları</a><a href="#sonra">Açılış sonrası</a><a href="#belgeler">Formlar ve resmî kaynaklar</a>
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
      <p>Avukat Portal’daki menü adları ve alanların sırası sürüme göre değişebilir. Adımları açarak kurgusal dosyada hangi alanları karşılaştıracağınızı inceleyin.</p>
      <ol className="filing-steps">{steps.map((step, i) => <li key={step.title}>
        <details open={i === 0}><summary>{step.title}</summary><p>{step.body}</p>
          <dl className="filing-example" aria-label="Kurgusal dosyadaki örnek alanlar">
            {step.example.map(([field, value]) => <div key={field}><dt>{field}</dt><dd>{value}</dd></div>)}
          </dl>
        </details>
      </li>)}</ol>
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
    <section className="reader-section" id="belgeler"><h2>Formlar ve resmî kaynaklar</h2>
      <ul className="document-links">
        <li><a href={base + "/rehber/takip-acilisi-kontrol-foyu.pdf"} download>Takip açılışı kontrol föyü (PDF)</a><span>İcraOSINT’in iki sayfalık örneği ve yazdırılabilir kontrol listesi.</span></li>
        <li>{ref("Örnek 1 takip talebi (Word)", formDoc)}<span>Aksaray Adliyesinin yayımladığı boş form. Kullanacağınız güncel alanları ve takibe özgü ekleri resmî sistemden kontrol edin. {ref("Adliyenin form dizini", forms)}</span></li>
        <li>{ref("UYAP Bilişim Sistemi eğitim kitabı (PDF, s. 104)", training)}<span>Adalet Bakanlığı Eğitim Dairesinin önceki sürüme ait şekilli takip açılışı anlatımı.</span></li>
      </ul>
    </section>
  </GuideLayout>;
}

export function DeadlinesGuide({ base = "" }: { base?: string }) {
  const groups = Array.from(new Set(deadlines.map(row => row.group)));
  return <GuideLayout base={base} page={timing}>
    <PageIntro section="İcra takibinde başvuru yolları" title="Süre ve başvuru mercii"
      actions={<a href={base + "/" + opening}>Örnek takip açılışını incele →</a>}>
      Önce takip yolunu, ardından işlem ve muhatabı belirleyin. Her satır, süreyi başlatan olayı, başvuru yerini ve kanuni dayanağı birlikte gösterir.
    </PageIntro>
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
  </GuideLayout>;
}
