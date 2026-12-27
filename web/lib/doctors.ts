// One page per doctor, so a search for "best dentist for X in Basra" (or an AI answer) has a
// page about the person, not only the clinic. `img` ties each page to the doctor in
// messages/*.json (name, role, photo) and to lib/certificates.ts. `services` are the service
// pages this doctor leads or supervises (lib/services.ts slugs).
// Only facts the site already states are used: no degrees, years or titles the clinic hasn't confirmed.

import type { Faq } from "@/lib/services";

type Copy = {
  title: string; // H1
  metaTitle: string; // <title>, short enough not to be cut off in results
  description: string; // meta description
  intro: string;
  focus: string[]; // what patients see this doctor for
  faq: Faq[];
};

export type DoctorPage = {
  slug: string; // URL: /doctors/<slug>
  img: string; // same as messages doctors.*.img
  services: string[];
  fullNames: { ar: string; en: string }; // verified public names, without changing display names
  ar: Copy;
  en: Copy;
};

export const DOCTOR_PAGES: DoctorPage[] = [
  {
    slug: "dr-khalid-al-attar",
    img: "/doctors/v2/dr-khalid.webp",
    fullNames: { ar: "خالد جمال العطار", en: "Khalid Jamal Al-Attar" },
    services: ["veneers", "dental-fillings", "zirconia-crowns", "root-canal", "pediatric-dentistry", "gbt-cleaning"],
    ar: {
      metaTitle: "د. خالد العطار، طبيب أسنان في البصرة | حشوات وتغليف",
      title: "د. خالد جمال العطار، طبيب أسنان في البصرة للحشوات التجميلية وتغليف الأسنان",
      description: "د. خالد جمال العطار، طبيب أسنان ومؤسس عيادات الدكتور خالد العطار في الجنينة، البصرة، ومسؤول قسم الحشوات التجميلية وتغليف الأسنان وابتسامة المشاهير.",
      intro: "د. خالد جمال العطار طبيب أسنان (B.D.S) ومؤسس عيادات الدكتور خالد العطار في الجنينة بالبصرة، ويشرف على فريق العيادة. هو مسؤول قسم الحشوات وتغليفات الأسنان، ويتابع بنفسه حالات الحشوات التجميلية والضوئية وتيجان الزركون وابتسامة المشاهير، ويشرف على علاج الجذور وعلاج أسنان الأطفال.",
      focus: ["الحشوات التجميلية والضوئية", "تغليف الأسنان وتيجان الزركون", "ابتسامة المشاهير", "علاج الجذور (بإشرافه)", "طب أسنان الأطفال (بإشرافه)"],
      faq: [
        { q: "وين يداوم د. خالد العطار؟", a: "في عيادات الدكتور خالد العطار، مجمع الأندلس الطبي مقابل جامع الگرناوي، الجنينة، البصرة. الدوام من السبت إلى الخميس، 3 إلى 9 مساءً، والجمعة عطلة." },
        { q: "شنو العلاجات اللي يسويها د. خالد؟", a: "الحشوات التجميلية والضوئية، وتغليف الأسنان وتيجان الزركون، وابتسامة المشاهير، ويشرف على علاج الجذور وأسنان الأطفال في العيادة." },
        { q: "شلون أحجز موعد عند د. خالد العطار؟", a: "تگدر تحجز من صفحة الحجز بالموقع أو بالواتساب أو بالاتصال على رقم العيادة، واذكر إنك تريد الموعد عند د. خالد." },
      ],
    },
    en: {
      metaTitle: "Dr. Khalid Al-Attar, Dentist in Basra | Fillings & Veneers",
      title: "Dr. Khalid Jamal Al-Attar, Dentist in Basra for Cosmetic Fillings and Veneers",
      description: "Dr. Khalid Jamal Al-Attar, dentist and founder of Dr. Khalid Al-Attar Clinics in Al-Jinaina, Basra, heads the clinic's fillings, veneers and smile makeover work.",
      intro: "Dr. Khalid Jamal Al-Attar is a dentist (B.D.S.) and the founder of Dr. Khalid Al-Attar Clinics in Al-Jinaina, Basra, where he leads the team. He heads the fillings and veneers department, treats cosmetic and composite fillings, zirconia crowns and smile makeovers himself, and supervises root canal treatment and children's dentistry.",
      focus: ["Cosmetic and composite fillings", "Veneers and zirconia crowns", "Smile makeovers", "Root canal treatment (supervised)", "Children's dentistry (supervised)"],
      faq: [
        { q: "Where does Dr. Khalid Al-Attar work?", a: "At Dr. Khalid Al-Attar Clinics, Al-Andalus Medical Complex, opposite Al-Garnawi Mosque, Al-Jinaina, Basra. Open Saturday to Thursday, 3 to 9 PM; closed on Friday." },
        { q: "What treatments does Dr. Khalid provide?", a: "Cosmetic and composite fillings, veneers and zirconia crowns and smile makeovers, and he supervises root canal treatment and children's dentistry at the clinic." },
        { q: "How do I book with Dr. Khalid Al-Attar?", a: "Book on the website, on WhatsApp or by calling the clinic, and say you'd like to see Dr. Khalid." },
      ],
    },
  },
  {
    slug: "dr-karrar-abdulhadi",
    img: "/doctors/v2/dr-karrar.webp",
    fullNames: { ar: "كرار عبد الهادي مجيد", en: "Karrar Abdulhadi Majeed" },
    services: ["orthodontics"],
    ar: {
      metaTitle: "د. كرار عبد الهادي | تقويم الأسنان في البصرة",
      title: "د. كرار عبد الهادي، طبيب أسنان ومسؤول قسم تقويم الأسنان في البصرة",
      description: "د. كرار عبد الهادي، طبيب أسنان ومسؤول قسم تقويم الأسنان في عيادات الدكتور خالد العطار، الجنينة، البصرة: التقويم الثابت والتقويم الشفاف.",
      intro: "د. كرار عبد الهادي مجيد طبيب أسنان ومسؤول قسم تقويم الأسنان في عيادات الدكتور خالد العطار في الجنينة بالبصرة. يتابع حالات التقويم الثابت والتقويم الشفاف من الفحص والأشعة إلى تركيب المثبت، وأكمل الدورة المهنية الشاملة في تقويم الأسنان لمدة سنتين ودورات في التقويم الشفاف.",
      focus: ["التقويم الثابت", "التقويم الشفاف", "ازدحام الأسنان والفراغات بينها", "مشاكل الإطباق", "تقويم الأطفال والمراهقين والبالغين"],
      faq: [
        { q: "وين يداوم د. كرار عبد الهادي؟", a: "في عيادات الدكتور خالد العطار، مجمع الأندلس الطبي مقابل جامع الگرناوي، الجنينة، البصرة. الدوام من السبت إلى الخميس، 3 إلى 9 مساءً، والجمعة عطلة." },
        { q: "هل يسوي د. كرار تقويم شفاف؟", a: "نعم، يتابع حالات التقويم الثابت والتقويم الشفاف، ويحدد النوع المناسب لحالتك بعد الفحص والأشعة." },
        { q: "شلون أحجز موعد عند د. كرار؟", a: "تگدر تحجز من صفحة الحجز بالموقع أو بالواتساب أو بالاتصال على رقم العيادة، واذكر إنك تريد موعد تقويم عند د. كرار." },
      ],
    },
    en: {
      metaTitle: "Dr. Karrar Abdulhadi, Orthodontics Dentist in Basra",
      title: "Dr. Karrar Abdulhadi, Dentist and Head of Orthodontics in Basra",
      description: "Dr. Karrar Abdulhadi, dentist and head of orthodontics at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra: fixed braces and clear aligners.",
      intro: "Dr. Karrar Abdulhadi Majeed is a dentist and the head of orthodontics at Dr. Khalid Al-Attar Clinics in Al-Jinaina, Basra. He treats fixed braces and clear aligner cases from the first exam and X-rays to the retainer, and has completed a two-year comprehensive orthodontics course and clear aligner training.",
      focus: ["Fixed braces", "Clear aligners", "Crowding and gaps", "Bite problems", "Braces for children, teens and adults"],
      faq: [
        { q: "Where does Dr. Karrar Abdulhadi work?", a: "At Dr. Khalid Al-Attar Clinics, Al-Andalus Medical Complex, opposite Al-Garnawi Mosque, Al-Jinaina, Basra. Open Saturday to Thursday, 3 to 9 PM; closed on Friday." },
        { q: "Does Dr. Karrar offer clear aligners?", a: "Yes. He treats both fixed braces and clear aligners and recommends the right one for you after the exam and X-rays." },
        { q: "How do I book with Dr. Karrar?", a: "Book on the website, on WhatsApp or by calling the clinic, and say you'd like an orthodontic visit with Dr. Karrar." },
      ],
    },
  },
  {
    slug: "dr-ali-al-aboudi",
    img: "/doctors/v2/dr-ali.webp",
    fullNames: { ar: "علي محمد العبودي", en: "Ali Mohammed Al Oboodi" },
    services: ["dental-implants", "tooth-extraction"],
    ar: {
      metaTitle: "د. علي العبودي | زراعة وقلع الأسنان في البصرة",
      title: "د. علي العبودي، طبيب أسنان ومسؤول قسمي زراعة الأسنان والقلع في البصرة",
      description: "د. علي العبودي، طبيب أسنان ومسؤول قسمي زراعة الأسنان والقلع في عيادات الدكتور خالد العطار، الجنينة، البصرة: زراعة سن واحد حتى زراعة الفك الكامل، وقلع الأسنان.",
      intro: "د. علي محمد العبودي طبيب أسنان ومسؤول قسمي زراعة الأسنان والقلع في عيادات الدكتور خالد العطار في الجنينة بالبصرة. يخطط للزراعة بأشعة ثلاثية الأبعاد داخل العيادة، من تعويض سن واحد إلى زراعة الفك الكامل، وتُصنع التيجان في مختبر العطار داخل العيادة.",
      focus: ["زراعة سن واحد أو عدة أسنان", "زراعة الفك الكامل", "بديل ثابت عن الطقم المتحرك", "التخطيط بأشعة ثلاثية الأبعاد", "إعادة تأهيل الفم والإطباق", "قلع الأسنان عند الحاجة"],
      faq: [
        { q: "وين يداوم د. علي العبودي؟", a: "في عيادات الدكتور خالد العطار، مجمع الأندلس الطبي مقابل جامع الگرناوي، الجنينة، البصرة. الدوام من السبت إلى الخميس، 3 إلى 9 مساءً، والجمعة عطلة." },
        { q: "هل الزراعة عند د. علي تحتاج أشعة؟", a: "نعم، يخطط لكل زراعة بأشعة ثلاثية الأبعاد داخل العيادة حتى يقيس العظم ويحدد مكان الزرعة." },
        { q: "شلون أحجز موعد عند د. علي العبودي؟", a: "تگدر تحجز من صفحة الحجز بالموقع أو بالواتساب أو بالاتصال على رقم العيادة، واذكر إنك تريد استشارة زراعة أو قلع عند د. علي." },
      ],
    },
    en: {
      metaTitle: "Dr. Ali Al-Aboudi, Implants & Extractions Dentist in Basra",
      title: "Dr. Ali Al-Aboudi, Dentist and Head of Dental Implants and Extractions in Basra",
      description: "Dr. Ali Al-Aboudi, dentist and head of dental implants and extractions at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra: single-tooth to full-arch implants, and tooth extraction.",
      intro: "Dr. Ali Mohammed Al Oboodi (Ali Al-Aboudi) is a dentist and the head of dental implants and extractions at Dr. Khalid Al-Attar Clinics in Al-Jinaina, Basra. He plans every implant with 3D X-rays in the clinic, from replacing a single tooth to a full arch, and the crowns are made in the Al-Attar lab on site.",
      focus: ["Single and multiple tooth implants", "Full-arch implants", "A fixed alternative to removable dentures", "Planning with 3D X-rays", "Full-mouth and bite rehabilitation", "Tooth extraction when indicated"],
      faq: [
        { q: "Where does Dr. Ali Al-Aboudi work?", a: "At Dr. Khalid Al-Attar Clinics, Al-Andalus Medical Complex, opposite Al-Garnawi Mosque, Al-Jinaina, Basra. Open Saturday to Thursday, 3 to 9 PM; closed on Friday." },
        { q: "Do implants with Dr. Ali need an X-ray?", a: "Yes. He plans every implant with a 3D X-ray in the clinic to measure the bone and place the implant." },
        { q: "How do I book with Dr. Ali Al-Aboudi?", a: "Book on the website, on WhatsApp or by calling the clinic, and say you'd like an implant or extraction consultation with Dr. Ali." },
      ],
    },
  },
];

export const doctorPageBySlug = (slug: string) => DOCTOR_PAGES.find((d) => d.slug === slug);
export const doctorPageByImg = (img: string) => DOCTOR_PAGES.find((d) => d.img === img);
export const doctorHref = (img: string, lang: "ar" | "en") => {
  const p = doctorPageByImg(img);
  return p ? `${lang === "en" ? "/en" : ""}/doctors/${p.slug}` : undefined;
};
