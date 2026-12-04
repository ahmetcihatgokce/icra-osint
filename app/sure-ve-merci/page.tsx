import { DeadlinesGuide } from "../uygulama-sayfalari";
import { canonicalBase, guideMetadata, timing } from "../rehber-adresleri";
export const metadata = { ...guideMetadata[timing], alternates: { canonical: canonicalBase + "/" + timing } };
export default function Page() { return <DeadlinesGuide />; }
