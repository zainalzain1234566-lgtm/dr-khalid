import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileBar from "@/components/MobileBar";
import t from "@/messages/ar.json";
import { certificates, slugOf } from "@/lib/certificates";
import CertificatesGallery from "./CertificatesGallery";

export const metadata: Metadata = pageMeta({
  title: "شهادات الأطباء — عيادات الدكتور خالد العطار",
  description: "شهادات ودورات د. خالد العطار ود. كرار عبد الهادي ود. علي العبودي من مؤتمرات ودورات داخل العراق وخارجه.",
  path: "/certificates",
});

const doctors = [t.doctors.lead, ...t.doctors.team].map((d) => {
  const slug = slugOf(d.img);
  return { slug, name: d.name, role: d.role, img: d.img, certs: certificates[slug] ?? [] };
});

// Deep link from the doctors section: /certificates?d=dr-karrar (read in CertificatesGallery)
export default function CertificatesPage() {
  return (
    <div className="themed overflow-x-clip pb-[84px] lg:pb-0">
      <Header />
      <main>
        <CertificatesGallery doctors={doctors} />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}
