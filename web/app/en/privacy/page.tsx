import Privacy, { privacyMeta } from "@/components/Privacy";
import { en } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ lang: "en", ...privacyMeta.en, path: "/privacy", bilingual: true });

export default function Page() {
  return <Privacy t={en} />;
}
