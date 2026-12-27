import Image from "next/image";
import Link from "next/link";
import { allCases } from "@/lib/cases";
import { doctorHref } from "@/lib/doctors";
import { isAr, type Messages } from "@/lib/i18n";
import { jsonLdHtml, procedureName, serviceJsonLd } from "@/lib/schema";
import { SERVICE_PAGES, serviceItemIdx, type ServicePage } from "@/lib/services";
import { SITE_URL, whatsappHref } from "@/lib/site";
import BeforeAfterSlider from "./BeforeAfterSlider";
import Footer from "./Footer";
import Header from "./Header";
import MobileBar from "./MobileBar";
import TapLink from "./motion/TapLink";
import { Eyebrow } from "./ui";

const fill = (s: string, title: string) => s.replace("{title}", title);

const L = {
  ar: {
    home: "الرئيسية",
    services: "الخدمات",
    forWho: "لمن يناسب هذا العلاج",
    steps: "خطوات العلاج",
    doctorLeads: "الطبيب المسؤول",
    doctorSupervises: "بإشراف",
    cases: "حالات من عيادتنا",
    photos: "صور من عيادتنا",
    allCases: "عرض كل الحالات ←",
    faq: "أسئلة شائعة",
    related: "خدمات أخرى في العيادة",
    price: "السعر ومدة العلاج يحددها الطبيب بعد الفحص والأشعة، حسب حالة كل مريض.",
    ctaTitle: "احجز استشارة",
    ctaText: "نفحصك ونشرح لك خطة العلاج قبل أي خطوة.",
    book: "احجز موعد",
    where: "عيادات الدكتور خالد العطار، الجنينة، البصرة",
  },
  en: {
    home: "Home",
    services: "Services",
    forWho: "Who this treatment is for",
    steps: "Treatment steps",
    doctorLeads: "Doctor in charge",
    doctorSupervises: "Supervised by",
    cases: "Cases from our clinic",
    photos: "Photos from our clinic",
    allCases: "See all cases →",
    faq: "Common questions",
    related: "Other treatments at the clinic",
    price: "The dentist sets the price and treatment length after the exam and X-rays, based on each patient's case.",
    ctaTitle: "Book a consultation",
    ctaText: "We examine you and explain the treatment plan before any step.",
    book: "Book a visit",
    where: "Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra",
  },
};

export default async function ServiceDetail({ t, page }: { t: Messages; page: ServicePage }) {
  const ar = isAr(t);
  const lang = ar ? "ar" : "en";
  const c = page[lang];
  const l = L[lang];
  const service = t.services.items[serviceItemIdx(page, lang)];
  const doctor = page.doctor === "lead" ? t.doctors.lead : t.doctors.team[page.doctor];
  const home = ar ? "/" : "/en";
  const path = ar ? `/services/${page.slug}` : `/en/services/${page.slug}`;
  const caseTag = page.caseIdx == null ? service.t : t.services.items[page.caseIdx].t;
  const cases = (await allCases(t)).filter((x) => x.tag === caseTag).slice(0, 3);
  const casesHref = ar ? `/cases?t=${encodeURIComponent(caseTag)}` : "/en#cases";
  const bookHref = ar ? "/book" : whatsappHref;

  const ld = serviceJsonLd({
    url: `${SITE_URL}${path}`,
    lang,
    name: c.title,
    procedure: procedureName(page, t, lang),
    description: c.description,
    faq: c.faq,
    crumbs: [
      { name: l.home, url: `${SITE_URL}${home}` },
      { name: l.services, url: `${SITE_URL}${home}#services` },
      { name: service.t, url: `${SITE_URL}${path}` },
    ],
  });

  return (
    <div className="themed overflow-x-clip pb-[84px] lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(ld) }} />
      <Header t={t} langHref={`${ar ? "/en" : ""}/services/${page.slug}`} />
      <main>
        <nav aria-label={ar ? "مسار التنقل" : "Breadcrumb"} className="mx-auto flex max-w-[1200px] flex-wrap gap-2 px-5 py-3.5 text-sm text-ink-500 lg:px-8 lg:pt-2 lg:pb-5">
          <Link href={home}>{l.home}</Link>
          <span>{ar ? "←" : "→"}</span>
          <a href={`${home}#services`}>{l.services}</a>
          <span>{ar ? "←" : "→"}</span>
          <span className="font-semibold text-ink-900">{service.t}</span>
        </nav>

        <section id="top" data-band className="bg-brand-50 px-5 py-8 lg:px-8 lg:py-14">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4">
            <Eyebrow>{l.services}</Eyebrow>
            <h1 className="font-heading text-[28px] leading-tight font-bold text-ink-900 lg:text-[40px]">{c.title}</h1>
            <p className="max-w-[65ch] text-[17px] leading-[1.8] text-ink-700">{c.intro}</p>
            <p className="text-sm text-ink-500">{l.where}</p>
          </div>
        </section>

        <section className="px-5 py-10 lg:px-8 lg:py-16">
          <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.forWho}</h2>
              <ul className="flex list-disc flex-col gap-2 ps-5 leading-relaxed text-ink-700">
                {c.forWho.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.steps}</h2>
              <ol className="flex list-decimal flex-col gap-2 ps-5 leading-relaxed text-ink-700">
                {c.steps.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
              <p className="text-sm leading-relaxed text-ink-500">{l.price}</p>
            </div>
          </div>
        </section>

        <section className="px-5 pb-10 lg:px-8 lg:pb-16">
          <div className="mx-auto flex max-w-[1200px] items-center gap-4 rounded-lg bg-brand-50 p-4 lg:p-6">
            <Image src={doctor.img} alt={doctor.name} width={72} height={72} className="size-16 rounded-full object-cover lg:size-[72px]" />
            <div className="flex flex-col gap-1">
              <span className="text-sm text-ink-500">{page.doctorLeads ? l.doctorLeads : l.doctorSupervises}</span>
              <Link href={doctorHref(doctor.img, lang) ?? `${home === "/" ? "" : home}#doctors`} className="font-heading text-lg font-bold text-ink-900 underline-offset-4 hover:underline">
                {doctor.name}
              </Link>
              <span className="text-sm text-ink-700">{doctor.role}</span>
            </div>
          </div>
        </section>

        {cases.length > 0 && (
          <section className="px-5 pb-10 lg:px-8 lg:pb-16">
            <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
              <div className="flex items-end justify-between">
                <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.cases}</h2>
                <a href={casesHref} className="font-semibold">
                  {l.allCases}
                </a>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {cases.map((item) => (
                  <div key={item.before} className="bezel [--r:1.75rem]">
                    <div className="bezel-core overflow-hidden">
                      <BeforeAfterSlider
                        before={item.before}
                        after={item.after}
                        label={fill(t.cases.sliderLabel, item.t)}
                        beforeLabel={t.cases.before}
                        afterLabel={t.cases.after}
                        beforeAlt={fill(t.cases.beforeAlt, item.t)}
                        afterAlt={fill(t.cases.afterAlt, item.t)}
                        aspect={item.wide ? "aspect-[3/2]" : undefined}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {page.photos && (
          <section className="px-5 pb-10 lg:px-8 lg:pb-16">
            <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
              <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.photos}</h2>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {page.photos.map((p) => (
                  <figure key={p.src} className="flex flex-col gap-3">
                    <Image src={p.src} alt={p[lang]} width={p.w} height={p.h} sizes="(min-width: 1024px) 588px, 100vw" className="h-auto w-full rounded-[16px]" />
                    <figcaption className="text-sm leading-relaxed text-ink-700">{p[lang]}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {c.sections && (
          <section className="px-5 pb-10 lg:px-8 lg:pb-16">
            <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-2 lg:gap-14">
              {c.sections.map((s) => (
                <div key={s.h} className="flex flex-col gap-4">
                  <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{s.h}</h2>
                  {s.p && <p className="leading-relaxed text-ink-700">{s.p}</p>}
                  {s.items && (
                    <ul className="flex list-disc flex-col gap-2 ps-5 leading-relaxed text-ink-700">
                      {s.items.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="px-5 pb-10 lg:px-8 lg:pb-16">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4">
            <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.faq}</h2>
            <div className="flex flex-col divide-y divide-line rounded-lg border border-line">
              {c.faq.map((f) => (
                <details key={f.q} className="group px-4 py-4 lg:px-6">
                  <summary className="cursor-pointer font-semibold text-ink-900">{f.q}</summary>
                  <p className="pt-3 leading-relaxed text-ink-700">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-10 lg:px-8 lg:pb-16">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4">
            <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.related}</h2>
            <ul className="flex flex-wrap gap-3">
              {SERVICE_PAGES.filter((p) => p.slug !== page.slug).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`${ar ? "" : "/en"}/services/${p.slug}`}
                    className="inline-flex rounded-full border border-line px-4 py-2 font-semibold text-ink-900 hover:bg-brand-50"
                  >
                    {t.services.items[serviceItemIdx(p, lang)].t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 pb-12 lg:px-8 lg:pb-24">
          <div data-band className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 rounded-lg bg-brand-100 px-5 py-8 text-center lg:flex-row lg:px-14 lg:py-12 lg:text-start">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-[22px] leading-tight font-bold text-ink-900 lg:text-[30px]">{l.ctaTitle}</h2>
              <p className="text-ink-700">{l.ctaText}</p>
            </div>
            <TapLink
              href={bookHref}
              {...(ar ? {} : { target: "_blank", rel: "noopener" })}
              className="flex h-[52px] w-full items-center justify-center rounded-full bg-brand-500 px-8 font-semibold text-white hover:bg-brand-600 hover:text-white lg:w-auto"
            >
              {l.book}
            </TapLink>
          </div>
        </section>
      </main>
      <Footer t={t} />
      <MobileBar t={t} />
    </div>
  );
}
