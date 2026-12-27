import ar from "@/messages/ar.json";
import type { Messages } from "@/lib/i18n";
import { phoneHref, whatsappHref } from "@/lib/site";
import TapLink from "./motion/TapLink";
import { WhatsAppIcon } from "./ui";

/** WhatsApp + Call bar, always visible on mobile and tablet. */
export default function MobileBar({ t = ar }: { t?: Messages }) {
  const bar = t.mobileBar;
  return (
    <div className="fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-10 grid grid-cols-[1.4fr_1fr] gap-2 rounded-full bg-surface/85 p-1.5 shadow-lg ring-1 ring-ink-900/5 backdrop-blur-xl lg:hidden">
      <TapLink
        href={whatsappHref}
        target="_blank"
        rel="noopener"
        className="flex h-[52px] items-center justify-center gap-2 rounded-full bg-whatsapp text-base font-semibold text-white hover:text-white"
      >
        <WhatsAppIcon className="size-[18px]" />
        {bar.whatsapp}
      </TapLink>
      <TapLink
        href={phoneHref}
        className="flex h-[52px] items-center justify-center rounded-full bg-brand-100 text-base font-semibold text-brand-700"
      >
        {bar.call}
      </TapLink>
    </div>
  );
}
