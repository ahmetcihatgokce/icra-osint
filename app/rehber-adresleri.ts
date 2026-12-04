export const opening = "takip-acilisi";
export const timing = "sure-ve-merci";
export const canonicalBase = "https://acgokce.vercel.app/icra-osint";

// The downloadable index also works outside the personal site's mount point.
export const homeGuideBase =
  process.env.NEXT_PUBLIC_PORTABLE === "1" ? canonicalBase : "";

export const guideMetadata = {
  [opening]: {
    title: "İcra takibi nasıl açılır? | İcraOSINT",
    description: "Yeni avukatlar için takip yolu seçimi, UYAP'ta ilamlı para takibi, örnek hesap, açılış belgeleri ve tebliğ kontrolleri.",
  },
  [timing]: {
    title: "İcra takiplerinde süre ve başvuru mercii | İcraOSINT",
    description: "İtiraz, şikâyet, haciz, satış ve üçüncü kişi ihbarnamelerinde süreyi başlatan olay, başvuru yeri ve kanun maddesi.",
  },
};
