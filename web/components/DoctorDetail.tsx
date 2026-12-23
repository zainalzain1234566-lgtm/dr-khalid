import Image from "next/image";
import Link from "next/link";
import { certificates, slugOf } from "@/lib/certificates";
import { DOCTOR_PAGES, type DoctorPage } from "@/lib/doctors";
import { isAr, type Messages } from "@/lib/i18n";
import { CLINIC_ID, doctorId, jsonLdHtml } from "@/lib/schema";
import { servicePageBySlug } from "@/lib/services";
import { SITE_URL, whatsappHref } from "@/lib/site";
import Footer from "./Footer";
import Header from "./Header";
import MobileBar from "./MobileBar";
import TapLink from "./motion/TapLink";
import { Eyebrow } from "./ui";

const L = {
  ar: {
    home: "الرئيسية",
    doctors: "أطباؤنا",
    focus: "يراجعه المرضى من أجل",
    treatments: "صفحات العلاج",
    certs: "الشهادات والدورات",
    allCerts: "عرض الشهادات ←",
    faq: "أسئلة شائعة",
    others: "أطباء آخرون في العيادة",
    ctaTitle: "احجز موعد",
    ctaText: "اذكر اسم الطبيب عند الحجز ونرتب موعدك عنده.",
    book: "احجز موعد",
    where: "عيادات الدكتور خالد العطار، مجمع الأندلس الطبي، مقابل جامع الگرناوي، الجنينة، البصرة",
  },
  en: {
    home: "Home",
    doctors: "Our doctors",
    focus: "Patients see this doctor for",
    treatments: "Treatment pages",
    certs: "Certificates and courses",
    allCerts: "See certificates →",
    faq: "Common questions",
    others: "Other doctors at the clinic",
    ctaTitle: "Book a visit",
    ctaText: "Mention the doctor's name when you book and we'll schedule you with them.",
    book: "Book a visit",
    where: "Dr. Khalid Al-Attar Clinics, Al-Andalus Medical Complex, opposite Al-Garnawi Mosque, Al-Jinaina, Basra",
  },
};

const people = (t: Messages) => [t.doctors.lead, ...t.doctors.team];

export default function DoctorDetail({ t, page }: { t: Messages; page: DoctorPage }) {
  const ar = isAr(t);
  const lang = ar ? "ar" : "en";
  const c = page[lang];
  const l = L[lang];
  const doctor = people(t).find((d) => d.img === page.img)!;
  const certs = certificates[slugOf(page.img)] ?? [];
  const home = ar ? "/" : "/en";
  const base = ar ? "" : "/en";
  const path = `${base}/doctors/${page.slug}`;
  const bookHref = ar ? "/book" : whatsappHref;
  const services = page.services.map(servicePageBySlug).filter((s): s is NonNullable<typeof s> => !!s);

  // The page's own Person entry carries the same @id as the one in the layout's clinic graph,
  // so search engines merge them; this one adds the page URL, what the doctor treats and the courses.
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}${path}#page`,
        url: `${SITE_URL}${path}`,
        name: c.title,
        description: c.description,
        inLanguage: lang,
        mainEntity: { "@id": doctorId(page.img) },
      },
      {
        "@type": "Person",
        "@id": doctorId(page.img),
        name: doctor.name,
        alternateName: [page.fullNames.ar, page.fullNames.en],
        jobTitle: doctor.role,
        description: c.intro,
        url: `${SITE_URL}${path}`,
        image: `${SITE_URL}${page.img}`,
        knowsAbout: c.focus,
        worksFor: { "@id": CLINIC_ID },
        address: {
          "@type": "PostalAddress",
          streetAddress: t.location.address,
          addressLocality: ar ? "البصرة" : "Basra",
          addressCountry: "IQ",
        },
        hasCredential: certs.filter((x) => /دورة|تدريب|إجازة/.test(x.title)).map((x) => ({
          "@type": "EducationalOccupationalCredential",
          name: x.title,
          credentialCategory: x.title.includes("إجازة") ? "Professional licence" : "Continuing education",
          recognizedBy: { "@type": "Organization", name: x.issuer },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: l.home, item: `${SITE_URL}${home}` },
          { "@type": "ListItem", position: 2, name: l.doctors, item: `${SITE_URL}${base}/#doctors` },
          { "@type": "ListItem", position: 3, name: doctor.name, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  };

  return (
    <div className="themed overflow-x-clip pb-[84px] lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(ld) }} />
      <Header t={t} langHref={`${ar ? "/en" : ""}/doctors/${page.slug}`} />
      <main>
        <nav aria-label={ar ? "مسار التنقل" : "Breadcrumb"} className="mx-auto flex max-w-[1200px] flex-wrap gap-2 px-5 py-3.5 text-sm text-ink-500 lg:px-8 lg:pt-2 lg:pb-5">
          <Link href={home}>{l.home}</Link>
          <span>{ar ? "←" : "→"}</span>
          <a href={`${base}/#doctors`}>{l.doctors}</a>
          <span>{ar ? "←" : "→"}</span>
          <span className="font-semibold text-ink-900">{doctor.name}</span>
        </nav>

        <section id="top" data-band className="bg-brand-50 px-5 py-8 lg:px-8 lg:py-14">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-12">
            <Image
              src={page.img}
              alt={doctor.name}
              width={960}
              height={1400}
              sizes="(min-width: 1024px) 280px, 200px"
              priority
              className="h-[280px] w-[200px] rounded-lg bg-brand-100 object-cover object-top lg:h-[380px] lg:w-[280px]"
            />
            <div className="flex flex-col gap-4">
              <Eyebrow>{l.doctors}</Eyebrow>
              <h1 className="font-heading text-[26px] leading-tight font-bold text-ink-900 lg:text-[38px]">{c.title}</h1>
              <p className="text-[15px] font-semibold text-ink-700">{doctor.role}</p>
              <p className="max-w-[65ch] text-[17px] leading-[1.8] text-ink-700">{c.intro}</p>
              <p className="text-sm text-ink-500">{l.where}</p>
            </div>
          </div>
        </section>

        <section className="px-5 py-10 lg:px-8 lg:py-16">
          <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.focus}</h2>
              <ul className="flex list-disc flex-col gap-2 ps-5 leading-relaxed text-ink-700">
                {c.focus.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.treatments}</h2>
              <ul className="flex flex-wrap gap-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`${base}/services/${s.slug}`} className="inline-flex rounded-full border border-line px-4 py-2 font-semibold text-ink-900 hover:bg-brand-50">
                      {s[lang].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {certs.length > 0 && (
          <section className="px-5 pb-10 lg:px-8 lg:pb-16">
            <div className="mx-auto flex max-w-[1200px] flex-col gap-4">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.certs}</h2>
                {ar && (
                  <Link href={`/certificates?d=${slugOf(page.img)}`} className="font-semibold">
                    {l.allCerts}
                  </Link>
                )}
              </div>
              <ul className="flex flex-col divide-y divide-line rounded-lg border border-line">
                {certs.map((x) => (
                  <li key={x.src} className="flex flex-col gap-0.5 px-4 py-3 lg:px-6">
                    <b className="text-ink-900">{x.title}</b>
                    <span className="text-sm text-ink-500">
                      {x.issuer}
                      {x.year ? ` · ${x.year}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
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
            <h2 className="font-heading text-[22px] font-bold text-ink-900 lg:text-[28px]">{l.others}</h2>
            <ul className="flex flex-wrap gap-3">
              {DOCTOR_PAGES.filter((p) => p.slug !== page.slug).map((p) => (
                <li key={p.slug}>
                  <Link href={`${base}/doctors/${p.slug}`} className="inline-flex rounded-full border border-line px-4 py-2 font-semibold text-ink-900 hover:bg-brand-50">
                    {people(t).find((d) => d.img === p.img)?.name}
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
