import type { Messages } from "@/lib/i18n";
import { doctorHref, doctorPageByImg } from "@/lib/doctors";
import { INSTAGRAM_URL, MAPS_URL, SITE_URL } from "@/lib/site";

// schema.org data for search engines and AI answer engines (Google, Bing/ChatGPT, Perplexity).
// Built from the same messages the page renders, so the two never drift apart.

const PHONE = "+9647733900003";

// Pin of the clinic's Google Maps listing. Re-check if the listing pin is moved.
const GEO = { latitude: 30.5411409, longitude: 47.797249 };

// Saturday to Thursday, 3 PM to 9 PM. Friday is closed, so it is left out.
// (Closed days are simply not listed in openingHoursSpecification.)
const OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "15:00",
    closes: "21:00",
  },
];

export const CLINIC_ID = `${SITE_URL}/#clinic`;

// The site's own name. Google uses WebSite.name (and alternateName) on the homepage for the
// site name it shows above the link in search results. One name for the whole domain, so the
// Arabic name is used on both language versions.
export const SITE_NAME = "عيادات الدكتور خالد العطار لتقويم وزراعة الأسنان";
const SITE_ALT_NAMES = ["عيادات الدكتور خالد العطار", "Dr. Khalid Al-Attar Clinics"];

export function clinicJsonLd(t: Messages, lang: "ar" | "en") {
  const pageUrl = lang === "ar" ? SITE_URL : `${SITE_URL}/en`;
  const doctors = [t.doctors.lead, ...t.doctors.team];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_ALT_NAMES,
        inLanguage: ["ar", "en"],
        publisher: { "@id": CLINIC_ID },
      },
      {
        "@type": "Dentist",
        "@id": CLINIC_ID,
        name: lang === "ar" ? `${t.header.clinicName} ${t.header.clinicTagline}` : `${t.header.clinicName}, ${t.header.clinicTagline}`,
        alternateName: ["عيادات الدكتور خالد العطار", "Dr. Khalid Al-Attar Clinics", "Dr. Khalid Al-Attar Dental Clinics"],
        description: t.meta.description,
        url: pageUrl,
        logo: `${SITE_URL}/logo.webp`,
        image: `${SITE_URL}/clinic/01.webp`,
        telephone: PHONE,
        address: {
          "@type": "PostalAddress",
          streetAddress: t.location.address,
          addressLocality: lang === "ar" ? "البصرة" : "Basra",
          addressRegion: lang === "ar" ? "محافظة البصرة" : "Basra Governorate",
          addressCountry: "IQ",
        },
        geo: { "@type": "GeoCoordinates", ...GEO },
        hasMap: MAPS_URL,
        openingHoursSpecification: OPENING_HOURS,
        areaServed: { "@type": "City", name: lang === "ar" ? "البصرة" : "Basra" },
        medicalSpecialty: "Dentistry",
        availableService: t.services.items.map((s) => ({
          "@type": "MedicalProcedure",
          name: s.t,
          description: s.d,
        })),
        employee: doctors.map((d) => ({ "@id": `${SITE_URL}/#${doctorSlug(d.img)}` })),
        sameAs: [INSTAGRAM_URL],
      },
      ...doctors.map((d) => ({
        "@type": "Person",
        "@id": `${SITE_URL}/#${doctorSlug(d.img)}`,
        name: d.name,
        alternateName: Object.values(doctorPageByImg(d.img)?.fullNames ?? {}),
        jobTitle: d.role,
        ...(doctorHref(d.img, lang) ? { url: `${SITE_URL}${doctorHref(d.img, lang)}` } : {}),
        image: `${SITE_URL}${d.img}`,
        worksFor: { "@id": CLINIC_ID },
        address: { "@type": "PostalAddress", addressLocality: lang === "ar" ? "البصرة" : "Basra", addressCountry: "IQ" },
      })),
    ],
  };
}

// "/doctors/v2/dr-khalid.webp" -> "dr-khalid": stable across languages.
export const doctorId = (img: string) => `${SITE_URL}/#${doctorSlug(img)}`;
function doctorSlug(img: string) {
  return img.split("/").pop()!.replace(/\.\w+$/, "");
}

// JSON for a <script type="application/ld+json">, with "<" escaped so text can't close the tag.
export const jsonLdHtml = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

type ServiceLd = {
  url: string;
  name: string;
  description: string;
  faq: { q: string; a: string }[];
  crumbs: { name: string; url: string }[];
};

// A service page: the page, the procedure it is about, its FAQ and breadcrumbs.
export function serviceJsonLd(s: ServiceLd) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${s.url}#page`,
        url: s.url,
        name: s.name,
        description: s.description,
        about: { "@id": `${s.url}#procedure` },
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${s.url}#procedure`,
        name: s.name,
        description: s.description,
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: s.crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
      },
    ],
  };
}
