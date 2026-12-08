import { deadlines } from "./sureler";
import { companyCollection, guideHref, timing } from "./rehber-adresleri";

const iik = "https://mevzuat.adalet.gov.tr/mevzuat/102993";
const vuk = "https://gib.gov.tr/mevzuat/kanun/434/madde/7049";
const baBs = "https://www.resmigazete.gov.tr/eskiler/2024/09/20240925-3.htm";
const gibRequests = [
  ["e-Fatura kayıtlı kullanıcılar", "https://ebelge.gib.gov.tr/efaturakayitlikullanicilar.html", "Sisteme kayıt durumunu gösterir; satış yapıldığını veya son fatura tarihini göstermez."],
  ["e-Arşiv kayıtlı kullanıcılar", "https://ebelge.gib.gov.tr/earsivkayitlikullanicilar.html", "Uygulama kaydını gösterir; şirketin bütün faturalarının listesi değildir."],
  ["e-İrsaliye kayıtlı kullanıcılar", "https://ebelge.gib.gov.tr/eirsaliyekayitlikullanicilar.html", "Kayıt durumu sevkiyat, satış veya tahsil edilmemiş alacak kanıtı değildir."],
  ["e-Arşiv fatura doğrulama", "https://ebelge.gib.gov.tr/earsivsorgula.html", "Bilinen belgeyi sorgular. Ekranda satıcı VKN/TCKN, fatura numarası, ödenecek tutar ve güvenlik kodu istenir."],
  ["GİB e-Belge ve görüntüleyici", "https://ebelge.gib.gov.tr/anasayfa.html", "Hukuka uygun edinilmiş e-Fatura belgesini resmî görüntüleyici kılavuzuyla inceleyin. e-İrsaliye için belge türüne uygun doğrulamayı kullanın."],
  ["Dijital Vergi Dairesi", "https://dijital.gib.gov.tr/", "Yalnız erişime açık doğrulama hizmetlerini veya kendi yetkili hesabınızı kullanın. Başkasının hesabına giriş yetkisi sağlamaz."],
];

const petitionGib = `[İCRA MÜDÜRLÜĞÜNE]
DOSYA NO: [Yıl/Esas]
ALACAKLI / VEKİLİ: [Bilgi]
BORÇLU: [Şirket unvanı ve VKN]
KONU: Haczi mümkün ticari alacakların tespiti için sınırlı bilgi talebi.

Dosyamızda [takibin aşaması ve haciz isteme koşulları] kapsamında, borçlunun üçüncü kişilerdeki hak ve alacaklarının araştırılması gerekmektedir. [Somut ticari faaliyet bulgusu ve ekin açıklaması] talebimizin dosyayla bağlantısını oluşturmaktadır.

İİK m.78, 89 ve 367 ile VUK m.5 birlikte değerlendirilerek Gelir İdaresi Başkanlığına / ilgili vergi dairesine müzekkere yazılmasını; borçlunun güncel mükellefiyet durumunun, [başlangıç–bitiş tarihleri] arasındaki son altı aylık dönemde satış faturası düzenleyip düzenlemediğinin ve mevcut kayıtlara göre son satış faturası tarihinin bildirilmesinin istenmesini talep ederiz.

Yalnız hukuken paylaşılabilir ve dosya alacağıyla ölçülü olduğu değerlendirilen kapsamda, borçlunun haczedilebilir alacaklarının tespitine elverişli bilgilerin doğrudan müdürlüğünüze iletilmesini; paylaşım mümkün değilse bunun hukuki gerekçesinin ve verilebilecek daha dar kapsamlı bilginin bildirilmesinin istenmesini arz ederiz. Bütün müşteri listesinin, fatura içeriklerinin veya ilgisiz kişisel verilerin topluca aktarılmasını talep etmiyoruz.

EKLER: [Somut bulgular, tarihleri ve hukuka uygun edinim kaynakları]
[Tarih / İmza]`;

const petition89 = `[İCRA MÜDÜRLÜĞÜNE]
DOSYA NO: [Yıl/Esas]
ALACAKLI / VEKİLİ: [Bilgi]
BORÇLU: [Unvan ve VKN]
ÜÇÜNCÜ KİŞİ: [Doğrulanmış unvan, adres ve gerekli kimlik bilgisi]
KONU: İİK m.89/1 uyarınca birinci haciz ihbarnamesi gönderilmesi.

[Sözleşme, cari hesap, teslim veya hakediş belgesi] ile borçlu ve üçüncü kişi arasındaki [belirli hukuki ilişki] tespit edilmiştir. [Belge tarihi, tutar ve ödeme durumu hakkında bilinen hususlar] ekte sunulmuştur. Fatura tek başına ödenmemiş alacak kanıtı olarak ileri sürülmemektedir.

Takibin haciz aşamasına gelmiş olması ve güncel dosya alacağı dikkate alınarak, borçlunun belirtilen üçüncü kişi nezdindeki haczi mümkün [alacak türü] alacağının dosya borcuna yetecek miktarda haczi ile İİK m.89/1 uyarınca ihbarname tebliğini talep ederiz. [Varsa mevcut sözleşmeye dayanan doğacak alacak talebinin konusu, dönemi, belirlenebilirliği ve hukuki gerekçesi ayrıca açıklanır; somut dayanak yoksa bu bölüm çıkarılır.]

Üçüncü kişinin kanuni itiraz hakları saklıdır. Gerekli tebligat giderinin dosya avansından karşılanmasını arz ederiz.
EKLER: [Belgeler ve güncel dosya hesabı]
[Tarih / İmza]`;

function Template({ id, title, text }: { id: string; title: string; text: string }) {
  return <section className="petition"><h3 id={id + "-baslik"}>{title}</h3>
    <p id={id + "-yardim"}>Metin alanında tümünü seçip kopyalayın. Köşeli parantezleri dosyaya uyarlayın.</p>
    <textarea readOnly rows={11} aria-labelledby={id + "-baslik"} aria-describedby={id + "-yardim"} value={text} />
  </section>;
}

export function CompanyCollection({ base = "" }: { base?: string }) {
  return <article className="company-collection" id={companyCollection}>
    <section className="reader-section"><small>ŞİRKET ARAŞTIRMASI VE TAHSİLAT · 7 ARALIK 2026</small>
      <h2>Borçlu şirketin faturalarından ticari alacak araştırmasına</h2>
      <p>Şirketin faaliyet göstermesi, fatura düzenlemesi ve tahsil edilmemiş alacağı bulunması üç ayrı sorudur. Önce şirket kimliğini ve ticari ilişkiyi doğrulayın; haciz talebini güncel dosya bakiyesi ve hukuka uygun belgelerle sınırlandırın.</p>
      <nav className="section-links" aria-label="Şirket tahsilat rehberi"><a href="#fatura">Fatura ve son tarih</a><a href="#muzekkere">GİB müzekkeresi</a><a href="#mahallinde">Haciz mahalli</a><a href="#ihbarname">89/1–2–3</a><a href="#alternatifler">Alternatif alacaklar</a><a href="#ornek-talepler">Örnek talepler</a></nav>
    </section>
    <section className="reader-section" id="fatura"><h2>Fatura kesiliyor mu, son fatura ne zaman?</h2>
      <p><strong>VKN ile üçüncü kişinin bütün faturalarını veya son fatura tarihini açık sorguda listeleyemezsiniz.</strong> Kayıtlı kullanıcı sonucu yalnız uygulama kaydını gösterir. Elinizdeki en yeni faturanın tarihi de şirketin son düzenlediği faturanın tarihi olmak zorunda değildir. Belge yokluğu, faaliyet yokluğu anlamına gelmez.</p>
      <div className="directory-list">{gibRequests.map(([name, url, limit]) => <div className="card" key={url}><h3><a href={url}>{name} ↗</a></h3><p>{limit}</p></div>)}</div>
      <p>Belge doğrulama sonucu, ilgili sistemdeki belgeye ilişkin bulgudur; teslimi, işlemin gerçekliğini veya bedelin hâlen ödenmediğini tek başına ispatlamaz. Belgedeki tarih, taraf ve tutarı sözleşme, teslim, iade, ödeme ve cari hesap kayıtlarıyla karşılaştırın.</p>
      <p>e-Fatura ve e-İrsaliye üzerindeki karekodda yer alan belge numarası, ETTN ve taraf bilgilerini belgenin kendisiyle karşılaştırın; görüntüleme ile sistem doğrulamasını ayırın. Karekod bulunması tek başına belgenin gerçekliği kanıtı değildir. <a href="https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/Karekod_veya_Barkod_Standardi_Kilavuzu_V.1.0.pdf">GİB Karekod Standardı Kılavuzu ↗</a></p>
      <div className="reader-note"><h3>BA-BS bildirimleri Eylül 2024’ten itibaren kaldırıldı</h3><p>25 Eylül 2024 tarihli, 32673 sayılı Resmî Gazete’de yayımlanan 565 sıra no.lu VUK Genel Tebliği uyarınca <strong>Eylül 2024 dönemi ve sonraki dönemler için Form Ba ve Form Bs verilmez</strong>. Önceki dönemler eski düzenlemeye tabidir. Geçmiş formların varlığı, bunlara serbest erişim hakkı vermez.</p><a href={baBs}>Resmî Gazete · 565 sıra no.lu Tebliğ ↗</a></div>
    </section>
    <section className="reader-section" id="muzekkere"><h2>İcra müdürlüğünden sınırlı GİB müzekkeresi</h2>
      <p>İİK m.367, icra ve iflas dairelerinin borçlunun mevcuduna ilişkin bilgi istemesini düzenler. VUK m.5 ise vergi mahremiyetini korur; kanuni şartları taşıyan kurumlar arası bilgi paylaşımında da gizlilik yükümlülüğü sürer. Bu iki hüküm, alacaklıya bütün fatura ve müşteri kayıtlarını doğrudan alma yetkisi vermez.</p>
      <p>Somut dosyadaki ihtiyacı açıklayarak önce mükellefiyet durumunu, son altı ayda satış faturası düzenlenip düzenlenmediğini ve son tarihi talep edin. Alacak tespitine elverişli ek bilgiyi yalnız hukuken paylaşılabilir, gerekli ve ölçülü kapsamda isteyin. Altı ay kanuni bir sınır değil, gerekçelendirilmesi gereken örnek araştırma dönemidir.</p>
      <p><strong>Kabul veya cevap garantisi yoktur.</strong> Talebin kapsamını müdürlük ve muhatap kurum değerlendirir. VUK m.5’in otomatik olarak bertaraf edildiği varsayılmamalıdır. Doğrudan bu kapsamda GİB’den son fatura tarihinin verilmesini zorunlu kılan bir emsal bu rehber için doğrulanmamıştır.</p>
      <p><a href={iik}>İİK m.78, 89 ve 367 ↗</a> · <a href={vuk}>GİB · VUK m.5 ↗</a></p>
    </section>
    <section className="reader-section" id="mahallinde"><h2>Haciz mahallinde kayıt ve belge incelemesi</h2>
      <p>Adres, fiilî faaliyet ve ibraz edilen belgelerle ilgili tespitlerin icra memurunca tutanağa geçirilmesini isteyin. İİK m.80–81 kapsamındaki yetki memura aittir; bu hükümler vekile bağımsız arama, zor kullanma veya tüm muhasebe arşivini kopyalama yetkisi vermez.</p>
      <p>Fatura, cari hesap ekstresi, sözleşme, irsaliye, teslim tutanağı ve hakediş belgesinin incelenmesini ancak hukuki dayanağı ve işlemin gerekliliği ölçüsünde talep edin. Memurun yetkisi içinde değerlendirilen ibraz ve örnek alma işlemini, belgenin kaynağını ve kapsamını tutanağa bağlatın. İbraz edilmemesi, bilgisayara veya muhasebe hesabına yetkisiz giriş gerekçesi değildir.</p>
      <p><strong>Fatura, tek başına ödenmemiş alacak ispatı değildir.</strong> İade, iptal, mahsup, ödeme, temlik ve vade ihtimallerini araştırın.</p>
      <p><a href={iik}>İİK m.80–81 ve 85 ↗</a></p>
    </section>
    <section className="reader-section" id="ihbarname"><h2>Üçüncü kişi alacak haczi: 89/1, 89/2, 89/3</h2>
      <p>Somut ticari ilişkiyi, üçüncü kişinin doğru unvanını ve adresini belirleyin. Dosya borcuna yetecek haczedilebilir alacak için müdürlükten ihbarname isteyin. Üçüncü kişi borcu olmadığı, tebliğden önce ödediği veya kanundaki diğer sebeplerle itiraz edebilir. Haczedilen alacak bakımından ödeme icra dairesine yapılır. Tebliğden sonra takip borçlusuna yapılan ödeme icra dairesine karşı geçerli olmaz.</p>
      <div className="collection-deadlines">{deadlines.filter(d => d.group === "Üçüncü kişiye haciz ihbarnamesi").map(d => <div className="reader-note" key={d.id}><h3>{d.action}: {d.length}</h3><p><strong>Başlangıç:</strong> {d.trigger}. <strong>Başvuru:</strong> {d.authority}</p><p>{d.note}</p></div>)}</div>
      <p>15 günlük dava süresi ile 20 günlük belgeleme süresi aynı üçüncü bildirimin tebliğinden başlar. Gün hesabı, tatil ve elektronik tebligat için <a href={guideHref(base, timing)}>süre ve merci rehberini</a> kullanın.</p>
      <h3>Gerçeğe aykırı itiraz</h3><p>Süresinde itiraz üzerine cevap aksinin ispatı gerekir. İİK m.89/4, şartları varsa m.338/1 uyarınca ceza ve ayrıca tazminat talebini düzenler. Her itiraz gerçeğe aykırı değildir; fatura bulunması tek başına cezai sorumluluk sonucu doğurmaz. Delilleri ve başvuru sürelerini somut dosyada inceleyin.</p>
      <h3>Mevcut ilişkiye dayanan doğacak alacaklar</h3><p>Henüz muaccel olmayan mevcut alacak ile ileride doğması beklenen alacağı ayırın. Devam eden sözleşmeden doğacak alacak için ilişkinin varlığını, alacağın türünü ve belirlenebilirliğini ortaya koyun; uygun haciz işlemini ayrıca değerlendirin. Sadece gelecekte iş yapılabileceği ihtimaliyle bütün muhtemel alacakları kapsayan talep kurmayın. İhbarname ile haciz müzekkeresinin sonuçlarının aynı olduğu varsayılmamalıdır.</p>
      <p><a href={iik}>İİK m.19, 85, 89 ve 338 ↗</a> · Bu rehbere birincil kaynaktan tam metni ve künyesi doğrulanamayan Yargıtay kararları eklenmemiştir.</p>
    </section>
    <section className="reader-section" id="alternatifler"><h2>Açık kaynak bulgusundan haciz konusuna</h2>
      <ul><li><a href="https://ekap.kik.gov.tr/ekap/ortak/ihalearama/index.html">EKAP</a>: İhale sonucu ve yüklenici kimliği, kamu işi ilişkisini araştırmaya yardımcı olur. Ödenmemiş hakediş olup olmadığını sözleşme, kabul, kesinti ve ödeme kayıtlarından değerlendirin. Haczedilebilirliği ayrıca doğrulayın.</li>
      <li><a href="https://kap.org.tr/tr/bildirim-sorgu">KAP</a>: Sözleşme ve faaliyet açıklamalarında tarafı ve tarihi belirleyin. Güncel bakiye için ayrıca belge gerekir.</li>
      <li><a href="https://etbis.ticaret.gov.tr/tr/SiteSorgulama">ETBİS</a>: Kayıtlı e-ticaret sitesi bilgisi faaliyet ipucudur; satış hacmi, güvenilirlik veya pazaryeri alacağı garantisi değildir.</li>
      <li><a href="https://www.turkiye.gov.tr/tobb-turkiye-ticaret-sicili-gazetesi-4864">Türkiye Ticaret Sicili Gazetesi</a>: Unvan, adres, temsil ve sicil değişikliklerini izleyin. Fiilî faaliyeti farklı kaynaklarla doğrulayın.</li>
      <li>Şirketin referansları, proje ve bayi sayfaları: Tarihi ve karşı tarafın açıklamasını karşılaştırın. Eski müşteri logosu mevcut borç ilişkisi değildir.</li></ul>
      <p>Bu bulgular; kamu veya özel sektör hakedişi, POS/sanal POS üye işyeri alacağı ve pazaryeri satıcı bakiyesi araştırmasına yön verebilir. Ödeme yükümlüsü banka, ödeme kuruluşu, platform işletmecisi veya sözleşme tarafını doğru belirleyin. Komisyon, iade, ters ibraz, temlik, rehin, önceki haciz ve özel haciz yasakları net tutarı ve uygulanacak yolu etkileyebilir. Alacak ve muhatap kesinleştirilmeden rastgele toplu ihbarname göndermeyin.</p>
    </section>
    <section className="reader-section" id="ornek-talepler"><h2>Kopyalanabilir örnek talepler</h2><p>Örnekler hukuki değerlendirme yerine geçmez. Dosya koşullarını ve güncel mevzuatı kontrol ederek yetkili hesabınızdan kullanın; kişisel veya ticari belgeleri bu siteye yüklemeyin.</p>
      <Template id="gib-talebi" title="GİB’e sınırlı müzekkere yazılması talebi" text={petitionGib}/>
      <Template id="haciz-talebi" title="89/1 haciz ihbarnamesi talebi" text={petition89}/>
    </section>
    <section className="reader-section"><h2>Vergi mahremiyeti, kişisel veri ve ticari sır</h2><p>Kaynağı, erişim tarihini ve hukuki dayanağı kaydedin. Kayıt kamuya açık olsa bile kişisel veriler için işleme şartını belirleyin ve yalnızca dosya için gerekli bilgiyi kullanın. Belgeleri kamuya açık paylaşmayın, erişimi yetkili kişilerle sınırlandırın ve saklama yükümlülüğünü kontrol edin.</p><p><a href="https://www.aile.gov.tr/kvkk/mevzuat">6698 sayılı Kanun m.4 ve 5 ↗</a> · <a href={vuk}>VUK m.5 ↗</a></p><a href="#kurum-listesi">Kurum ve kaynak listesine geç ↓</a></section>
  </article>;
}
