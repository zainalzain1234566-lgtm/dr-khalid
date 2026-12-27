import { isAr, type Messages } from "@/lib/i18n";
import { PHONE_DISPLAY, phoneHref } from "@/lib/site";
import Footer from "./Footer";
import Header from "./Header";
import MobileBar from "./MobileBar";

// Describes what the code does (app/api/book, app/api/review, components/Location). Update it when that changes.
const COPY = {
  ar: {
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: 28 كانون الأول 2026",
    intro: "توضح هذه الصفحة ما نجمعه من بياناتك في موقع عيادات الدكتور خالد العطار وكيف نستخدمه.",
    sections: [
      { h: "عند طلب موعد", p: "نأخذ اسمك ورقم هاتفك والطبيب والحالة والوقت الذي اخترته، وأي ملاحظة تكتبها. يصل الطلب إلى إدارة العيادة عبر تطبيق تيليگرام، ونستخدمه للتواصل معك بخصوص الموعد. لا تكتب في الملاحظة تفاصيل صحية لا تحتاجها لحجز الموعد." },
      { h: "عند كتابة تقييم", p: "نحفظ تقييمك والاسم إن كتبته والطبيب ونوع العلاج، وتُرسل نسخة إلى إدارة العيادة عبر تيليگرام. لا يظهر التقييم في الموقع إلا بعد موافقة العيادة." },
      { h: "صور الحالات", p: "ننشر صور قبل وبعد بموافقة المرضى. إذا كانت الصورة لك وتريد حذفها، تواصل معنا." },
      { h: "خدمات أخرى", p: "يعمل الموقع على خوادم Cloudflare، التي تعالج بيانات الاتصال مثل عنوان IP وتعطينا إحصاءات عامة عن الزيارات. خريطة الموقع من Google، وروابط واتساب وإنستغرام تنقلك إلى تلك الخدمات، ولكل منها سياسة خصوصية خاصة بها." },
      { h: "ما يُحفظ في متصفحك", p: "يحفظ الموقع اختيارك للون التصميم في متصفحك فقط. لا نضع إعلانات في الموقع ولا نبيع بياناتك." },
    ],
    contactH: "لطلب نسخة من بياناتك أو تعديلها أو حذفها",
    contactP: "اتصل بالعيادة على",
  },
  en: {
    title: "Privacy policy",
    updated: "Last updated: 28 December 2026",
    intro: "This page explains what the Dr. Khalid Al-Attar Clinics website collects about you and how we use it.",
    sections: [
      { h: "When you request a visit", p: "The booking form (in Arabic) takes your name, phone number, chosen dentist, reason and time, and any note you write. The request reaches the clinic's management through the Telegram app, and we use it to contact you about the visit. Please don't include health details that aren't needed for booking." },
      { h: "When you write a review", p: "We store your review, your name if you give it, the dentist and the treatment, and send a copy to the clinic's management through Telegram. A review appears on the site only after the clinic approves it." },
      { h: "Case photos", p: "We publish before and after photos with patients' consent. If a photo is of you and you want it removed, contact us." },
      { h: "Other services", p: "The site runs on Cloudflare, which processes connection data such as your IP address and gives us general visit statistics. The map comes from Google, and WhatsApp and Instagram links take you to those services. Each has its own privacy policy." },
      { h: "What stays in your browser", p: "The site saves your colour theme choice in your browser only. We don't show ads or sell your data." },
    ],
    contactH: "To get a copy of your data, correct it or delete it",
    contactP: "Call the clinic on",
  },
};

export const privacyMeta = {
  ar: { title: "سياسة الخصوصية | عيادات الدكتور خالد العطار", description: "ما تجمعه عيادات الدكتور خالد العطار من بيانات في الموقع عند الحجز أو كتابة تقييم، وكيف تستخدمها وتحذفها." },
  en: { title: "Privacy policy | Dr. Khalid Al-Attar Clinics", description: "What the Dr. Khalid Al-Attar Clinics website collects when you book or write a review, how it is used and how to have it deleted." },
};

export default function Privacy({ t }: { t: Messages }) {
  const c = COPY[isAr(t) ? "ar" : "en"];
  const h2 = "font-heading text-[20px] font-bold text-ink-900 lg:text-[24px]";
  return (
    <div className="themed overflow-x-clip pb-[84px] lg:pb-0">
      <Header t={t} langHref={isAr(t) ? "/en/privacy" : "/privacy"} />
      <main className="mx-auto flex max-w-[760px] flex-col gap-8 px-5 py-10 leading-[1.8] text-ink-700 lg:py-16">
        <div className="flex flex-col gap-3">
          <h1 className="font-heading text-[28px] leading-tight font-bold text-ink-900 lg:text-[40px]">{c.title}</h1>
          <p>{c.intro}</p>
          <p className="text-sm text-ink-500">{c.updated}</p>
        </div>
        {c.sections.map((s) => (
          <section key={s.h} className="flex flex-col gap-2">
            <h2 className={h2}>{s.h}</h2>
            <p>{s.p}</p>
          </section>
        ))}
        <section className="flex flex-col gap-2">
          <h2 className={h2}>{c.contactH}</h2>
          <p>
            {c.contactP}{" "}
            <a href={phoneHref} dir="ltr" className="font-semibold">
              {PHONE_DISPLAY}
            </a>
          </p>
        </section>
      </main>
      <Footer t={t} />
      <MobileBar t={t} />
    </div>
  );
}
