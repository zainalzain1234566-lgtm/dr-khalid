export const PHONE_DISPLAY = "0773 390 0003";
const PHONE_E164 = "+9647733900003";

export const INSTAGRAM_HANDLE = "@dr.khalid_al_attar";
export const INSTAGRAM_URL = "https://www.instagram.com/dr.khalid_al_attar/";

// WhatsApp Business short link (carries its own prefilled message).
export const whatsappHref = "https://api.whatsapp.com/message/MXKLCGGYRDMHP1?autoload=1&app_absent=0";

export const MAPS_URL = "https://www.google.com/maps?cid=16796132337394942009";
export const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJRwM-WACZxD8ROYDgAl_ZF-k";
export const MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent("العيادة الدكتور خالد العطار البصرة")}&output=embed`;
export const phoneHref = `tel:${PHONE_E164}`;

// Public domain; set NEXT_PUBLIC_SITE_URL in production env.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dr-khalidalattar.com";

// Telegram accounts that control the bot and receive booking/review alerts: owner plus extra admins.
export const telegramAdmins = () => [String(process.env.TELEGRAM_OWNER_ID), "658242822"];

// Uploaded photos are served by a route, not static assets, so next/image can't resize them itself:
// app/files/[...key] does, at these widths only (lib/uploadLoader.ts picks one).
export const isUploaded = (src: string) => src.startsWith("/files/");
export const UPLOAD_WIDTHS = [480, 828, 1200];

// Coral is the default (set on <html> by the layouts). Drops it before paint if the visitor
// picked the original theme via ThemeToggle (saved as ""), avoiding a flash.
export const themeScript = `try{if(localStorage.getItem("theme")==="")delete document.documentElement.dataset.theme}catch(e){}`;
