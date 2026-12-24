// One page per main service, so search engines and AI answers have a page to quote for each
// treatment. `idx` is the service's position in messages.services.items (same in ar and en for
// these five). `doctor` names who leads it: "lead" or an index into doctors.team.
// Prices and exact durations are left out on purpose until the clinic confirms them.

export type Faq = { q: string; a: string };
type Copy = {
  title: string; // <title> and H1
  description: string; // meta description
  intro: string;
  forWho: string[];
  steps: string[];
  faq: Faq[];
};
// Single photos that are not a before/after pair, e.g. a treatment still in progress.
type Photo = { src: string; w: number; h: number; ar: string; en: string };
export type ServicePage = {
  slug: string;
  idx: number;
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
      title: "حشوات الأسنان التجميلية (الحشوة الضوئية) في البصرة، الجنينة",
      description: "حشوة الأسنان التجميلية بلون السن الطبيعي (حشوة ضوئية) لعلاج التسوس والكسور البسيطة وتبديل الحشوات القديمة، في عيادات الدكتور خالد العطار، الجنينة، البصرة.",
      intro: "حشوة الأسنان تعالج التسوس أو الكسر البسيط في السن: نزيل الجزء المتسوس وننظف السن، ثم نملأ مكانه بحشوة تجميلية بلون السن الطبيعي، وتُسمى أيضاً الحشوة الضوئية أو حشوة الكومبوزيت. بهذا يرجع للسن شكله ووظيفته ولا تظهر الحشوة عند الكلام أو الابتسامة. إذا كان التسوس قد وصل إلى العصب، يحتاج السن حشوة جذر (علاج عصب) قبل الحشوة.",
      forWho: ["تسوس في السن أو ثقب ظاهر", "سن مكسور أو مثلوم كسراً بسيطاً", "تبديل حشوة قديمة فضية أو متغيرة اللون بحشوة بلون السن", "فراغ صغير بين الأسنان الأمامية أو تعديل بسيط في شكل السن"],
      steps: ["فحص السن، وأشعة عند الحاجة لمعرفة عمق التسوس", "تخدير موضعي إذا احتاجت الحالة", "إزالة التسوس وتنظيف السن", "اختيار لون مطابق للسن ووضع الحشوة على طبقات", "تصليب الحشوة بالضوء ثم تشكيلها وتلميعها"],
      faq: [
        { q: "هل الحشوة التجميلية مؤلمة؟", a: "أغلب الحشوات تتم براحة، ونستخدم تخديراً موضعياً عندما يكون التسوس عميقاً. قد تبقى حساسية بسيطة للبارد لأيام قليلة بعد الحشوة." },
        { q: "كم تحتاج حشوة السن من وقت؟", a: "الحشوة العادية تنتهي عادةً في جلسة واحدة، ويحدد الطبيب ذلك بعد فحص السن." },
        { q: "متى أستطيع الأكل بعد الحشوة الضوئية؟", a: "الحشوة الضوئية تتصلب بالضوء داخل الجلسة. إذا أخذت تخديراً فانتظر حتى يزول الخدر قبل الأكل حتى لا تعض خدك أو لسانك." },
        { q: "ما الفرق بين حشوة السن وحشوة الجذر؟", a: "حشوة السن تعالج التسوس الذي لم يصل إلى العصب. أما إذا وصل التسوس إلى العصب وسبب ألماً مستمراً أو التهاباً، فيحتاج السن حشوة جذر أولاً، ثم حشوة دائمة أو تاج." },
        { q: "كم تدوم الحشوة الضوئية؟", a: "تدوم سنوات مع العناية الجيدة بالأسنان والمراجعة الدورية، وتعتمد على حجم الحشوة ومكانها." },
      ],
    },
    en: {
      title: "Tooth-Coloured Fillings in Al-Jinaina, Basra",
      description: "Tooth-coloured (composite) fillings for cavities, small chips and replacing old fillings, at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra.",
      intro: "A filling treats decay or a small break in a tooth: we remove the decayed part, clean the tooth and fill it with a tooth-coloured composite filling, so the tooth gets its shape and function back and the filling doesn't show when you talk or smile. If decay has reached the nerve, the tooth needs a root canal before the filling.",
      forWho: ["A cavity or visible hole in a tooth", "A small chip or break", "Replacing an old silver or stained filling with a tooth-coloured one", "A small gap between front teeth or a minor change in tooth shape"],
      steps: ["Examining the tooth, with an X-ray if needed to see how deep the decay is", "Local anaesthetic if needed", "Removing the decay and cleaning the tooth", "Matching the shade and placing the filling in layers", "Hardening it with a curing light, then shaping and polishing"],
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
    slug: "zirconia-crowns",
    idx: 5,
    caseIdx: 4,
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
      description: "علاج العصب وحشو قنوات الجذور للحفاظ على السن الطبيعي، في عيادات الدكتور خالد العطار، الجنينة، البصرة.",
      intro: "حشوة الجذر تعالج السن عندما يصل التسوس أو الالتهاب إلى العصب، فنزيل العصب الملتهب وننظف القنوات ونحشوها، وبهذا نحافظ على السن الطبيعي بدل قلعه. بعدها قد يحتاج السن إلى حشوة دائمة أو تاج لحمايته.",
      forWho: ["ألم شديد أو مستمر في السن", "حساسية طويلة للحار أو البارد", "تسوس عميق وصل للعصب", "خراج أو تورم حول السن"],
      steps: ["فحص وأشعة لتحديد حالة العصب والقنوات", "تخدير موضعي", "إزالة العصب وتنظيف القنوات وتعقيمها", "حشو القنوات وإغلاق السن", "حشوة دائمة أو تاج لحماية السن"],
      faq: [
        { q: "كم جلسة تحتاج حشوة الجذر؟", a: "أغلب الحالات تنتهي في جلسة أو جلستين، وبعض الحالات الملتهبة تحتاج أكثر." },
        { q: "هل علاج العصب مؤلم؟", a: "يتم تحت تخدير موضعي، والهدف منه إزالة الألم. قد يبقى انزعاج بسيط لأيام قليلة بعد الجلسة." },
        { q: "هل أحتاج تاجاً بعد حشوة الجذر؟", a: "الأسنان الخلفية غالباً تحتاج تاجاً لأنها تصبح أضعف بعد العلاج، ويحدد الطبيب ذلك حسب حالة السن." },
      ],
    },
    en: {
      title: "Root Canal Treatment in Al-Jinaina, Basra",
      description: "Root canal treatment to save the natural tooth, at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra.",
      intro: "A root canal treats a tooth when decay or infection reaches the nerve. We remove the inflamed nerve, clean and fill the canals, and keep your natural tooth instead of extracting it. The tooth may then need a permanent filling or a crown to protect it.",
      forWho: ["Severe or lasting toothache", "Long sensitivity to hot or cold", "Deep decay that reached the nerve", "An abscess or swelling around the tooth"],
      steps: ["Exam and X-ray of the nerve and canals", "Local anaesthetic", "Removing the nerve, cleaning and disinfecting the canals", "Filling the canals and sealing the tooth", "A permanent filling or crown to protect the tooth"],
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
      description: "رعاية لطيفة لأسنان الأطفال ووقاية مبكرة من التسوس، في عيادات الدكتور خالد العطار، الجنينة، البصرة.",
      intro: "نعتني بأسنان الأطفال بهدوء وصبر حتى تكون زيارة طبيب الأسنان تجربة مريحة لهم. نركز على الوقاية المبكرة وعلاج التسوس في وقته، لأن صحة الأسنان اللبنية تؤثر على نمو الأسنان الدائمة.",
      forWho: ["الفحص الأول للطفل والمتابعة الدورية", "تسوس الأسنان اللبنية", "الوقاية بالفلورايد وسد الشقوق", "متابعة نمو الأسنان والإطباق"],
      steps: ["تعريف الطفل بالعيادة بهدوء", "فحص الأسنان واللثة", "تنظيف ووقاية حسب الحاجة", "علاج التسوس إن وجد", "نصائح للأهل عن تنظيف الأسنان والغذاء"],
      faq: [
        { q: "متى أجلب طفلي لأول زيارة؟", a: "يُنصح بأول زيارة عند ظهور أول سن أو قبل عمر السنة، ثم المتابعة الدورية." },
        { q: "هل أعالج الأسنان اللبنية وهي ستسقط؟", a: "نعم، لأن تسوسها يسبب ألماً والتهاباً وقد يؤثر على الأسنان الدائمة تحتها ومكانها." },
        { q: "طفلي يخاف من طبيب الأسنان، ماذا أفعل؟", a: "نبدأ بزيارة هادئة نعرّفه فيها بالعيادة والأدوات قبل أي علاج، ونأخذ وقتنا معه." },
      ],
    },
    en: {
      title: "Kids Dentistry in Al-Jinaina, Basra",
      description: "Gentle dental care and early prevention for children at Dr. Khalid Al-Attar Clinics, Al-Jinaina, Basra.",
      intro: "We care for children's teeth calmly and patiently so that visiting the dentist feels comfortable. We focus on early prevention and treating decay in time, because healthy baby teeth help the permanent teeth come in well.",
      forWho: ["A child's first check-up and regular follow-ups", "Decay in baby teeth", "Fluoride and fissure sealants", "Monitoring tooth and bite development"],
      steps: ["A calm introduction to the clinic", "Checking teeth and gums", "Cleaning and prevention as needed", "Treating any decay", "Advice for parents on brushing and diet"],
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
  SERVICE_PAGES.find((s) => (lang === "en" ? (s.enIdx ?? s.idx) : s.idx) === idx);
// Position of a service page's item in messages.services.items for this language.
export const serviceItemIdx = (page: ServicePage, lang: "ar" | "en") => (lang === "en" ? (page.enIdx ?? page.idx) : page.idx);
export const servicePageBySlug = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
