import Image from "next/image";
import Link from "next/link";
import { certificates, slugOf } from "@/lib/certificates";
import { doctorHref } from "@/lib/doctors";
import { ar, isAr, type Messages } from "@/lib/i18n";
import Reveal from "./motion/Reveal";
import Stagger, { StaggerItem } from "./motion/Stagger";
import { Eyebrow, SectionTitle } from "./ui";

/** Cutout on the shared arch backdrop; the head breaks out of the arch's top edge. */
function Portrait({ src, alt, frame, sizes }: { src: string; alt: string; frame: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden ${frame}`}>
      <div className="absolute inset-x-0 bottom-0 h-[78%] rounded-t-full bg-brand-100" />
      <Image
        src={src}
        alt={alt}
        width={960}
        height={1400}
        sizes={sizes}
        className="absolute top-0 left-1/2 h-[108%] w-auto max-w-none -translate-x-1/2"
      />
    </div>
  );
}

function CertsLink({ img, label }: { img: string; label: string }) {
  const slug = slugOf(img);
  return (
    <Link
      href={`/certificates?d=${slug}`}
      className="mx-auto inline-flex w-max items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-[13px] font-semibold text-brand-700 shadow-sm ring-1 ring-brand-500/15 hover:bg-brand-50"
    >
      {label} · {certificates[slug]?.length ?? 0}
      <span aria-hidden className="rtl:-scale-x-100">→</span>
    </Link>
  );
}

/** Doctor's name, linking to their own page (/doctors/<slug>). */
function DocName({ img, name, lang, className }: { img: string; name: string; lang: "ar" | "en"; className: string }) {
  const href = doctorHref(img, lang);
  return href ? (
    <Link href={href} className={`${className} underline-offset-4 hover:underline`}>
      {name}
    </Link>
  ) : (
    <b className={className}>{name}</b>
  );
}

export default function Doctors({ t = ar }: { t?: Messages }) {
  const d = t.doctors;
  const lang = isAr(t) ? "ar" : "en";
  return (
    <section id="doctors" className="relative overflow-hidden bg-brand-50 px-5 py-24 lg:px-8 lg:py-36">
      <Image
        src="/logo.webp"
        alt=""
        width={640}
        height={620}
        className="pointer-events-none absolute top-10 -end-[120px] hidden w-[640px] max-w-none opacity-5 lg:block"
      />
      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-7 lg:gap-14">
        <Reveal className="flex flex-col items-center gap-2 text-center lg:gap-3">
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <SectionTitle>
            <span className="lg:hidden">{d.titleShort}</span>
            <span className="hidden lg:inline">{d.title}</span>
          </SectionTitle>
        </Reveal>

        {/* Desktop: lead alone on row 1, team side by side on row 2 */}
        <Stagger className="hidden flex-col items-center gap-14 lg:flex">
          <StaggerItem className="flex w-[480px] flex-col gap-5">
            <Portrait src={d.lead.img} alt={d.lead.name} frame="h-[560px] rounded-b-lg" sizes="480px" />
            <div className="flex flex-col gap-1 text-center">
              <DocName img={d.lead.img} name={d.lead.name} lang={lang} className="font-heading text-2xl font-semibold text-ink-900" />
              <span className="text-[15px] text-ink-500">{d.lead.role}</span>
              <CertsLink img={d.lead.img} label={d.certsLink} />
            </div>
          </StaggerItem>
          <div className="grid grid-cols-[360px_360px] gap-12">
            {d.team.map((doc) => (
              <StaggerItem key={doc.name} className="flex flex-col gap-5">
                <Portrait src={doc.img} alt={doc.name} frame="h-[400px] rounded-b-lg" sizes="360px" />
                <div className="flex flex-col gap-1 text-center">
                  <DocName img={doc.img} name={doc.name} lang={lang} className="font-heading text-[22px] font-semibold text-ink-900" />
                  <span className="text-[15px] text-ink-500">{doc.role}</span>
                  <CertsLink img={doc.img} label={d.certsLink} />
                </div>
              </StaggerItem>
            ))}
          </div>
        </Stagger>

        {/* Mobile */}
        <Reveal className="flex flex-col gap-2.5 lg:hidden">
          <Portrait src={d.lead.img} alt={d.lead.name} frame="h-[380px] rounded-b-lg" sizes="350px" />
          <DocName img={d.lead.img} name={d.lead.name} lang={lang} className="text-center font-heading text-[19px] font-semibold text-ink-900" />
          <span className="-mt-1.5 text-center text-sm text-ink-500">{d.lead.roleShort}</span>
          <CertsLink img={d.lead.img} label={d.certsLink} />
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-3.5 lg:hidden">
          {d.team.map((doc) => (
            <StaggerItem key={doc.name} className="flex flex-col gap-2">
              <Portrait src={doc.img} alt={doc.name} frame="h-[220px] rounded-b-[20px]" sizes="240px" />
              <DocName img={doc.img} name={doc.name} lang={lang} className="text-center font-heading text-[15px] font-semibold text-ink-900" />
              <span className="-mt-1 text-center text-xs text-ink-500">{doc.role}</span>
              <CertsLink img={doc.img} label={d.certsLink} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
