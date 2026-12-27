// One page per main service, so search engines and AI answers have a page to quote for each
// treatment. `idx` is the service's position in messages.services.items (same in ar and en
// unless enIdx is set). `doctor` names who leads it: "lead" or an index into doctors.team.
// Prices and exact durations are left out on purpose until the clinic confirms them; pages list what affects the price instead.

export type Faq = { q: string; a: string };
// Extra headed blocks: comparisons, aftercare, what affects the price. General dental information; a dentist at the clinic should review changes.
type Section = { h: string; p?: string; items?: string[] };
type Copy = {
  title: string; // H1, and <title> unless metaTitle is set
  metaTitle?: string;
  description: string; // meta description
  intro: string;
  forWho: string[];
  steps: string[];
  sections?: Section[];
  faq: Faq[];
};
// Single photos that are not a before/after pair, e.g. a treatment still in progress.
type Photo = { src: string; w: number; h: number; ar: string; en: string };
export type ServicePage = {
  slug: string;
  idx: number;
  alignersEnIdx?: number; // en.json also lists "Clear aligners" on its own; its card opens this page
  procedure?: { ar: string; en: string }; // name for structured data, when the services item isn't the treatment itself
  enIdx?: number; // when the service sits at another position in en.json (en has an extra item)
  doctor: "lead" | number;
  doctorLeads: boolean; // true: "doctor in charge"; false: "under the supervision of"
  caseIdx?: number; // services.items position its cases are tagged with, when it isn't `idx` (same in ar and en)
  photos?: Photo[];
  ar: Copy;
  en: Copy;
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "orthodontics",
    idx: 0,
    alignersEnIdx: 8,
    photos: [
      { src: "/services/marpe-fitted.webp", w: 1334, h: 860, ar: "توسيع الفك العلوي بجهاز MARPE: أثناء تركيب الجهاز.", en: "Upper jaw expansion with a MARPE device: while the device is being fitted." },
      { src: "/services/marpe-one-month.webp", w: 1334, h: 860, ar: "الحالة نفسها بعد شهر من التوسيع. العلاج مستمر وهذه ليست النتيجة النهائية.", en: "The same case after one month of expansion. Treatment is ongoing; this is not the final result." },
    ],
    doctor: 0,
    doctorLeads: true,
    ar: {
      title: "تقويم الأسنان في البصرة، الجنينة",
      description: "تقويم الأسنان الثابت لتصحيح الإطباق وترتيب الأسنان في عيادات الدكتور خالد العطار، الجنينة، البصرة. فحص وأشعة داخل العيادة وخطة علاج واضحة.",
      intro: "تقويم الأسنان الثابت يصحح ازدحام الأسنان والفراغات بينها ومشاكل الإطباق، فيحسن شكل الابتسامة ويسهّل تنظيف الأسنان ويخفف الضغط على المفصل. نبدأ بفحص وأشعة داخل العيادة، ثم نشرح لك خطة العلاج ومدتها المتوقعة قبل أي خطوة.",
      forWho: ["ازدحام الأسنان أو تراكبها", "الفراغات بين الأسنان", "بروز الأسنان الأمامية أو تراجعها", "مشاكل الإطباق والعضة المفتوحة أو العميقة", "الأطفال والمراهقون والبالغون"],
      steps: ["فحص سريري وأشعة للفك والأسنان", "شرح خطة العلاج ومدتها المتوقعة", "تركيب التقويم الثابت", "مراجعات دورية لتعديل التقويم", "إزالة التقويم وتركيب المثبت للحفاظ على النتيجة"],
      sections: [
        { h: "التقويم الشفاف", p: "التقويم الشفاف قوالب شفافة متحركة تُصنع على مقاس أسنانك وتُبدَّل على مراحل. تُرفع عند الأكل وتنظيف الأسنان، وتحتاج إلى التزام بلبسها أغلب اليوم. لا يناسب كل الحالات، ويقرر د. كرار بينه وبين التقويم الثابت بعد الفحص والأشعة." },
        { h: "العناية بالأسنان أثناء التقويم", items: ["نظف أسنانك بعد كل وجبة، ومع التقويم الثابت استعمل فرشاة صغيرة بين الأسلاك", "تجنب الأطعمة القاسية واللاصقة مع التقويم الثابت", "التزم بمواعيد المراجعة حتى لا تطول مدة العلاج", "البس المثبت بعد إزالة التقويم كما يوصي الطبيب، لأن الأسنان قد ترجع من دونه"] },
        { h: "ما الذي يحدد سعر التقويم؟", p: "نعطيك السعر بعد الفحص، لأن كل حالة تختلف. أهم ما يؤثر عليه:", items: ["نوع التقويم: ثابت عادي أو Damon Ultima أو شفاف", "صعوبة الحالة ومدة العلاج المتوقعة", "الحاجة إلى أجهزة إضافية مثل MARPE أو إلى قلع أسنان"] },
      ],
      faq: [
        { q: "كم تستغرق مدة تقويم الأسنان؟", a: "تختلف حسب الحالة، وأغلب الحالات تحتاج بين سنة وسنتين تقريباً. نحدد المدة المتوقعة لحالتك بعد الفحص والأشعة." },
        { q: "هل التقويم مؤلم؟", a: "يشعر أغلب المرضى بضغط خفيف أو ألم بسيط لأيام قليلة بعد التركيب وبعد كل تعديل، ويزول تدريجياً." },
        { q: "هل يناسب التقويم الكبار؟", a: "نعم، التقويم ممكن في أي عمر ما دامت اللثة والعظم بحالة جيدة." },
        { q: "ما الفرق بين التقويم العادي وتقويم Damon Ultima؟", a: "كلاهما تقويم ثابت. في Damon Ultima يثبت السلك داخل الحاصرة نفسها من دون الربلات المطاطية التي تتبدل في مراجعات التقويم العادي. التقويم العادي يبقى خياراً جيداً لكثير من الحالات، والطبيب يحدد الأنسب لك بعد الفحص والأشعة." },
        { q: "ما هو توسيع الفك العلوي بجهاز MARPE؟", a: "جهاز يثبت على سقف الفم بمساعدة براغٍ صغيرة مؤقتة، ويوسع الفك العلوي الضيق تدريجياً للمساعدة في تحسين الإطباق ضمن خطة التقويم. لا يناسب كل الحالات، ويقرر طبيب التقويم ذلك بعد الفحص والأشعة." },
      ],
    },
    en: {
      title: "Orthodontics in Al-Jinaina, Basra",
      description: "Fixed braces to correct the bite and align teeth at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra. In-clinic X-rays and a clear treatment plan.",
      intro: "Fixed braces correct crowding, gaps and bite problems, which improves the smile, makes teeth easier to clean and reduces strain on the jaw. We start with an exam and X-rays in the clinic, then explain your plan and its expected length before any step.",
      forWho: ["Crowded or overlapping teeth", "Gaps between teeth", "Protruding or receding front teeth", "Open bite, deep bite and other bite problems", "Children, teens and adults"],
      steps: ["Clinical exam and X-rays", "Treatment plan and expected length explained", "Fitting the fixed braces", "Regular adjustment visits", "Removing the braces and fitting a retainer to keep the result"],
      sections: [
        { h: "Clear aligners", p: "Clear aligners are removable transparent trays made to fit your teeth and changed in stages. You take them out to eat and brush, and need to wear them most of the day. They don't suit every case; Dr. Karrar decides between aligners and fixed braces after the exam and X-rays." },
        { h: "Looking after your teeth during treatment", items: ["Brush after every meal; with fixed braces, use a small brush between the wires", "Avoid hard and sticky foods with fixed braces", "Keep your review visits so treatment doesn't take longer", "Wear the retainer afterwards as advised, because teeth can move back without it"] },
        { h: "What affects the price?", p: "We give you the price after the exam, because every case differs. The main factors are:", items: ["The type: regular fixed braces, Damon Ultima or clear aligners", "How complex the case is and how long it should take", "Whether extra devices such as MARPE, or extractions, are needed"] },
      ],
      faq: [
        { q: "How long does orthodontic treatment take?", a: "It depends on the case; most take roughly one to two years. We give your expected length after the exam and X-rays." },
        { q: "Do braces hurt?", a: "Most patients feel mild pressure or soreness for a few days after fitting and after each adjustment, which fades on its own." },
        { q: "Can adults get braces?", a: "Yes. Braces work at any age as long as the gums and bone are healthy." },
        { q: "What's the difference between regular braces and Damon Ultima?", a: "Both are fixed braces. With Damon Ultima the wire is held inside the bracket itself, without the elastic ties that are changed at regular braces visits. Regular braces remain a good choice for many cases; the dentist recommends the right one after the exam and X-rays." },
        { q: "What is upper jaw expansion with MARPE?", a: "A device fixed to the roof of the mouth with the help of small temporary screws. It gradually widens a narrow upper jaw to help improve the bite as part of the orthodontic plan. It isn't right for every case; the orthodontic dentist decides after the exam and X-rays." },
      ],
    },
  },
  {
    slug: "dental-implants",
    idx: 1,
    doctor: 1,
    doctorLeads: true,
    ar: {
      title: "زراعة الأسنان في البصرة، الجنينة",
      description: "زراعة الأسنان لتعويض سن واحد أو عدة أسنان حتى زراعة الفك الكامل، في عيادات الدكتور خالد العطار، الجنينة، البصرة، مع أشعة ثلاثية الأبعاد ومختبر داخلي.",
      intro: "زراعة الأسنان تعوّض السن المفقود بزرعة ثابتة في عظم الفك تُركّب عليها تاج يشبه السن الطبيعي، من سن واحد إلى زراعة الفك الكامل. نخطط للزراعة بأشعة ثلاثية الأبعاد داخل العيادة، وتُصنع التيجان في مختبر العطار داخل العيادة.",
      forWho: ["فقدان سن واحد أو أكثر", "فقدان كل أسنان الفك", "من يريد بديلاً ثابتاً عن الطقم المتحرك", "من تكون حالة العظم واللثة عنده مناسبة بعد الفحص"],
      steps: ["فحص وأشعة ثلاثية الأبعاد لقياس العظم", "خطة علاج تحدد عدد الزرعات ومكانها", "وضع الزرعة في الفك", "فترة التحام الزرعة بالعظم", "تركيب التاج أو الجسر المصنوع في مختبر العيادة"],
      sections: [
        { h: "زرعة أم جسر؟", p: "الزرعة تعوّض السن المفقود من دون الاعتماد على الأسنان المجاورة، لكنها تحتاج عظماً كافياً ووقتاً للالتحام. الجسر أسرع عادةً، لكنه يحتاج تحضير الأسنان على جانبي الفراغ. يشرح لك الطبيب الأنسب بعد الفحص والأشعة." },
        { h: "قبل الزراعة: ماذا تخبر الطبيب؟", items: ["الأمراض المزمنة مثل السكري، ومدى انتظامها", "الأدوية التي تأخذها، خصوصاً مميعات الدم وأدوية هشاشة العظام", "التدخين، لأنه يزيد احتمال فشل الزرعة", "أي التهاب في اللثة أو علاج سابق في الفك"] },
        { h: "ما الذي يحدد سعر زراعة الأسنان؟", p: "نعطيك السعر بعد الفحص، لأن كل حالة تختلف. أهم ما يؤثر عليه:", items: ["عدد الزرعات المطلوبة", "حالة العظم والحاجة إلى إجراءات إضافية قبل الزراعة", "نوع التاج أو الجسر فوق الزرعة"] },
      ],
      faq: [
        { q: "كم تستغرق زراعة الأسنان؟", a: "وضع الزرعة نفسه جلسة واحدة، وبعدها تحتاج الزرعة عادةً بضعة أشهر لتلتحم بالعظم قبل تركيب التاج النهائي. نحدد المدة لحالتك بعد الأشعة." },
        { q: "هل الزراعة مؤلمة؟", a: "تتم تحت تخدير موضعي، وأغلب المرضى يشعرون بانزعاج بسيط لأيام قليلة بعدها يخف بالمسكنات العادية." },
        { q: "هل تناسب الزراعة الجميع؟", a: "تعتمد على كمية العظم وصحة اللثة والحالة الصحية العامة، لذلك نحددها بعد الفحص والأشعة ثلاثية الأبعاد." },
        { q: "هل يمكن قلع السن وزراعته في الجلسة نفسها؟", a: "في الحالات المناسبة يمكن وضع الزرعة مباشرة بعد القلع، وهذا قد يقلل مدة العلاج ويساعد في الحفاظ على العظم وشكل اللثة. القرار يعتمد على الفحص والأشعة وحالة العظم، لأن الزراعة الفورية لا تناسب كل الحالات." },
        { q: "كيف أنظف أسناني بعد الزراعة؟", a: "نظف حول الزرعة بلطف كل يوم، لأن النظافة اليومية تحافظ على الزرعة واللثة المحيطة بها. في فترة التعافي الأولى التزم بتعليمات الطبيب، فهو يحدد لك متى تبدأ التفريش في مكان الزراعة وكيف." },
      ],
    },
    en: {
      title: "Dental Implants in Al-Jinaina, Basra",
      description: "Dental implants to replace one tooth, several teeth or a full arch at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra, with 3D X-rays and an in-house lab.",
      intro: "A dental implant replaces a missing tooth with a fixed post in the jawbone that carries a natural-looking crown, from a single tooth to a full arch. We plan implants with 3D X-rays in the clinic, and the crowns are made in the Al-Attar lab on site.",
      forWho: ["One or more missing teeth", "A fully toothless jaw", "Anyone who wants a fixed alternative to removable dentures", "Patients whose bone and gums are suitable after the exam"],
      steps: ["Exam and 3D X-ray to measure the bone", "Plan for the number and position of implants", "Placing the implant", "Healing time while the implant bonds with the bone", "Fitting the crown or bridge made in the clinic's lab"],
      sections: [
        { h: "Implant or bridge?", p: "An implant replaces the missing tooth without relying on the teeth beside it, but needs enough bone and time to heal. A bridge is usually quicker, but the teeth on either side have to be prepared. The dentist explains which suits you after the exam and X-rays." },
        { h: "What to tell the dentist first", items: ["Long-term conditions such as diabetes, and how well controlled they are", "Medicines you take, especially blood thinners and osteoporosis drugs", "Smoking, because it raises the risk of an implant failing", "Any gum disease or earlier jaw treatment"] },
        { h: "What affects the price?", p: "We give you the price after the exam, because every case differs. The main factors are:", items: ["How many implants you need", "The condition of the bone and whether other procedures are needed first", "The type of crown or bridge on top"] },
      ],
      faq: [
        { q: "How long do dental implants take?", a: "Placing the implant takes one visit; the implant then usually needs a few months to bond with the bone before the final crown. We give your timeline after the X-rays." },
        { q: "Do implants hurt?", a: "The procedure is done under local anaesthetic. Most patients feel mild discomfort for a few days, eased by ordinary painkillers." },
        { q: "Are implants right for everyone?", a: "It depends on bone volume, gum health and general health, so we decide after the exam and 3D X-ray." },
        { q: "Can a tooth be extracted and replaced with an implant in the same visit?", a: "In suitable cases the implant can be placed right after the extraction, which may shorten treatment and help preserve the bone and gum shape. It depends on the exam, X-rays and bone condition; immediate implants aren't right for every case." },
        { q: "How do I clean my teeth after an implant?", a: "Clean gently around the implant every day, because daily cleaning protects the implant and the gum around it. During early healing follow the dentist's instructions, including when and how to start brushing the implant area." },
      ],
    },
  },
  {
    slug: "dental-fillings",
    idx: 3,
    doctor: "lead",
    doctorLeads: true,
    ar: {
      metaTitle: "حشوات الأسنان التجميلية (الضوئية) في البصرة | عيادات الدكتور خالد العطار",
      title: "حشوات الأسنان التجميلية (الحشوة الضوئية) في البصرة، الجنينة",
      description: "حشوة الأسنان التجميلية بلون السن الطبيعي (حشوة ضوئية) لعلاج التسوس والكسور البسيطة وتبديل الحشوات القديمة، في عيادات الدكتور خالد العطار، الجنينة، البصرة.",
      intro: "حشوة الأسنان تعالج التسوس أو الكسر البسيط في السن: نزيل الجزء المتسوس وننظف السن، ثم نملأ مكانه بحشوة تجميلية بلون السن الطبيعي، وتُسمى أيضاً الحشوة الضوئية أو حشوة الكومبوزيت. بهذا يرجع للسن شكله ووظيفته ولا تظهر الحشوة عند الكلام أو الابتسامة. إذا كان التسوس قد وصل إلى العصب، يحتاج السن حشوة جذر (علاج عصب) قبل الحشوة.",
      forWho: ["تسوس في السن أو ثقب ظاهر", "سن مكسور أو مثلوم كسراً بسيطاً", "تبديل حشوة قديمة فضية أو متغيرة اللون بحشوة بلون السن", "فراغ صغير بين الأسنان الأمامية أو تعديل بسيط في شكل السن"],
      steps: ["فحص السن، وأشعة عند الحاجة لمعرفة عمق التسوس", "تخدير موضعي إذا احتاجت الحالة", "إزالة التسوس وتنظيف السن", "اختيار لون مطابق للسن ووضع الحشوة على طبقات", "تصليب الحشوة بالضوء ثم تشكيلها وتلميعها"],
      sections: [
        { h: "ما الذي يحدد سعر الحشوة؟", p: "نعطيك السعر بعد الفحص، لأن كل حالة تختلف. أهم ما يؤثر عليه:", items: ["حجم التسوس وعدد أسطح السن المصابة", "مكان السن", "الحاجة إلى علاج عصب أو تاج بدل الحشوة"] },
      ],
      faq: [
        { q: "هل الحشوة التجميلية مؤلمة؟", a: "أغلب الحشوات تتم براحة، ونستخدم تخديراً موضعياً عندما يكون التسوس عميقاً. قد تبقى حساسية بسيطة للبارد لأيام قليلة بعد الحشوة." },
        { q: "كم تحتاج حشوة السن من وقت؟", a: "الحشوة العادية تنتهي عادةً في جلسة واحدة، ويحدد الطبيب ذلك بعد فحص السن." },
        { q: "متى أستطيع الأكل بعد الحشوة الضوئية؟", a: "الحشوة الضوئية تتصلب بالضوء داخل الجلسة. إذا أخذت تخديراً فانتظر حتى يزول الخدر قبل الأكل حتى لا تعض خدك أو لسانك." },
        { q: "ما الفرق بين حشوة السن وحشوة الجذر؟", a: "حشوة السن تعالج التسوس الذي لم يصل إلى العصب. أما إذا وصل التسوس إلى العصب وسبب ألماً مستمراً أو التهاباً، فيحتاج السن حشوة جذر أولاً، ثم حشوة دائمة أو تاج." },
        { q: "كم تدوم الحشوة الضوئية؟", a: "تدوم سنوات مع العناية الجيدة بالأسنان والمراجعة الدورية، وتعتمد على حجم الحشوة ومكانها." },
      ],
    },
    en: {
      metaTitle: "Tooth-Coloured Fillings in Basra | Dr. Khalid Al-Attar Clinics",
      title: "Tooth-Coloured Fillings in Al-Jinaina, Basra",
      description: "Tooth-coloured (composite) fillings for cavities, small chips and replacing old fillings, at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra.",
      intro: "A filling treats decay or a small break in a tooth: we remove the decayed part, clean the tooth and fill it with a tooth-coloured composite filling, so the tooth gets its shape and function back and the filling doesn't show when you talk or smile. If decay has reached the nerve, the tooth needs a root canal before the filling.",
      forWho: ["A cavity or visible hole in a tooth", "A small chip or break", "Replacing an old silver or stained filling with a tooth-coloured one", "A small gap between front teeth or a minor change in tooth shape"],
      steps: ["Examining the tooth, with an X-ray if needed to see how deep the decay is", "Local anaesthetic if needed", "Removing the decay and cleaning the tooth", "Matching the shade and placing the filling in layers", "Hardening it with a curing light, then shaping and polishing"],
      sections: [
        { h: "What affects the price?", p: "We give you the price after the exam, because every case differs. The main factors are:", items: ["The size of the cavity and how many sides of the tooth it affects", "Which tooth it is", "Whether the tooth needs a root canal or crown instead"] },
      ],
      faq: [
        { q: "Do tooth-coloured fillings hurt?", a: "Most fillings are comfortable, and we use local anaesthetic when the decay is deep. Mild sensitivity to cold may last a few days." },
        { q: "How long does a filling take?", a: "A standard filling is usually done in one visit; the dentist confirms after examining the tooth." },
        { q: "When can I eat after a composite filling?", a: "It hardens with the curing light during the visit. If you had anaesthetic, wait until the numbness wears off so you don't bite your cheek or tongue." },
        { q: "What's the difference between a filling and a root canal?", a: "A filling treats decay that hasn't reached the nerve. If decay reaches the nerve and causes lasting pain or infection, the tooth needs a root canal first, then a permanent filling or crown." },
        { q: "How long does a composite filling last?", a: "Years, with good oral care and regular check-ups; it depends on the filling's size and position." },
      ],
    },
  },
  {
    slug: "veneers",
    idx: 4,
    doctor: "lead",
    doctorLeads: true,
    ar: {
      metaTitle: "فينير وابتسامة المشاهير في البصرة | عيادات الدكتور خالد العطار",
      title: "الفينير وابتسامة المشاهير (هوليود سمايل) في البصرة",
      description: "الفينير وابتسامة المشاهير في عيادات الدكتور خالد العطار، الجنينة، البصرة: لمن تناسب، خطوات العلاج، الفرق بين الفينير والتاج، وصور قبل وبعد.",
      intro: "ابتسامة المشاهير خطة لتحسين شكل الأسنان الظاهرة ولونها وتناسقها، وتُنفَّذ بالفينير أو التيجان حسب حالة كل سن. الفينير قشرة رقيقة تُلصق على الوجه الأمامي للسن. يتابع د. خالد العطار الحالات بنفسه، وتُصنع التركيبات من الإيماكس أو الزركون في مختبر العطار داخل العيادة.",
      forWho: ["تغيّر لون لا يتحسن بالتبييض", "أسنان أمامية قصيرة أو مكسورة الأطراف أو غير متناسقة", "فراغات صغيرة بين الأسنان الأمامية", "من تكون أسنانه ولثته سليمة، أو بعد علاج التسوس والتهاب اللثة أولاً"],
      steps: ["فحص الأسنان واللثة والإطباق، وأشعة عند الحاجة", "الاتفاق على الشكل واللون وعدد الأسنان", "تحضير الأسنان وأخذ القياس", "تصنيع التركيبات في مختبر العيادة", "تجربتها وتعديلها قبل التثبيت النهائي"],
      sections: [
        { h: "الفرق بين الفينير والتاج", p: "الفينير يغطي الوجه الأمامي ويحتاج عادةً إلى برد أقل، ويناسب السن السليم. التاج يغطي السن كاملاً، ويناسب السن الضعيف أو المكسور أو المعالج عصبه. قد تجمع الابتسامة الواحدة بين الاثنين." },
        { h: "ما يجب أن تعرفه قبل القرار", items: ["تحضير السن يزيل جزءاً من المينا، والمينا لا تنمو من جديد، لذلك القرار دائم في أغلب الحالات", "قد تشعر بحساسية للبارد أو الحار لفترة قصيرة", "الفينير قد ينكسر أو ينفك ويحتاج تبديلاً مع السنين", "صرير الأسنان والتهاب اللثة والتسوس تحتاج علاجاً قبل البدء"] },
        { h: "بدائل أبسط قد تكفيك", items: ["تنظيف الأسنان إذا كانت المشكلة تصبغات سطحية", "حشوة تجميلية لكسر بسيط أو فراغ صغير", "التقويم إذا كانت المشكلة في ترتيب الأسنان"] },
        { h: "ما الذي يحدد سعر ابتسامة المشاهير؟", p: "نعطيك السعر بعد الفحص، لأن كل حالة تختلف. أهم ما يؤثر عليه:", items: ["عدد الأسنان", "النوع والمادة: فينير أو تاج، إيماكس أو زركون", "العلاجات المطلوبة قبل البدء مثل الحشوات أو علاج اللثة"] },
      ],
      faq: [
        { q: "هل ابتسامة المشاهير تحتاج برد الأسنان؟", a: "في أغلب الحالات نعم، وتختلف الكمية حسب وضع السن ونوع التركيبة. يشرح لك الطبيب المقدار المتوقع لأسنانك قبل البدء." },
        { q: "كم سناً أحتاج؟", a: "يعتمد على عدد الأسنان التي تظهر عند الابتسام وعلى ما تريد تغييره. بعض الحالات تكفيها أسنان قليلة، ويحدد ذلك الفحص." },
        { q: "كم يدوم الفينير؟", a: "يدوم سنوات مع التنظيف اليومي والمراجعة الدورية، ويقصر عمره مع صرير الأسنان أو قضم الأشياء القاسية. قد يحتاج إلى تبديل لاحقاً." },
        { q: "هل يتغير لون الفينير؟", a: "الخزف مثل الإيماكس يقاوم التصبغ، لكن حوافه والأسنان الطبيعية حوله قد تتصبغ، والتبييض لا يغيّر لون التركيبة." },
      ],
    },
    en: {
      title: "Veneers & Hollywood Smile in Basra",
      description: "Veneers and Hollywood smile makeovers at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra: who they suit, the steps, veneers or crowns, and before and after photos.",
      intro: "A Hollywood smile is a plan to improve the shape, colour and balance of the teeth that show, using veneers or crowns depending on each tooth. A veneer is a thin shell bonded to the front of the tooth. Dr. Khalid Al-Attar treats these cases himself, and the restorations are made from E-max or zirconia in the Al-Attar lab inside the clinic.",
      forWho: ["Discolouration that whitening doesn't improve", "Front teeth that are short, chipped or uneven", "Small gaps between front teeth", "People with healthy teeth and gums, or once decay and gum disease have been treated"],
      steps: ["Checking teeth, gums and bite, with X-rays if needed", "Agreeing the shape, colour and number of teeth", "Preparing the teeth and taking impressions", "Making the restorations in the clinic's lab", "Trying them in and adjusting before final bonding"],
      sections: [
        { h: "Veneers or crowns?", p: "A veneer covers the front of the tooth, usually needs less reduction and suits a healthy tooth. A crown covers the whole tooth and suits one that is weak, broken or has had a root canal. One smile can combine both." },
        { h: "What to know before you decide", items: ["Preparing a tooth removes some enamel, which doesn't grow back, so in most cases the decision is permanent", "You may be sensitive to cold or heat for a short time", "Veneers can chip or come loose and may need replacing over the years", "Teeth grinding, gum disease and decay need treating first"] },
        { h: "Simpler options that may be enough", items: ["A professional clean if the problem is surface staining", "A tooth-coloured filling for a small chip or gap", "Orthodontics if the problem is how the teeth line up"] },
        { h: "What affects the price?", p: "We give you the price after the exam, because every case differs. The main factors are:", items: ["The number of teeth", "The type and material: veneer or crown, E-max or zirconia", "Treatment needed first, such as fillings or gum care"] },
      ],
      faq: [
        { q: "Do teeth have to be filed down for a Hollywood smile?", a: "In most cases, yes. The amount depends on the tooth and the type of restoration, and the dentist explains what to expect before starting." },
        { q: "How many teeth do I need treated?", a: "It depends on how many teeth show when you smile and what you want to change. Some cases need only a few; the exam decides." },
        { q: "How long do veneers last?", a: "Years, with daily cleaning and regular check-ups. Grinding or biting hard objects shortens that, and they may need replacing later." },
        { q: "Do veneers change colour?", a: "Porcelain such as E-max resists staining, but the edges and the natural teeth around it can stain, and whitening doesn't change the restoration's colour." },
      ],
    },
  },
  {
    slug: "gbt-cleaning",
    idx: 8,
    enIdx: 9,
    doctor: "lead",
    doctorLeads: false,
    ar: {
      metaTitle: "تنظيف الأسنان بتقنية GBT في البصرة | عيادات الدكتور خالد العطار",
      title: "تنظيف الأسنان بتقنية GBT وجهاز AIRFLOW في البصرة",
      description: "تنظيف الأسنان بتقنية GBT وجهاز AIRFLOW لإزالة الجير والتصبغات في عيادات الدكتور خالد العطار، الجنينة، البصرة: الخطوات، لمن يناسب، والفرق عن التبييض.",
      intro: "تقنية GBT (العلاج الموجّه للبايوفيلم) طريقة لتنظيف الأسنان تبدأ بتلوين طبقة البلاك حتى تظهر بوضوح، ثم تُزال برذاذ لطيف من الماء والهواء ومسحوق ناعم بجهاز AIRFLOW، ويُزال الجير المتبقي بعدها. الهدف تنظيف دقيق وراحة أكثر أثناء الجلسة.",
      forWho: ["التنظيف الدوري للوقاية من التسوس والتهاب اللثة", "تصبغات القهوة والشاي والتدخين", "من عنده تقويم ثابت أو زرعات أو تيجان", "نزف اللثة عند التنظيف، بعد فحص السبب"],
      steps: ["فحص الأسنان واللثة", "تلوين البلاك لإظهار أماكنه", "إزالة البلاك والتصبغات بجهاز AIRFLOW", "إزالة الجير المتبقي عند الحاجة", "نصائح للعناية في البيت وتحديد موعد المراجعة"],
      sections: [
        { h: "الفرق بين التنظيف والتبييض", p: "التنظيف يزيل الجير والتصبغات السطحية فترجع الأسنان إلى لونها الطبيعي. التبييض يغيّر لون السن نفسه. إذا كان هدفك لوناً أفتح، ابدأ بالتنظيف ثم اسأل الطبيب عن الخيارات." },
        { h: "أخبرنا قبل الجلسة", items: ["إذا كان عندك ربو شديد أو مرض مزمن في الرئة", "إذا كنت تتبع حمية قليلة الملح", "إذا كنت تأخذ مميعات دم", "إذا كانت أسنانك حساسة جداً"] },
      ],
      faq: [
        { q: "هل التنظيف بتقنية GBT مؤلم؟", a: "أغلب المرضى يجدونه مريحاً. قد تشعر بحساسية بسيطة إذا كانت اللثة ملتهبة أو متراجعة، فأخبر الطبيب حتى يعدّل الجلسة." },
        { q: "هل يضر التنظيف طبقة المينا؟", a: "التنظيف عند طبيب الأسنان لا يضعف الأسنان. الفراغ الذي تشعر به بعده هو مكان الجير الذي أُزيل." },
        { q: "كل كم شهر أحتاج التنظيف؟", a: "يختلف حسب حالة اللثة وسرعة تكوّن الجير. كثير من الناس يناسبهم كل ستة أشهر، ويحدد الطبيب الموعد لحالتك." },
      ],
    },
    en: {
      title: "GBT & AIRFLOW Teeth Cleaning in Basra",
      description: "GBT teeth cleaning with AIRFLOW to remove plaque, tartar and stains at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra: the steps, who it suits and cleaning or whitening.",
      intro: "GBT (Guided Biofilm Therapy) is a way of cleaning teeth that starts by colouring the plaque so it can be seen, then removes it with a gentle spray of water, air and fine powder from the AIRFLOW device, followed by any remaining tartar. The aim is a precise clean and a more comfortable visit.",
      forWho: ["Regular cleaning to help prevent decay and gum disease", "Coffee, tea and smoking stains", "People with fixed braces, implants or crowns", "Gums that bleed when brushing, once the cause has been checked"],
      steps: ["Checking teeth and gums", "Colouring the plaque to show where it is", "Removing plaque and stains with AIRFLOW", "Removing any remaining tartar", "Home-care advice and a date for your next visit"],
      sections: [
        { h: "Cleaning or whitening?", p: "Cleaning removes tartar and surface stains, so teeth return to their natural colour. Whitening changes the colour of the tooth itself. If you want a lighter shade, start with a clean, then ask the dentist about your options." },
        { h: "Tell us before the visit", items: ["If you have severe asthma or long-term lung disease", "If you are on a low-salt diet", "If you take blood thinners", "If your teeth are very sensitive"] },
      ],
      faq: [
        { q: "Does GBT cleaning hurt?", a: "Most patients find it comfortable. You may feel mild sensitivity if your gums are inflamed or receding, so tell the dentist and they can adjust." },
        { q: "Does cleaning damage the enamel?", a: "A professional clean doesn't weaken teeth. The gaps you may notice afterwards are where tartar used to be." },
        { q: "How often do I need a cleaning?", a: "It depends on your gums and how quickly tartar forms. Every six months suits many people; the dentist sets the interval for you." },
      ],
    },
  },
  {
    slug: "zirconia-crowns",
    idx: 5,
    caseIdx: 4,
    procedure: { ar: "تيجان وجسور الزركون والإيماكس", en: "Zirconia & E-max crowns and bridges" },
    photos: [
      { src: "/services/smile-result.webp", w: 1548, h: 690, ar: "ابتسامة بتفاصيل طبيعية من عيادتنا.", en: "A natural-looking smile from our clinic." },
    ],
    doctor: "lead",
    doctorLeads: true,
    ar: {
      title: "تيجان وجسور الزركون والإيماكس في البصرة",
      description: "تيجان وجسور الزركون وE-max تُصنع في مختبر العطار داخل العيادة، في عيادات الدكتور خالد العطار، الجنينة، البصرة.",
      intro: "تيجان الزركون والإيماكس تغطي السن المكسور أو الضعيف أو الملوّن وتعيد له شكله وقوته بلون قريب من الأسنان الطبيعية، والجسور تعوّض السن المفقود بالاستناد على الأسنان المجاورة. نصنعها في مختبر العطار داخل العيادة، فيكون التنسيق بين الطبيب والفني مباشراً والتعديل أسرع.",
      forWho: ["سن مكسور أو ضعيف بعد حشوة كبيرة أو حشوة جذر", "أسنان متغيرة اللون لا يفيدها التبييض", "تعويض سن مفقود بجسر ثابت", "تغطية الزرعات بتيجان"],
      steps: ["فحص السن وتحديد نوع التاج المناسب", "تحضير السن وأخذ القياس", "تصنيع التاج في مختبر العيادة", "تجربة التاج وتعديله", "تثبيت التاج النهائي"],
      sections: [
        { h: "تاج أم فينير؟", p: "التاج يغطي السن كاملاً، ويناسب السن الضعيف أو المكسور أو المعالج عصبه. الفينير قشرة رقيقة على الوجه الأمامي للسن، ويناسب تحسين الشكل واللون عندما يكون السن سليماً." },
        { h: "العناية بالتاج والجسر", items: ["نظف حول حافة التاج يومياً، لأن السن تحته يمكن أن يتسوس", "استعمل خيطاً أو فرشاة خاصة تحت الجسر", "لا تكسر الأشياء القاسية بأسنانك", "أخبر الطبيب إذا كنت تصر على أسنانك أثناء النوم"] },
        { h: "ما الذي يحدد سعر التاج؟", p: "نعطيك السعر بعد الفحص، لأن كل حالة تختلف. أهم ما يؤثر عليه:", items: ["عدد التيجان أو طول الجسر", "المادة: زركون أو إيماكس", "حالة السن والحاجة إلى حشوة أو علاج عصب قبله"] },
      ],
      faq: [
        { q: "ما الفرق بين الزركون والإيماكس؟", a: "الزركون أقوى ويناسب الأسنان الخلفية والجسور، والإيماكس أكثر شفافية ويناسب الأسنان الأمامية حيث يهم المظهر. يحدد الطبيب الأنسب لكل سن." },
        { q: "كم يستغرق تصنيع التاج؟", a: "لأن المختبر داخل العيادة يكون التصنيع أسرع من الإرسال لمختبر خارجي. نحدد المدة حسب عدد التيجان." },
        { q: "كم يدوم تاج الزركون؟", a: "يدوم سنوات طويلة مع العناية الجيدة بالأسنان والمراجعة الدورية." },
      ],
    },
    en: {
      title: "Zirconia & E-max Crowns in Basra",
      description: "Zirconia and E-max crowns and bridges made in the Al-Attar lab inside the clinic, at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra.",
      intro: "Zirconia and E-max crowns cover a broken, weak or discoloured tooth and restore its shape and strength in a natural shade, and bridges replace a missing tooth by resting on the teeth beside it. We make them in the Al-Attar lab inside the clinic, so the dentist and technician work together directly and adjustments are quicker.",
      forWho: ["A broken or weak tooth after a large filling or root canal", "Discoloured teeth that whitening doesn't help", "Replacing a missing tooth with a fixed bridge", "Crowns on top of implants"],
      steps: ["Examining the tooth and choosing the crown type", "Preparing the tooth and taking the impression", "Making the crown in the clinic's lab", "Trying in and adjusting the crown", "Fitting the final crown"],
      sections: [
        { h: "Crown or veneer?", p: "A crown covers the whole tooth and suits teeth that are weak, broken or have had a root canal. A veneer is a thin shell on the front of the tooth and suits improving shape and colour when the tooth is healthy." },
        { h: "Looking after a crown or bridge", items: ["Clean around the crown's edge every day, because the tooth underneath can still decay", "Use floss or a special brush under a bridge", "Don't bite or open hard objects with your teeth", "Tell the dentist if you grind your teeth at night"] },
        { h: "What affects the price?", p: "We give you the price after the exam, because every case differs. The main factors are:", items: ["How many crowns, or how long the bridge is", "The material: zirconia or E-max", "The tooth's condition and whether it needs a filling or root canal first"] },
      ],
      faq: [
        { q: "What's the difference between zirconia and E-max?", a: "Zirconia is stronger and suits back teeth and bridges; E-max is more translucent and suits front teeth where looks matter most. The dentist chooses per tooth." },
        { q: "How long does a crown take to make?", a: "With the lab inside the clinic, it's quicker than sending it out. We give the timeline based on how many crowns you need." },
        { q: "How long does a zirconia crown last?", a: "Many years, with good oral care and regular check-ups." },
      ],
    },
  },
  {
    slug: "root-canal",
    idx: 2,
    doctor: "lead",
    doctorLeads: false,
    ar: {
      title: "حشوات الجذور (علاج العصب) في البصرة، الجنينة",
      description: "علاج العصب وحشو قنوات الجذور تحت تخدير موضعي للحفاظ على السن الطبيعي، في عيادات الدكتور خالد العطار، الجنينة، البصرة. بإشراف د. خالد العطار.",
      intro: "حشوة الجذر تعالج السن عندما يصل التسوس أو الالتهاب إلى العصب، فنزيل العصب الملتهب وننظف القنوات ونحشوها، وبهذا نحافظ على السن الطبيعي بدل قلعه. بعدها قد يحتاج السن إلى حشوة دائمة أو تاج لحمايته.",
      forWho: ["ألم شديد أو مستمر في السن", "حساسية طويلة للحار أو البارد", "تسوس عميق وصل للعصب", "خراج أو تورم حول السن"],
      steps: ["فحص وأشعة لتحديد حالة العصب والقنوات", "تخدير موضعي", "إزالة العصب وتنظيف القنوات وتعقيمها", "حشو القنوات وإغلاق السن", "حشوة دائمة أو تاج لحماية السن"],
      sections: [
        { h: "ماذا يحدث إذا تأخر العلاج؟", p: "قد يخف الألم عندما يموت العصب، لكن الالتهاب يبقى ويمكن أن يمتد إلى العظم حول الجذر ويسبب خراجاً. كلما بدأ العلاج أبكر زادت فرصة الحفاظ على السن." },
        { h: "علامات تحتاج مراجعة عاجلة", p: "راجع أقرب طوارئ فوراً إذا صار عندك تورم سريع في الوجه أو الرقبة، أو صعوبة في البلع أو التنفس، أو حرارة عالية مع التورم." },
        { h: "بعد جلسة علاج العصب", items: ["انتظر حتى يزول التخدير قبل الأكل", "تجنب المضغ على السن حتى تُركّب الحشوة الدائمة أو التاج", "خذ المسكنات كما يصفها الطبيب", "راجعنا إذا زاد الألم أو التورم أو سقطت الحشوة المؤقتة"] },
        { h: "حشوة جذر أم قلع؟", p: "نفضّل الحفاظ على السن الطبيعي عندما يمكن ترميمه. إذا كان السن مكسوراً تحت اللثة أو فقد أغلب بنيته فقد يكون القلع والتعويض بزرعة أو جسر أنسب، ويشرح لك الطبيب ذلك بعد الأشعة." },
        { h: "ما الذي يحدد سعر علاج العصب؟", p: "نعطيك السعر بعد الفحص، لأن كل حالة تختلف. أهم ما يؤثر عليه:", items: ["عدد القنوات، فالأضراس فيها قنوات أكثر من الأسنان الأمامية", "وجود التهاب أو علاج عصب سابق يحتاج إعادة", "الحاجة إلى تاج بعد العلاج"] },
      ],
      faq: [
        { q: "كم جلسة تحتاج حشوة الجذر؟", a: "أغلب الحالات تنتهي في جلسة أو جلستين، وبعض الحالات الملتهبة تحتاج أكثر." },
        { q: "هل علاج العصب مؤلم؟", a: "يتم تحت تخدير موضعي، والهدف منه إزالة الألم. قد يبقى انزعاج بسيط لأيام قليلة بعد الجلسة." },
        { q: "هل أحتاج تاجاً بعد حشوة الجذر؟", a: "الأسنان الخلفية غالباً تحتاج تاجاً لأنها تصبح أضعف بعد العلاج، ويحدد الطبيب ذلك حسب حالة السن." },
      ],
    },
    en: {
      title: "Root Canal Treatment in Al-Jinaina, Basra",
      description: "Root canal treatment under local anaesthetic to save the natural tooth, supervised by Dr. Khalid Al-Attar at his clinics in Al-Jinaina, Basra.",
      intro: "A root canal treats a tooth when decay or infection reaches the nerve. We remove the inflamed nerve, clean and fill the canals, and keep your natural tooth instead of extracting it. The tooth may then need a permanent filling or a crown to protect it.",
      forWho: ["Severe or lasting toothache", "Long sensitivity to hot or cold", "Deep decay that reached the nerve", "An abscess or swelling around the tooth"],
      steps: ["Exam and X-ray of the nerve and canals", "Local anaesthetic", "Removing the nerve, cleaning and disinfecting the canals", "Filling the canals and sealing the tooth", "A permanent filling or crown to protect the tooth"],
      sections: [
        { h: "What happens if treatment is delayed?", p: "The pain can ease when the nerve dies, but the infection stays and can spread to the bone around the root and form an abscess. The earlier treatment starts, the better the chance of keeping the tooth." },
        { h: "Signs that need urgent care", p: "Go to the nearest emergency department straight away for fast-growing swelling in the face or neck, trouble swallowing or breathing, or a high fever with swelling." },
        { h: "After a root canal visit", items: ["Wait until the numbness wears off before eating", "Avoid chewing on the tooth until the permanent filling or crown is fitted", "Take pain relief as the dentist prescribes", "Come back if pain or swelling gets worse, or the temporary filling falls out"] },
        { h: "Root canal or extraction?", p: "We prefer to keep the natural tooth when it can be restored. If it is broken below the gum or has lost most of its structure, extraction and an implant or bridge may suit better; the dentist explains this after the X-ray." },
        { h: "What affects the price?", p: "We give you the price after the exam, because every case differs. The main factors are:", items: ["The number of canals; back teeth have more than front teeth", "Infection, or an earlier root canal that needs redoing", "Whether a crown is needed afterwards"] },
      ],
      faq: [
        { q: "How many visits does a root canal take?", a: "Most are done in one or two visits; some infected teeth need more." },
        { q: "Is a root canal painful?", a: "It's done under local anaesthetic and is meant to relieve pain. Mild discomfort may last a few days afterwards." },
        { q: "Do I need a crown after a root canal?", a: "Back teeth often need one because they're weaker after treatment; the dentist decides based on the tooth." },
      ],
    },
  },
  {
    slug: "pediatric-dentistry",
    idx: 6,
    doctor: "lead",
    doctorLeads: false,
    ar: {
      title: "طب أسنان الأطفال في البصرة، الجنينة",
      description: "رعاية لطيفة لأسنان الأطفال: الفحص الأول والمتابعة، الفلورايد وسد الشقوق، وعلاج التسوس، في عيادات الدكتور خالد العطار، الجنينة، البصرة.",
      intro: "نعتني بأسنان الأطفال بهدوء وصبر حتى تكون زيارة طبيب الأسنان تجربة مريحة لهم. نركز على الوقاية المبكرة وعلاج التسوس في وقته، لأن صحة الأسنان اللبنية تؤثر على نمو الأسنان الدائمة.",
      forWho: ["الفحص الأول للطفل والمتابعة الدورية", "تسوس الأسنان اللبنية", "الوقاية بالفلورايد وسد الشقوق", "متابعة نمو الأسنان والإطباق"],
      steps: ["تعريف الطفل بالعيادة بهدوء", "فحص الأسنان واللثة", "تنظيف ووقاية حسب الحاجة", "علاج التسوس إن وجد", "نصائح للأهل عن تنظيف الأسنان والغذاء"],
      sections: [
        { h: "كيف تحمي أسنان طفلك في البيت؟", items: ["ابدأ التنظيف مع ظهور أول سن، مرتين يومياً", "استعمل معجوناً بالفلورايد: بحجم حبة الرز قبل عمر 3 سنوات، وبحجم حبة الحمص من 3 إلى 6 سنوات", "لا تترك الطفل ينام مع رضّاعة حليب أو عصير", "قلل الحلويات والعصائر بين الوجبات", "ساعد طفلك في التنظيف حتى يتقنه، عادةً بعمر 7 إلى 8 سنوات"] },
        { h: "متى تراجع الطبيب من دون انتظار الموعد الدوري؟", items: ["ألم يمنع الطفل من الأكل أو النوم", "بقع بيضاء أو بنية أو ثقوب في الأسنان", "تورم في اللثة أو الوجه", "ضربة على الأسنان، خصوصاً إذا انكسر سن أو تحرك"] },
        { h: "إذا انخلع سن دائم بسبب ضربة", p: "أمسكه من التاج وليس من الجذر، وضعه في حليب، وراجع طبيب الأسنان فوراً لأن الوقت مهم. أما السن اللبني فلا تحاول إرجاعه إلى مكانه." },
      ],
      faq: [
        { q: "متى أجلب طفلي لأول زيارة؟", a: "يُنصح بأول زيارة عند ظهور أول سن أو قبل عمر السنة، ثم المتابعة الدورية." },
        { q: "هل أعالج الأسنان اللبنية وهي ستسقط؟", a: "نعم، لأن تسوسها يسبب ألماً والتهاباً وقد يؤثر على الأسنان الدائمة تحتها ومكانها." },
        { q: "طفلي يخاف من طبيب الأسنان، ماذا أفعل؟", a: "نبدأ بزيارة هادئة نعرّفه فيها بالعيادة والأدوات قبل أي علاج، ونأخذ وقتنا معه." },
      ],
    },
    en: {
      title: "Kids Dentistry in Al-Jinaina, Basra",
      description: "Children's check-ups, fluoride and fissure sealants, and treatment of decay in baby teeth at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra.",
      intro: "We care for children's teeth calmly and patiently so that visiting the dentist feels comfortable. We focus on early prevention and treating decay in time, because healthy baby teeth help the permanent teeth come in well.",
      forWho: ["A child's first check-up and regular follow-ups", "Decay in baby teeth", "Fluoride and fissure sealants", "Monitoring tooth and bite development"],
      steps: ["A calm introduction to the clinic", "Checking teeth and gums", "Cleaning and prevention as needed", "Treating any decay", "Advice for parents on brushing and diet"],
      sections: [
        { h: "Protecting your child's teeth at home", items: ["Start brushing with the first tooth, twice a day", "Use fluoride toothpaste: a rice-grain amount before age 3, a pea-sized amount from 3 to 6", "Don't let your child fall asleep with a bottle of milk or juice", "Cut down on sweets and juice between meals", "Help with brushing until they can do it well, usually around age 7 to 8"] },
        { h: "When to come in without waiting for a check-up", items: ["Pain that stops your child eating or sleeping", "White or brown spots, or holes in the teeth", "Swelling in the gum or face", "A knock to the teeth, especially if one is broken or loose"] },
        { h: "If a permanent tooth is knocked out", p: "Hold it by the crown, not the root, put it in milk and see a dentist immediately, because time matters. Don't try to put a baby tooth back in." },
      ],
      faq: [
        { q: "When should my child first see a dentist?", a: "When the first tooth appears or before age one, then regular check-ups." },
        { q: "Should baby teeth be treated if they'll fall out?", a: "Yes. Decay causes pain and infection and can affect the permanent teeth underneath and their space." },
        { q: "My child is afraid of the dentist. What can I do?", a: "We start with a calm visit to show them the clinic and tools before any treatment, and we take our time." },
      ],
    },
  },
  {
    slug: "tooth-extraction",
    idx: 9,
    enIdx: 10,
    doctor: 1,
    doctorLeads: true,
    ar: {
      title: "قلع الأسنان في البصرة، الجنينة",
      description: "قلع الأسنان والأضراس التالفة تحت تخدير موضعي، بعد الفحص والأشعة عند الحاجة، في عيادات الدكتور خالد العطار، الجنينة، البصرة. مسؤول القسم د. علي العبودي.",
      intro: "نلجأ لقلع السن عندما لا يمكن إنقاذه بالحشوة أو علاج العصب، مثل التسوس الواسع أو الكسر أو بعض حالات أضراس العقل. نفحص السن ونطلب الأشعة عند الحاجة لتقييم الجذور، ونقلع تحت تخدير موضعي، ثم نشرح لك العناية بعد القلع وخيارات تعويض السن إذا احتجت.",
      forWho: ["تسوس واسع لا يمكن علاجه بالحشوة أو علاج العصب", "سن مكسور أو متخلخل لا يمكن الحفاظ عليه بعد التقييم", "بعض حالات أضراس العقل", "قلع قبل تركيب التقويم أو الزراعة عندما يقرر الطبيب ذلك"],
      steps: ["فحص السن والأشعة عند الحاجة لتقييم الجذور", "شرح سبب القلع والبدائل إن وجدت", "تخدير موضعي", "قلع السن", "تعليمات العناية بعد القلع وموعد متابعة عند الحاجة"],
      sections: [
        { h: "ما الذي يحدد سعر القلع؟", p: "نعطيك السعر بعد الفحص، لأن كل حالة تختلف. أهم ما يؤثر عليه:", items: ["مكان السن وشكل جذوره", "هل السن ظاهر أم مطمور، كما في بعض أضراس العقل", "الحاجة إلى أشعة أو تعويض السن بعد القلع"] },
      ],
      faq: [
        { q: "هل قلع السن مؤلم؟", a: "يتم تحت تخدير موضعي، وقد تشعر بالضغط دون ألم حاد. أخبر الطبيب فوراً إذا شعرت بالألم. بعده قد يحدث انزعاج أو تورم، ويحدد الطبيب مسكنات مناسبة لحالتك." },
        { q: "شنو أسوي بعد القلع؟", a: "اضغط على الشاش المدة اللي يحددها الطبيب، ولا تتمضمض أو تبصق خلال أول 24 ساعة، وتجنب التدخين والأطعمة الساخنة. التزم بتعليمات الطبيب، وراجعه عند نزف مستمر أو ألم أو تورم يزداد أو ارتفاع الحرارة." },
        { q: "شلون أعوّض السن بعد القلع؟", a: "حسب الحالة، يمكن تعويضه بزرعة أو جسر. يشرح لك الطبيب الخيارات بعد الفحص." },
        { q: "هل يمكن زراعة السن مباشرة بعد القلع؟", a: "في الحالات المناسبة نعم، بالجلسة نفسها. يقرر الطبيب ذلك بعد الفحص والأشعة حسب حالة العظم، لأن الزراعة الفورية لا تناسب كل الحالات." },
      ],
    },
    en: {
      title: "Tooth Extraction in Al-Jinaina, Basra",
      description: "Removing damaged teeth under local anaesthetic, after assessment and X-rays when indicated, at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra. Led by Dr. Ali Al-Aboudi.",
      intro: "We extract a tooth when it can't be saved with a filling or root canal, such as with extensive decay, a fracture or some wisdom teeth. We examine the tooth and take X-rays when indicated to assess the roots, use local anaesthetic, then explain aftercare and options to replace the tooth if needed.",
      forWho: ["Extensive decay that a filling or root canal can't fix", "A broken or loose tooth that cannot be saved after assessment", "Some wisdom teeth", "Extraction before braces or implants when the dentist decides it's needed"],
      steps: ["Examination and X-rays when indicated", "Explaining why the tooth needs to come out and any alternatives", "Local anaesthetic", "Extracting the tooth", "Aftercare instructions and a follow-up visit if needed"],
      sections: [
        { h: "What affects the price?", p: "We give you the price after the exam, because every case differs. The main factors are:", items: ["Which tooth it is and the shape of its roots", "Whether the tooth has come through or is impacted, as with some wisdom teeth", "Whether X-rays or a replacement tooth are needed"] },
      ],
      faq: [
        { q: "Does a tooth extraction hurt?", a: "It's done under local anaesthetic, so you may feel pressure rather than sharp pain. Tell your dentist immediately if you feel pain. Discomfort or swelling can follow, and your dentist will advise on suitable pain relief." },
        { q: "What should I do after an extraction?", a: "Bite on the gauze for as long as the dentist says, do not rinse or spit for the first 24 hours, avoid smoking and hot food, and follow your dentist's instructions. Contact the dentist for persistent bleeding, worsening pain or swelling, or fever." },
        { q: "How can I replace the tooth afterwards?", a: "Depending on the case, with an implant or a bridge. The dentist explains the options after the exam." },
        { q: "Can I get an implant right after the extraction?", a: "In suitable cases, yes, in the same visit. The dentist decides after the exam and X-rays based on the bone, because immediate implants aren't right for every case." },
      ],
    },
  },
];

export const servicePageByIdx = (idx: number, lang: "ar" | "en" = "ar") =>
  SERVICE_PAGES.find((s) => (lang === "en" ? idx === (s.enIdx ?? s.idx) || idx === s.alignersEnIdx : idx === s.idx));
// Position of a service page's item in messages.services.items for this language.
export const serviceItemIdx = (page: ServicePage, lang: "ar" | "en") => (lang === "en" ? (page.enIdx ?? page.idx) : page.idx);
export const servicePageBySlug = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
