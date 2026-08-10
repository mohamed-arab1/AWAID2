import type { Locale } from "@/i18n/routing";

export type ServiceSlug =
  | "debt-collection"
  | "asset-recovery"
  | "storage"
  | "auctions";

export type Content = {
  meta: {
    homeTitle: string;
    homeDescription: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimary: string;
    heroSecondary: string;
    stats: { value: string; label: string }[];
    introTitle: string;
    introLead: string;
    introBody: string;
    introBadge: string;
    whyTitle: string;
    whyItems: { title: string; body: string }[];
    servicesTitle: string;
    servicesLead: string;
    locationsTitle: string;
    locationsLead: string;
    ctaTitle: string;
    ctaSubtitle: string;
  };
  whyUs: {
    title: string;
    description: string;
    lead: string;
    items: { title: string; body: string }[];
  };
  story: {
    title: string;
    description: string;
    lead: string;
    paragraphs: string[];
    visionTitle: string;
    vision: string;
    missionTitle: string;
    mission: string;
    valuesTitle: string;
    valuesLead: string;
    values: { title: string; body: string }[];
  };
  partners: {
    title: string;
    description: string;
    lead: string;
    banksTitle: string;
    banks: string[];
    financeTitle: string;
    finance: string[];
    otherTitle: string;
    other: string[];
  };
  team: {
    title: string;
    description: string;
    lead: string;
    leadersTitle: string;
    leaders: { role: string; name: string; bio: string }[];
    specialtiesTitle: string;
    specialties: string[];
    teamBlurb: string;
  };
  services: {
    title: string;
    description: string;
    lead: string;
    items: {
      slug: ServiceSlug;
      number: string;
      title: string;
      summary: string;
      description: string;
      bullets: string[];
      company?: string;
    }[];
  };
  khair: {
    title: string;
    description: string;
    lead: string;
    body: string;
    partnersTitle: string;
    partners: string[];
    pillarsTitle: string;
    pillars: { title: string; body: string }[];
  };
  contact: {
    title: string;
    description: string;
    lead: string;
  };
  request: {
    title: string;
    description: string;
    lead: string;
  };
  legal: {
    privacyTitle: string;
    privacyBody: string[];
    termsTitle: string;
    termsBody: string[];
    cookiesTitle: string;
    cookiesBody: string[];
  };
};

const ar: Content = {
  meta: {
    homeTitle: "مجموعة عوائد الراقية | تحصيل ديون وإدارة الأصول المتعثرة",
    homeDescription:
      "المنظومة المتكاملة لإدارة الأصول وتحصيل ديون جهات التمويل في السعودية. مرخّصة من ساما ووزارة العدل — التحصيل، السحب، النقل، الإيواء، والمزادات.",
  },
  home: {
    heroEyebrow: "مجموعة عوائد الراقية",
    heroTitle: "شريكك الاستراتيجي في التحصيل — النقل — الإيواء — المزادات",
    heroSubtitle:
      "المنظومة المتكاملة لإدارة الأصول وتحصيل ديون جهات التمويل",
    heroPrimary: "تواصل معنا اليوم",
    heroSecondary: "اعرف خدماتنا",
    stats: [
      { value: "30+", label: "سنة خبرة تراكمية" },
      { value: "30+", label: "جهة بنوك وتمويل" },
      { value: "4", label: "قطاعات متكاملة" },
      { value: "6", label: "مدن تغطية جغرافية" },
    ],
    introTitle: "من نحن",
    introLead: "شريك موثوق لإدارة الأصول المتعثرة",
    introBody:
      "تأسست مجموعة عوائد الراقية استجابةً لحاجة حقيقية في السوق السعودي؛ حاجة المؤسسات المالية والبنوك وشركات التمويل إلى شريك متخصص وموثوق يتولى إدارة الأصول المتعثرة بكفاءة مهنية عالية وبمعايير تنظيمية صارمة. انطلقت المجموعة بشركتين مرخّصتين؛ الأولى مرخّصة من البنك المركزي السعودي «ساما» في مجال تحصيل ديون جهات التمويل، والثانية مرخّصة من وزارة العدل في مجال سحب الأصول المنقولة واسترداد المركبات المتعثرة، وتوسّعت تدريجيًا لتشكّل اليوم منظومة متكاملة تضم أربعة قطاعات مترابطة تغطي دورة حياة الأصل المتعثر من لحظة التحصيل حتى البيع بالمزاد.",
    introBadge: "مرخّصون من البنك المركزي السعودي (ساما)",
    whyTitle: "لماذا عوائد؟",
    whyItems: [
      {
        title: "الأمانة والسرية",
        body: "نتعامل مع بيانات عملائنا بأعلى معايير السرية المهنية، ملتزمين بجميع الأنظمة واللوائح.",
      },
      {
        title: "الكفاءة والاحترافية",
        body: "فريق مؤهّل علميًا وعمليًا، يعمل وفق منهجية دقيقة تضمن أفضل النتائج بأقل وقت.",
      },
      {
        title: "الالتزام التنظيمي",
        body: "نعمل تحت إشراف البنك المركزي السعودي بالتزام تام بجميع التعليمات الصادرة عنه.",
      },
      {
        title: "الابتكار المستدام",
        body: "نؤمن بضرورة التطوير المستمر وتبنّي الحلول الرقمية لمواكبة متطلبات السوق.",
      },
      {
        title: "المسؤولية الاجتماعية",
        body: "ندرج البعد الإنساني في صلب نشاطنا، ونرى في كل عملية فرصة للإسهام في رفاه المجتمع.",
      },
    ],
    servicesTitle: "خدماتنا",
    servicesLead:
      "عوائد الراقية هي الوحيدة في السوق التي تقدّم للجهات التمويلية حلاً متكاملاً: التحصيل ثم السحب ثم النقل ثم التخزين ثم البيع بالمزاد، في منظومة واحدة.",
    locationsTitle: "مواقعنا",
    locationsLead: "تغطية جغرافية استراتيجية عبر أهم مدن المملكة",
    ctaTitle: "خذ الخطوة الأولى نحو استرداد الأصول بسلاسة",
    ctaSubtitle: "تواصل مع فريقنا اليوم لبناء خطة تحصيل مخصصة لمحفظتك.",
  },
  whyUs: {
    title: "لماذا عوائد؟",
    description:
      "قيمنا ومعاييرنا التي تجعل مجموعة عوائد الراقية الشريك الأمثل لإدارة الأصول المتعثرة.",
    lead: "ما يوجّه عملنا كل يوم",
    items: [],
  },
  story: {
    title: "قصتنا",
    description:
      "كيف انطلقت مجموعة عوائد الراقية لتصبح المنظومة المتكاملة لإدارة الأصول وتحصيل ديون جهات التمويل.",
    lead: "من شركتين مرخّصتين إلى منظومة من أربعة قطاعات",
    paragraphs: [
      "تأسست مجموعة عوائد الراقية استجابةً لحاجة حقيقية في السوق السعودي؛ حاجة المؤسسات المالية والبنوك وشركات التمويل إلى شريك متخصص وموثوق يتولى إدارة الأصول المتعثرة بكفاءة مهنية عالية وبمعايير تنظيمية صارمة.",
      "انطلقت المجموعة بشركتين مرخّصتين؛ الأولى مرخّصة من البنك المركزي السعودي «ساما» في مجال تحصيل ديون جهات التمويل، والثانية مرخّصة من وزارة العدل في مجال سحب الأصول المنقولة واسترداد المركبات المتعثرة.",
      "وتوسّعت تدريجيًا لتشكّل اليوم منظومة متكاملة تضم أربعة قطاعات مترابطة تغطي دورة حياة الأصل المتعثر من لحظة التحصيل حتى البيع بالمزاد. تعمل المجموعة وفق أعلى معايير السرية والمهنية والالتزام بالأنظمة واللوائح الصادرة عن البنك المركزي السعودي.",
    ],
    visionTitle: "رؤيتنا",
    vision:
      "أن نكون المنظومة الأولى والأكثر ثقةً في المملكة العربية السعودية لإدارة الأصول المتعثرة، من خلال تقديم حلول متكاملة تحمي حقوق الممولين وتراعي كرامة المدينين وتسهم في استقرار السوق المالي.",
    missionTitle: "رسالتنا",
    mission:
      "تحقيق أفضل النتائج لعملائنا من البنوك والمؤسسات التمويلية من خلال منظومة خدمات متكاملة تجمع بين الكفاءة التشغيلية والالتزام الأخلاقي والمهني، مع الحفاظ على أعلى معايير السرية وحقوق جميع الأطراف.",
    valuesTitle: "قيمنا",
    valuesLead: "ما يوجّه عملنا كل يوم",
    values: [
      {
        title: "الأمانة والسرية",
        body: "نتعامل مع بيانات عملائنا بأعلى معايير السرية المهنية، ملتزمين بجميع الأنظمة واللوائح.",
      },
      {
        title: "الكفاءة والاحترافية",
        body: "فريق مؤهّل علميًا وعمليًا، يعمل وفق منهجية دقيقة تضمن أفضل النتائج بأقل وقت.",
      },
      {
        title: "الالتزام التنظيمي",
        body: "نعمل تحت إشراف البنك المركزي السعودي بالتزام تام بجميع التعليمات الصادرة عنه.",
      },
      {
        title: "الابتكار المستدام",
        body: "نؤمن بضرورة التطوير المستمر وتبنّي الحلول الرقمية لمواكبة متطلبات السوق.",
      },
      {
        title: "المسؤولية الاجتماعية",
        body: "ندرج البعد الإنساني في صلب نشاطنا، ونرى في كل عملية فرصة للإسهام في رفاه المجتمع.",
      },
    ],
  },
  partners: {
    title: "شركاؤنا",
    description:
      "تفخر مجموعة عوائد الراقية بثقة نخبة من أكبر المؤسسات المالية والتمويلية في المملكة.",
    lead: "ثقة نخبة المؤسسات المالية",
    banksTitle: "البنوك",
    banks: [
      "مصرف الراجحي",
      "البنك الأهلي السعودي",
      "البنك العربي ANB",
      "مصرف الإنماء",
      "بنك البلاد",
      "البنك السعودي الفرنسي",
      "بنك الجزيرة",
      "بنك الاعتماد",
    ],
    financeTitle: "شركات التمويل والتأجير",
    finance: [
      "مجموعة عبداللطيف جميل",
      "تمويلي الدولية",
      "تيسير للتمويل",
      "تاجير للتمويل",
      "ناجك للتمويل",
      "متاجر للتمويل",
      "النايفات",
      "باهادر التجارية",
    ],
    otherTitle: "التأجير والاتصالات والتقنية",
    other: [
      "البدجيت السعودية",
      "كيا الجبر",
      "Taajeer International",
      "Taajeer Gulf",
      "موبايلي",
      "Invygo",
      "Smart Car",
    ],
  },
  team: {
    title: "فريقنا",
    description:
      "أعضاء مجلس الإدارة والإدارة التنفيذية وكوادر نخبوية متكاملة التخصصات.",
    lead: "أعضاء مجلس الإدارة والإدارة التنفيذية",
    leadersTitle: "القيادة",
    leaders: [
      {
        role: "رئيس مجلس الإدارة",
        name: "الأستاذ / فيصل صالح ملائكة",
        bio: "بفضل الله ثم بثقة شركائنا وعملائنا، تأسست مجموعة عوائد الراقية لتحصيل ديون جهات التمويل. نسعى دومًا إلى تقديم خدمة متميزة تسهم في دعم استقرار القطاع التمويلي وتعزيز كفاءة التحصيل بما يتوافق مع تنظيمات البنك المركزي السعودي.",
      },
      {
        role: "عضو مجلس الإدارة",
        name: "الأستاذ / محمد صالح العامودي",
        bio: "في ظل التغيرات المتسارعة في القطاع المالي، جاءت شركة عوائد الراقية بحلول استجابية ذكية لحاجات تحصيل متخصصة، مبنية على أسس مهنية وتقنية راسخة. نؤمن أن التميز لا يتحقق إلا من خلال الفهم العميق لتحديات القطاع.",
      },
      {
        role: "مدير التسويق وتطوير الأعمال",
        name: "الأستاذ / طاهر العامودي",
        bio: "يقود إدارة التسويق وتطوير الأعمال في المجموعة، حاملًا أكثر من عشرين عامًا من الخبرة الميدانية في القطاعات المالية والتجارية وقطاع التحصيل. ماجستير إدارة نظم المعلومات من المملكة المتحدة وبكالوريوس تسويق، مع خبرة مباشرة داخل كبرى المؤسسات المالية السعودية.",
      },
    ],
    specialtiesTitle: "كوادر نخبوية متكاملة التخصصات",
    specialties: [
      "التحصيل والمتابعة القانونية",
      "المحاسبة وإدارة الأعمال",
      "تقنية المعلومات والأنظمة الرقمية",
      "التواصل والتفاوض وإدارة العملاء",
      "عمليات النقل والإيواء وإدارة الأصول",
    ],
    teamBlurb:
      "تعمل المجموعة من خلال فريق نخبوي مختار بعناية، يجمع بين المؤهلات العلمية الرفيعة والخبرة الميدانية العميقة في التحصيل والمال والقانون والتواصل والتفاوض.",
  },
  services: {
    title: "خدماتنا",
    description:
      "أربعة قطاعات مترابطة: تحصيل الديون، استرداد الأصول، النقل والإيواء، ومزادات السيارات.",
    lead: "القطاعات الأربعة المترابطة",
    items: [
      {
        slug: "debt-collection",
        number: "01",
        title: "تحصيل الديون المتعثرة",
        summary:
          "القلب النابض للمجموعة — عوائد الأولى المرخّصة من ساما لتحصيل ديون جهات التمويل.",
        description:
          "تتولى الشركة المرخّصة من البنك المركزي السعودي «ساما» — عوائد الأولى — تقديم خدمات تحصيل ديون جهات التمويل. نقدّم التحصيل الودّي والقانوني والرقمي مع تحليل علمي لمحافظ التعثر.",
        company: "عوائد الأولى",
        bullets: [
          "التحصيل الودّي عبر التواصل المباشر والمفاوضات المهنية",
          "التحصيل القانوني عبر اللوائح القضائية المتبعة في المملكة",
          "التحصيل الرقمي عبر منظومة اتصالات وأنظمة متابعة آلية",
          "تحليل بيانات المحافظ المتعثرة وتصنيفها علميًا",
        ],
      },
      {
        slug: "asset-recovery",
        number: "02",
        title: "استرداد الأصول المنقولة وسحبها",
        summary:
          "استرداد المركبات والأصول المنقولة بمهنية عالية — مرخّص من وزارة العدل.",
        description:
          "تتولى المساندة الراقية استرداد الأصول المنقولة من العملاء المتعثرين بطريقة احترافية وبأعلى المعايير المهنية وبأقل التكاليف المادية، مع الحفاظ على ثقة عملائنا. الشركة مرخّصة من وزارة العدل في مجال سحب الأصول المنقولة واسترداد المركبات المتعثرة.",
        company: "المساندة الراقية",
        bullets: [
          "استرداد الأصول المنقولة بمعايير مهنية عالية",
          "أقل التكاليف المادية والنفسية للأطراف",
          "الحفاظ على سمعة وعلاقات العملاء التمويلية",
          "تغطية جغرافية شاملة لمناطق المملكة",
        ],
      },
      {
        slug: "storage",
        number: "03",
        title: "النقل والإيواء",
        summary:
          "أسطول نقل ومستودعات استراتيجية في المدن الرئيسية لتخزين وإدارة المركبات.",
        description:
          "نوفّر أسطولًا من السطحات والناقلات والتريلات لنقل المركبات الخاصة بعملائنا في كافة أنحاء المملكة، مع شبكة مستودعات استراتيجية لتخزين وإدارة المركبات المسحوبة في جدة والرياض والدمام ومكة المكرمة وجيزان والمدينة المنورة.",
        company: "المساندة الراقية",
        bullets: [
          "أسطول سطحات وناقلات وتريلات يغطي المملكة",
          "مستودعات في جدة — الرياض — الدمام — مكة — جيزان — المدينة",
          "استلام وتسجيل وفحص وتوثيق شامل فور الوصول",
          "إدارة مخزون ذكية وتقارير دورية للجهات التمويلية",
          "تنسيق مباشر مع قطاع المزادات لتسريع دوران الأصول",
        ],
      },
      {
        slug: "auctions",
        number: "04",
        title: "مزادات السيارات",
        summary:
          "تحويل الأصل المتعثر إلى قيمة نقدية بأعلى سعر ممكن عبر مزادات مؤسسية وإلكترونية.",
        description:
          "القطاع الأحدث والأعلى قيمة مضافة؛ يُكمل دورة حياة الأصل المتعثر بتحويله إلى قيمة نقدية حقيقية بأعلى سعر ممكن عبر مزادات خاصة للشركات ومزادات إلكترونية للمشاركة من جميع مناطق المملكة.",
        bullets: [
          "مزادات خاصة للشركات (Corporate Auctions)",
          "مزادات إلكترونية للمشاركة من جميع مناطق المملكة",
          "تعظيم العائد للممولين عبر آليات بيع احترافية",
          "تكامل مع التحصيل والسحب والإيواء في منظومة واحدة",
        ],
      },
    ],
  },
  khair: {
    title: "مبادرة عوائد خير",
    description:
      "الذراع الاجتماعية لمجموعة عوائد الراقية — لأن كل صفقة يمكن أن تكون فرصة للخير.",
    lead: "لأن كل صفقة يمكن أن تكون فرصة للخير",
    body: "الذراع الاجتماعية لمجموعة عوائد الراقية، تنبع من إيماننا بأن الأعمال الناجحة ليست تلك التي تحقق ربحًا فحسب، بل تلك التي تترك أثرًا إيجابيًا في المجتمع. في قطاع المزادات مثلًا، تتولى المبادرة استلام السيارة القديمة وتقييمها وبيعها، ثم تُحوّل العائد أو جزءًا منه إلى تبرع لجمعية خيرية معتمدة — بموافقة صاحب السيارة وعبر منصة إحسان الرسمية.",
    partnersTitle: "شركاء عوائد خير",
    partners: [
      "منصة إحسان — الجهة الرسمية المعتمدة حكوميًا",
      "وزارة الأوقاف — الترويج عبر المنافذ الدينية",
      "الجمعيات الخيرية المعتمدة من وزارة الموارد البشرية",
      "هيئة الزكاة والضريبة والجمارك",
    ],
    pillarsTitle: "مسارات العطاء",
    pillars: [
      {
        title: "التحصيل",
        body: "تنسيق مع الجمعيات الخيرية لحل ملفات الغارمين وإغلاق ديون العسر وفق الضوابط الشرعية.",
      },
      {
        title: "السحب",
        body: "برنامج «رفع الحمل» — يمنح صاحب السيارة حق التبرع بها بدلًا من المطالبة، وشهادة التبرع تصله عبر منصة إحسان.",
      },
      {
        title: "الإيواء",
        body: "مساحة من مستودعاتنا متاحة لتخزين التبرعات العينية للجمعيات الشريكة بترتيبات تبادل قيمة.",
      },
      {
        title: "المزادات",
        body: "مزاد السيارات التبرعي المتكامل — بيع بلا عناء، وأجرك في الآخرة.",
      },
    ],
  },
  contact: {
    title: "تواصل معنا",
    description:
      "تواصل مع مجموعة عوائد الراقية — جدة، عوائد الأولى والمساندة الراقية.",
    lead: "نحن هنا لخدمة شركائنا من البنوك وشركات التمويل",
  },
  request: {
    title: "اطلب الخدمة",
    description:
      "قدّم طلب خدمة التحصيل أو استرداد الأصول أو النقل والإيواء أو المزادات.",
    lead: "أخبرنا عن احتياجك وسيتواصل معك فريقنا المختص",
  },
  legal: {
    privacyTitle: "سياسة الخصوصية",
    privacyBody: [
      "تلتزم مجموعة عوائد الراقية بحماية بياناتكم الشخصية وفق الأنظمة المعمول بها في المملكة العربية السعودية، بما في ذلك تعليمات البنك المركزي السعودي المتعلقة بأمن المعلومات.",
      "نجمع البيانات اللازمة لتقديم خدماتنا وتحسين تجربة التواصل، ولا نشاركها مع أطراف ثالثة إلا في الحدود التي يقتضيها النظام أو تنفيذ الخدمة.",
      "للاستفسارات المتعلقة بالخصوصية يرجى التواصل عبر البريد الإلكتروني المذكور في صفحة التواصل.",
    ],
    termsTitle: "الشروط والأحكام",
    termsBody: [
      "باستخدام هذا الموقع فإنكم توافقون على الالتزام بهذه الشروط والأحكام.",
      "المحتوى المعروض لأغراض تعريفية ولا يشكّل عرضًا ملزمًا إلا بموجب عقود رسمية موقعة مع الجهات المعنية.",
      "تحتفظ المجموعة بحق تحديث هذه الشروط دون إشعار مسبق، ويُعدّ استمرار استخدام الموقع موافقة على التحديثات.",
    ],
    cookiesTitle: "سياسة الكوكيز",
    cookiesBody: [
      "يستخدم هذا الموقع ملفات تعريف الارتباط (الكوكيز) لتحسين الأداء وتجربة التصفح وتحليل الاستخدام.",
      "يمكنكم التحكم في إعدادات الكوكيز من خلال متصفحكم. قد يؤثر تعطيل بعض الكوكيز على وظائف الموقع.",
    ],
  },
};

const en: Content = {
  meta: {
    homeTitle:
      "Awaed Al-Raqiya Group | Debt Collection & Distressed Asset Management",
    homeDescription:
      "Saudi Arabia’s integrated ecosystem for finance-entity debt collection and distressed asset management — licensed by SAMA and the Ministry of Justice. Collection, recovery, transport, storage, and auctions.",
  },
  home: {
    heroEyebrow: "Awaed Al-Raqiya Group",
    heroTitle:
      "Your strategic partner in collection — transport — storage — auctions",
    heroSubtitle:
      "The integrated ecosystem for asset management and finance-entity debt collection",
    heroPrimary: "Contact us today",
    heroSecondary: "Explore our services",
    stats: [
      { value: "30+", label: "Years cumulative experience" },
      { value: "30+", label: "Banks & finance entities" },
      { value: "4", label: "Integrated sectors" },
      { value: "6", label: "Cities of coverage" },
    ],
    introTitle: "Who we are",
    introLead: "A trusted partner for distressed asset management",
    introBody:
      "Awaed Al-Raqiya Group was founded in response to a real need in the Saudi market: financial institutions, banks, and finance companies require a specialized, trusted partner to manage distressed assets with high professional standards and strict regulatory compliance. The Group began with two licensed companies — one licensed by the Saudi Central Bank (SAMA) for finance-entity debt collection, and another licensed by the Ministry of Justice for movable asset repossession and recovery of distressed vehicles — and has grown into an integrated ecosystem of four linked sectors covering the full lifecycle of a distressed asset from collection to auction sale.",
    introBadge: "Licensed by the Saudi Central Bank (SAMA)",
    whyTitle: "Why Awaed?",
    whyItems: [
      {
        title: "Integrity & confidentiality",
        body: "We handle client data to the highest professional confidentiality standards, in full compliance with applicable laws and regulations.",
      },
      {
        title: "Efficiency & professionalism",
        body: "A scientifically and practically qualified team applying precise methodologies to deliver the best results in the shortest time.",
      },
      {
        title: "Regulatory commitment",
        body: "We operate under SAMA supervision with full adherence to all issued instructions.",
      },
      {
        title: "Sustainable innovation",
        body: "We believe in continuous improvement and digital solutions that keep pace with market requirements.",
      },
      {
        title: "Social responsibility",
        body: "We embed the human dimension in our work and see every transaction as a chance to contribute to community wellbeing.",
      },
    ],
    servicesTitle: "Our services",
    servicesLead:
      "Awaed Al-Raqiya is unique in offering finance entities a fully integrated solution: collection, then repossession, then transport, then storage, then auction sale — in one ecosystem.",
    locationsTitle: "Our locations",
    locationsLead: "Strategic geographic coverage across key cities in the Kingdom",
    ctaTitle: "Take the first step toward seamless asset recovery",
    ctaSubtitle:
      "Contact our team today to build a tailored collection plan for your portfolio.",
  },
  whyUs: {
    title: "Why Awaed?",
    description:
      "The values and standards that make Awaed Al-Raqiya the partner of choice for distressed asset management.",
    lead: "What guides our work every day",
    items: [],
  },
  story: {
    title: "Our story",
    description:
      "How Awaed Al-Raqiya Group became the integrated ecosystem for asset management and finance-entity debt collection.",
    lead: "From two licensed companies to a four-sector ecosystem",
    paragraphs: [
      "Awaed Al-Raqiya Group was established to meet a genuine market need: banks and finance companies require a specialized partner to manage distressed assets professionally and under strict regulatory standards.",
      "The Group launched with two licensed entities — SAMA-licensed Awaed Alaoula for finance-entity debt collection, and Ministry of Justice-licensed Al-Musanda Al-Raqiya for movable asset repossession and vehicle recovery.",
      "It has since expanded into four interconnected sectors covering the full distressed-asset lifecycle from collection through auction. The Group upholds the highest standards of confidentiality, professionalism, and compliance with SAMA regulations.",
    ],
    visionTitle: "Our vision",
    vision:
      "To be the leading and most trusted ecosystem in Saudi Arabia for distressed asset management — delivering integrated solutions that protect financiers’ rights, respect debtors’ dignity, and support financial-market stability.",
    missionTitle: "Our mission",
    mission:
      "To achieve the best outcomes for our banking and finance clients through an integrated services ecosystem that combines operational excellence with ethical and professional commitment, while safeguarding confidentiality and the rights of all parties.",
    valuesTitle: "Our values",
    valuesLead: "What guides our work every day",
    values: [
      {
        title: "Integrity & confidentiality",
        body: "We handle client data to the highest professional confidentiality standards, fully compliant with laws and regulations.",
      },
      {
        title: "Efficiency & professionalism",
        body: "A qualified team applying precise methodologies for the best results in the least time.",
      },
      {
        title: "Regulatory commitment",
        body: "Full adherence to SAMA supervision and all issued instructions.",
      },
      {
        title: "Sustainable innovation",
        body: "Continuous improvement and digital solutions aligned with market needs.",
      },
      {
        title: "Social responsibility",
        body: "Embedding the human dimension and contributing to community wellbeing.",
      },
    ],
  },
  partners: {
    title: "Our partners",
    description:
      "Awaed Al-Raqiya Group is proud of the trust of leading financial and financing institutions in Saudi Arabia.",
    lead: "Trusted by leading financial institutions",
    banksTitle: "Banks",
    banks: [
      "Al Rajhi Bank",
      "Saudi National Bank (SNB)",
      "Arab National Bank (ANB)",
      "Alinma Bank",
      "Bank Albilad",
      "Banque Saudi Fransi",
      "Bank AlJazira",
      "Bank AlEtimad",
    ],
    financeTitle: "Finance & leasing companies",
    finance: [
      "Abdul Latif Jameel Group",
      "Tamweely International",
      "Tayseer Finance",
      "Taajeer Finance",
      "Najek Finance",
      "Matager Finance",
      "Nayifat",
      "Bahader Trading",
    ],
    otherTitle: "Leasing, telecom & technology",
    other: [
      "Budget Saudi Arabia",
      "Kia Aljabr",
      "Taajeer International",
      "Taajeer Gulf",
      "Mobily",
      "Invygo",
      "Smart Car",
    ],
  },
  team: {
    title: "Our people",
    description:
      "Board members, executive leadership, and a multidisciplinary elite team.",
    lead: "Board of Directors and executive management",
    leadersTitle: "Leadership",
    leaders: [
      {
        role: "Chairman of the Board",
        name: "Mr. Faisal Saleh Malaekah",
        bio: "By the grace of God and the trust of our partners and clients, Awaed Al-Raqiya Group was founded for finance-entity debt collection. We continually strive to deliver distinguished service that supports financing-sector stability and collection efficiency in line with SAMA regulations.",
      },
      {
        role: "Board Member",
        name: "Mr. Mohammed Saleh Al-Amoudi",
        bio: "Amid rapid change in the financial sector, Awaed Al-Raqiya delivers smart, responsive solutions for specialized collection needs, built on solid professional and technical foundations. Excellence comes from a deep understanding of sector challenges.",
      },
      {
        role: "Marketing & Business Development Director",
        name: "Mr. Taher Al-Amoudi",
        bio: "Leads marketing and business development with more than twenty years of field experience across financial, commercial, and collection sectors. Holds a Master’s in Information Systems Management from the UK and a Bachelor’s in Marketing, with direct experience inside major Saudi financial institutions.",
      },
    ],
    specialtiesTitle: "Elite multidisciplinary teams",
    specialties: [
      "Collection & legal follow-up",
      "Accounting & business administration",
      "IT & digital systems",
      "Communication, negotiation & client management",
      "Transport, storage & asset operations",
    ],
    teamBlurb:
      "The Group operates through a carefully selected elite team combining advanced academic qualifications with deep field experience in collection, finance, law, communication, and negotiation.",
  },
  services: {
    title: "Our services",
    description:
      "Four linked sectors: debt collection, asset recovery, transport & storage, and vehicle auctions.",
    lead: "Four interconnected sectors",
    items: [
      {
        slug: "debt-collection",
        number: "01",
        title: "Distressed debt collection",
        summary:
          "The Group’s core engine — SAMA-licensed Awaed Alaoula for finance-entity debt collection.",
        description:
          "SAMA-licensed Awaed Alaoula delivers finance-entity debt collection through amicable, legal, and digital channels, supported by scientific analysis of NPL portfolios.",
        company: "Awaed Alaoula",
        bullets: [
          "Amicable collection via direct contact and professional negotiation",
          "Legal collection under applicable Saudi judicial procedures",
          "Digital collection via communications platforms and automated follow-up",
          "Scientific analysis and classification of distressed portfolios",
        ],
      },
      {
        slug: "asset-recovery",
        number: "02",
        title: "Movable asset recovery & repossession",
        summary:
          "Professional vehicle and movable-asset recovery — licensed by the Ministry of Justice.",
        description:
          "Al-Musanda Al-Raqiya recovers movable assets from distressed customers with high professional standards, minimal cost, and full care for client trust. Licensed by the Ministry of Justice for movable asset repossession and recovery of distressed vehicles.",
        company: "Al-Musanda Al-Raqiya",
        bullets: [
          "Movable asset recovery to high professional standards",
          "Minimal financial and psychological cost for parties",
          "Preservation of finance clients’ reputation and relationships",
          "Kingdom-wide geographic coverage",
        ],
      },
      {
        slug: "storage",
        number: "03",
        title: "Transport & storage",
        summary:
          "Transport fleet and strategic warehouses in major cities for vehicle storage and management.",
        description:
          "We provide flatbeds, carriers, and trailers to move client vehicles nationwide, with strategic warehouses in Jeddah, Riyadh, Dammam, Makkah, Jazan, and Madinah for storage and management of repossessed vehicles.",
        company: "Al-Musanda Al-Raqiya",
        bullets: [
          "Nationwide fleet of flatbeds, carriers, and trailers",
          "Warehouses in Jeddah, Riyadh, Dammam, Makkah, Jazan, Madinah",
          "Intake, registration, inspection, and full documentation on arrival",
          "Smart inventory management and periodic reports for finance entities",
          "Direct coordination with auctions to accelerate asset turnover",
        ],
      },
      {
        slug: "auctions",
        number: "04",
        title: "Vehicle auctions",
        summary:
          "Turning distressed assets into cash at the highest possible value through institutional and online auctions.",
        description:
          "The newest, highest value-add sector completes the distressed-asset lifecycle by converting assets into real cash value at the best achievable price via corporate and nationwide electronic auctions.",
        bullets: [
          "Corporate auctions for institutional sellers",
          "Electronic auctions open to participants across the Kingdom",
          "Maximizing financier returns through professional sale mechanisms",
          "Full integration with collection, recovery, and storage",
        ],
      },
    ],
  },
  khair: {
    title: "Awaed Khair initiative",
    description:
      "The social arm of Awaed Al-Raqiya Group — because every transaction can become an opportunity for good.",
    lead: "Because every transaction can become an opportunity for good",
    body: "Awaed Khair is the Group’s social arm, rooted in the belief that successful businesses create positive community impact — not only profit. In auctions, for example, the initiative receives an older vehicle, values and sells it, then channels the proceeds (or a portion) as a donation to an accredited charity — with the owner’s consent and via the official Ehsan platform.",
    partnersTitle: "Awaed Khair partners",
    partners: [
      "Ehsan platform — official government-accredited channel",
      "Ministry of Islamic Affairs — outreach via religious channels",
      "Charities accredited by the Ministry of Human Resources",
      "Zakat, Tax and Customs Authority",
    ],
    pillarsTitle: "Paths of giving",
    pillars: [
      {
        title: "Collection",
        body: "Coordination with charities to resolve insolvent-debtor cases and close hardship debts under Sharia guidelines.",
      },
      {
        title: "Repossession",
        body: "“Lift the Burden” program — enables vehicle owners to donate instead of facing claims, with donation certificates via Ehsan.",
      },
      {
        title: "Storage",
        body: "Warehouse space available to store in-kind donations for partner charities under value-exchange arrangements.",
      },
      {
        title: "Auctions",
        body: "Integrated charitable vehicle auctions — effortless sale, lasting reward.",
      },
    ],
  },
  contact: {
    title: "Contact us",
    description:
      "Reach Awaed Al-Raqiya Group — Jeddah, Awaed Alaoula and Al-Musanda Al-Raqiya.",
    lead: "We are here to serve our banking and finance partners",
  },
  request: {
    title: "Request a service",
    description:
      "Submit a request for collection, asset recovery, transport & storage, or auctions.",
    lead: "Tell us what you need and our specialized team will reach out",
  },
  legal: {
    privacyTitle: "Privacy Policy",
    privacyBody: [
      "Awaed Al-Raqiya Group is committed to protecting your personal data in accordance with applicable laws in the Kingdom of Saudi Arabia, including SAMA information-security requirements.",
      "We collect data necessary to deliver our services and improve communication, and share it with third parties only as required by law or service execution.",
      "For privacy inquiries, please contact us via the email listed on the contact page.",
    ],
    termsTitle: "Terms & Conditions",
    termsBody: [
      "By using this website you agree to these terms and conditions.",
      "Content is provided for informational purposes and does not constitute a binding offer except under formally signed contracts.",
      "The Group may update these terms without prior notice; continued use constitutes acceptance of updates.",
    ],
    cookiesTitle: "Cookie Policy",
    cookiesBody: [
      "This website uses cookies to improve performance, browsing experience, and usage analytics.",
      "You can control cookie settings in your browser. Disabling some cookies may affect site functionality.",
    ],
  },
};

ar.whyUs.items = ar.home.whyItems;
en.whyUs.items = en.home.whyItems;

export function getContent(locale: Locale): Content {
  return locale === "ar" ? ar : en;
}

export function getService(locale: Locale, slug: string) {
  return getContent(locale).services.items.find((s) => s.slug === slug);
}

export const serviceSlugs: ServiceSlug[] = [
  "debt-collection",
  "asset-recovery",
  "storage",
  "auctions",
];
