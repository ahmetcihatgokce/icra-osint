import { SourceDirectory } from "../kaynak-listesi";
import { canonicalBase, directory, guideMetadata } from "../rehber-adresleri";

export const metadata = { ...guideMetadata[directory], alternates: { canonical: canonicalBase + "/" + directory } };
export default function Page() { return <SourceDirectory />; }
