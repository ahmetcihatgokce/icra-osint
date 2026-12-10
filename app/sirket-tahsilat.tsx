import { deadlines } from "./sureler";
import { companyCollection, guideHref, timing } from "./rehber-adresleri";

const iik = "https://mevzuat.adalet.gov.tr/mevzuat/102993";
const vuk = "https://gib.gov.tr/mevzuat/kanun/434/madde/7049";
const baBs = "https://www.resmigazete.gov.tr/eskiler/2024/09/20240925-3.htm";
const gib2004 = "https://gib.gov.tr/mevzuat/kanun/434/icgenelge/413";
const gib2007 = "https://gib.gov.tr/mevzuat/kanun/442/icgenelge/593";
const case89 = "https://karararama.yargitay.gov.tr/kararlar/8595d037-6de6-4164-920a-2fb8752832f8";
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

İİK m.78, 89 ve 367, VUK m.5, 2004/1 sıra no.lu Vergi Usul Kanunu İç Genelgesi ve 2007/1 seri no.lu Tahsilat İç Genelgesi birlikte değerlendirilerek Gelir İdaresi Başkanlığına / ilgili vergi dairesine müzekkere yazılmasını talep ederiz. Öncelikle borçlunun güncel mükellefiyet durumunun; ayrıca görev alanına giren, mevcut kayıtlardan temin edilebilen ve hukuken paylaşılabilir ölçüde [başlangıç–bitiş tarihleri] arasındaki son altı aylık dönemde satış faturası düzenleyip düzenlemediğinin ve düzenlenen son satış faturasının tarihinin bildirilmesini talep ederiz.

Yalnız hukuken paylaşılabilir ve dosya alacağıyla ölçülü olduğu değerlendirilen kapsamda, borçlunun haczedilebilir alacaklarının tespitine elverişli bilgilerin doğrudan müdürlüğünüze iletilmesini; bilgi kayıtlarında mevcut değilse, görev alanı dışındaysa veya hukuki sebeple paylaşılamıyorsa gerekçesinin ve verilebilecek daha dar kapsamlı bilginin bildirilmesinin istenmesini arz ederiz. Bütün müşteri listesinin, fatura içeriklerinin veya ilgisiz kişisel verilerin topluca aktarılmasını talep etmiyoruz.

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
    <section className="reader-section"><small>ŞİRKET ARAŞTIRMASI VE TAHSİLAT · 10 ARALIK 2026</small>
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
      <div className="reader-note" id="gib-ic-genelgeler">
        <h3>GİB’in doğrulanmış iki iç genelgesi</h3>
        <ul>
          <li><a href={gib2004}>VUK İç Genelgesi, sıra no. 2004/1 (sayı: B.07.0.GEL.0.28/2803-5-819/27904) ↗</a><p>Metin, Adalet Bakanlığının 23.02.2004 tarihli ve 04539 sayılı yazısına atıf yapar. Vergi levhasındaki bilgiler, ikametgâh adresi ve mükellefiyet durumunun icra müdürlüklerine bildirilebileceğini açıklar. Bunun için bilginin mükellef dosyasından özel inceleme veya araştırma gerektirmeden temin edilebilmesi ve vergi mahremiyetine aykırılık bulunmaması gerekir.</p></li>
          <li><a href={gib2007}>Tahsilat İç Genelgesi, seri no. 2007/1 (sayı: B.07.1.GİB.0.06.37/3776-12) ↗</a><p>İcra müdürlükleri ve mahkemelerin malvarlığı araştırmasına ilişkin bilgi taleplerinin, vergi dairesinin göreviyle ilgili olması ve istenen bilginin kendi kayıtlarında bulunması hâlinde karşılanmasını öngörür. Dairenin görev alanı dışındaki veya kayıtlarında bulunmayan bilgiler için gerekçeli cevap verilmesini ister. Başka kurumlar nezdinde araştırma yapma yükümlülüğü getirmez.</p></li>
        </ul>
        <p>Bu geçmiş tarihli idari açıklamalar, VUK m.5’in yürürlükteki hükümleriyle birlikte değerlendirilmelidir. Örneğin 27.03.2018’de eklenen kurumlar arası bilgi paylaşımı hükmünde, bilginin ilgili kurumun kendi kanunu uyarınca mükelleften isteyebileceği nitelikte olması, kurumun göreviyle doğrudan bağlantısı, görev için zorunluluğu ve sürekliliği aranır. İç genelgelerin hiçbirinde borçlu şirketin son e-Fatura veya e-Arşiv satış faturası tarihinin icra müdürlüğüne verileceğine ilişkin özel bir hüküm bulunmamaktadır.</p>
      </div>
      <p>Somut dosyadaki ihtiyacı açıklayarak önce mükellefiyet durumunu, son altı ayda satış faturası düzenlenip düzenlenmediğini ve son tarihi talep edin. Alacak tespitine elverişli ek bilgiyi yalnız hukuken paylaşılabilir, gerekli ve ölçülü kapsamda isteyin. Altı ay kanuni bir sınır değil, gerekçelendirilmesi gereken örnek araştırma dönemidir.</p>
      <p><strong>Son fatura tarihine ilişkin kabul garantisi yoktur.</strong> 10 Aralık 2026 itibarıyla taranan kamuya açık resmî kaynaklarda GİB’in son satış faturası tarihini doğrudan icra müdürlüğüne bildirdiğini gösteren bir müzekkere cevabı veya bu bilgiyi vermeye zorlayan yargı kararı doğrulanamamıştır. Aşağıdaki <a href="#vergi-yazisi-karari">89/4 kararı</a> vergi dairesi yazısının mahkeme dosyasında delil olarak kullanılmasına ilişkin bir örnektir.</p>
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
      <div className="reader-note" id="vergi-yazisi-karari">
        <h3>İlgili yargı kararı: vergi dairesi yazısının delil değeri</h3>
        <p><a href={case89}>Yargıtay 12. Hukuk Dairesi, 16.01.2020, E. 2019/13155, K. 2020/287 (bozma kararı) ↗</a></p>
        <p>İİK m.89/4 kapsamındaki tazminat davasının dosyasında Yenibosna Vergi Dairesinin 29.06.2009 tarihli yazısı bulunuyordu. Yazıda üçüncü kişinin 2008/6 dönemine ilişkin mal alışı bildirimi (Form Ba) ile bu bildirimin sonradan düzeltilmesi yer alıyordu. Yargıtay, haciz ihbarnamesinin tebliğinden önce verilmiş Ba bildirimini, sonraki düzeltmeye rağmen mal teslimi için bir karine olarak değerlendirdi. Davanın tümden reddini isabetsiz bularak kararı bozdu.</p>
        <p>Kararda ispat yükünün alacaklıda olduğu ve tazminat için ihbarnamenin tebliği tarihinde haczedilebilir, muaccel bir alacağın bulunması gerektiği vurgulanır. Karar, 2024’te kaldırılan eski Ba-Bs sistemine ilişkindir. Yazının doğrudan hangi mercie gönderildiği veya borçlunun son elektronik satış faturası tarihinin bildirildiği karardan anlaşılmamaktadır. Günümüzde üçüncü kişilerin elektronik fatura kayıtlarına doğrudan erişim hakkı sağladığı ileri sürülemez.</p>
      </div>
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
