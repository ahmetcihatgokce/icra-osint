export const home = "takip-rehberi";
export const atlas = "kaynak-atlasi";
export const research = "arastirma-araclari";
export const opening = "takip-acilisi";
export const timing = "sure-ve-merci";
export const directory = "kaynaklar";
export const companyCollection = "sirket-tahsilat";
export const personalHome = "https://acgokce.vercel.app/";
export const canonicalBase = personalHome + "icra-osint";
export const mountedBase = "/icra-osint";

export type WorkspaceTab = typeof home | typeof atlas | typeof research;
export type GuidePage = WorkspaceTab | typeof opening | typeof timing | typeof directory;

export const navigation: { title: string; links: { id: GuidePage; label: string }[] }[] = [
  { title: "İcra takibi", links: [
    { id: home, label: "Takip rehberi" },
    { id: opening, label: "Takip açılışı" },
    { id: timing, label: "Süre ve merci" },
  ] },
  { title: "Kaynak ve araştırma", links: [
    { id: atlas, label: "Kaynak atlası" },
    { id: research, label: "Araştırma araçları" },
    { id: directory, label: "Kaynak listesi" },
  ] },
];

export function guideHref(base: string, page: GuidePage, inWorkspace = false) {
  if (page === home) return inWorkspace ? "#" + home : base || "/";
  if (page === atlas || page === research) return (inWorkspace ? "" : base || "/") + "#" + page;
  return base + "/" + page;
}

export function companyCollectionHref(base: string) {
  return guideHref(base, directory) + "#" + companyCollection;
}

export const guideMetadata = {
  [home]: {
    title: "İcraOSINT | İcra takibi rehberi",
    description: "Yeni avukatlar için takip açılışı, tahsil ve dosya kapanışı.",
  },
  [opening]: {
    title: "İcra takibi nasıl açılır? | İcraOSINT",
    description: "Yeni avukatlar için takip yolu seçimi, UYAP'ta ilamlı para takibi, örnek hesap, açılış belgeleri ve tebliğ kontrolleri.",
  },
  [timing]: {
    title: "İcra takiplerinde süre ve başvuru mercii | İcraOSINT",
    description: "İtiraz, şikâyet, haciz, satış ve üçüncü kişi ihbarnamelerinde süreyi başlatan olay, başvuru yeri ve kanun maddesi.",
  },
  [directory]: {
    title: "Şirket, fatura ve tahsilat araştırması | İcraOSINT",
    description: "GİB e-belge sorgularının sınırları, son fatura tarihi, İİK 367 müzekkere örneği, 89/1–2–3 süreleri ve ticari alacak araştırma kaynakları.",
  },
};
