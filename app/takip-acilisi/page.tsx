import { OpeningGuide } from "../uygulama-sayfalari";
import { canonicalBase, guideMetadata, opening } from "../rehber-adresleri";
export const metadata = { ...guideMetadata[opening], alternates: { canonical: canonicalBase + "/" + opening } };
export default function Page() { return <OpeningGuide />; }
