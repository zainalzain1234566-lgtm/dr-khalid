import Privacy, { privacyMeta } from "@/components/Privacy";
import { ar } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ lang: "ar", ...privacyMeta.ar, path: "/privacy", bilingual: true });

export default function Page() {
  return <Privacy t={ar} />;
}
