/**
 * ============================================================================
 * PROJECTS & CASE STUDIES DATA
 * ============================================================================
 * Add, edit, or remove projects in PROJECTS_DATA below.
 * Every entry automatically renders in the Bento Grid on index.html and gets
 * a dedicated dynamic Case Study view at:
 *   projects/project-template.html?id=<project.id>
 *
 * Supported categories:
 *   'Mobile App' | 'Website' | 'Dashboard' | 'UX Case Study' | 'Other'
 *
 * Supported Bento Grid sizes:
 *   'wide' (2 cols on desktop) | 'tall' (2 rows on desktop) | 'standard'
 *
 * Case Study Sections (all optional — only sections with provided data render):
 *   overview, goals, problemStatement, uxResearch, userPersonas, userJourney,
 *   userFlow, informationArchitecture, wireframes, uiDesign,
 *   interactivePrototype, finalSolution
 * ============================================================================
 */

window.PROJECTS_DATA = [
  {
    id: 'masar-budget-mobile-app',
    category: 'Mobile App',
    bentoSize: 'wide',
    thumbnail: 'assets/images/projects/project-masar-mobile.svg',
    title: {
      en: 'Masar — Personal Expense & Budgeting App',
      ar: 'مسار — تطبيق إدارة المصروفات والميزانية الشخصية'
    },
    shortDescription: {
      en: 'A clean mobile finance concept designed to help young professionals track daily spending, categorize budgets, and build saving habits effortlessly.',
      ar: 'مفهوم لتطبيق مالي يمكّن المستخدمين من تتبع المصروفات اليومية، تقسيم الميزانية، وبناء عادات ادخار بسهولة ووضوح.'
    },
    tag: {
      en: 'Concept Case Study',
      ar: 'دراسة حالة تصميمية'
    },
    role: {
      en: 'UI/UX Designer',
      ar: 'مصمم UI/UX'
    },
    tools: ['Figma', 'User Flows', 'Wireframing', 'Design System'],
    prototypeUrl: '',
    caseStudy: {
      overview: {
        en: 'Masar is an end-to-end UI/UX concept exploring how personal finance apps can reduce anxiety around daily expense tracking. By pairing rapid 2-tap expense logging with clear category caps, users gain immediate visibility without complex spreadsheets.',
        ar: 'مسار هو مشروع تصميمي متكامل يستكشف كيف يمكن لتطبيقات الإدارة المالية تقليل التوتر المرتبط بتتبع المصروفات اليومية، عبر تسجيل سريع بضغطتين ومؤشرات واضحة للإنفاق.'
      },
      goals: {
        items: {
          en: [
            'Make daily expense logging take under 5 seconds.',
            'Present monthly budget health at a glance without clutter.',
            'Establish a calm dark-first visual system with high numerical legibility.'
          ],
          ar: [
            'تسجيل المصروفات اليومية في أقل من 5 ثوانٍ.',
            'عرض حالة الميزانية الشهرية بلمحة سريعة دون ازدحام بصري.',
            'بناء نظام بصري هادئ يضمن وضوح الأرقام والمؤشرات.'
          ]
        }
      },
      problemStatement: {
        en: 'Many budgeting apps overwhelm first-time users with dense financial charts, complex onboarding, and multi-step entry forms, leading to abandonment within the first week.',
        ar: 'تعاني العديد من تطبيقات الميزانية من تعقيد شاشات البداية وكثرة الرسوم البيانية المربكة، مما يؤدي إلى توقف المستخدمين عن استخدامها خلال الأسبوع الأول.'
      },
      uxResearch: {
        en: 'Conducted informal interviews and competitive analysis across 5 popular budgeting apps to identify friction points around manual entry fatigue and unclear remaining balances.',
        ar: 'تم إجراء تحليل تنافسي لخمسة تطبيقات ميزانية شائعة ومقابلات استكشافية لتحديد نقاط الصعوبة في إدخال المصروفات وفهم الرصيد المتبقي.'
      },
      userPersonas: {
        items: {
          en: [
            'Karim, 25 — Recent graduate managing his first monthly salary and trying to separate essentials from discretionary spending.',
            'Nour, 29 — Freelancer needing clear weekly caps across irregular income cycles.'
          ],
          ar: [
            'كريم، 25 عاماً — خريج حديث يدير راتبه الشهري الأول ويسعى للفصل بين الأساسيات والكماليات.',
            'نور، 29 عاماً — تعمل بشكل حر وتحتاج إلى حدود إنفاق أسبوعية واضحة مع الدخل المتغير.'
          ]
        }
      },
      userJourney: {
        en: 'Mapped the 4-stage journey from morning coffee purchase to end-of-month review, streamlining the critical "log expense" moment into a floating quick-add sheet.',
        ar: 'تم رسم رحلة المستخدم عبر أربع مراحل من لحظة الشراء اليومي وحتى مراجعة نهاية الشهر، مع اختصار خطوة الإضافة في نافذة سريعة مباشرة.'
      },
      userFlow: {
        en: 'Home Dashboard -> Quick Add (+) -> Amount Keypad -> Category Chip -> Confirm -> Updated Remaining Budget.',
        ar: 'الشاشة الرئيسية ← زر الإضافة السريعة (+) ← لوحة الأرقام ← اختيار الفئة ← تأكيد ← تحديث الميزانية المتبقية.'
      },
      informationArchitecture: {
        en: 'Organized into four primary bottom-tab destinations: Overview, Transactions, Budgets, and Savings Goals, keeping secondary settings neatly tucked in Profile.',
        ar: 'تنظيم التطبيق في أربعة أقسام رئيسية: النظرة العامة، المعاملات، الميزانيات، وأهداف الادخار، مع فصل الإعدادات في تبويب جانبي.'
      },
      wireframes: {
        en: 'Iterated low-fidelity wireframes in Figma to validate thumb-reach zones for the numeric keypad and category selector before committing to visual styling.',
        ar: 'تصميم مخططات هيكلية أولية في Figma للتحقق من سهولة الوصول بالإبهام للوحة الأرقام واختيار الفئات قبل مرحلة التصميم البصري.'
      },
      uiDesign: {
        en: 'Crafted high-contrast dark surfaces (#0B0E14) paired with calm electric blue progress indicators and tabular numerals for crisp alignment.',
        ar: 'تصميم واجهات داكنة عالية التباين مع مؤشرات تقدم باللون الأزرق الكهربائي وأرقام متناسقة لسهولة القراءة.'
      },
      interactivePrototype: {
        en: 'Built clickable flows covering onboarding, quick expense entry, and budget threshold warnings using Figma interactive components.',
        ar: 'بناء نموذج تفاعلي في Figma يغطي شاشات البداية، الإضافة السريعة، وتنبيهات الاقتراب من حد الميزانية.'
      },
      finalSolution: {
        en: 'A streamlined mobile budgeting experience that prioritizes speed of entry and calm financial clarity over feature bloat.',
        ar: 'تجربة تطبيق ميزانية مرنة وسريعة تركز على بساطة الإدخال ووضوح الوضع المالي بعيداً عن التعقيد.'
      }
    }
  },
  {
    id: 'pulse-saas-analytics-dashboard',
    category: 'Dashboard',
    bentoSize: 'tall',
    thumbnail: 'assets/images/projects/project-pulse-dashboard.svg',
    title: {
      en: 'Pulse — SaaS Operations & Metrics Dashboard',
      ar: 'بالس — لوحة تحكم مؤشرات وتشغيل منصات SaaS'
    },
    shortDescription: {
      en: 'Modular B2B analytics workspace prioritizing scannable KPIs, team activity feeds, and customizable data tables.',
      ar: 'مساحة عمل تحليلية معيارية تركز على وضوح مؤشرات الأداء الرئيسية وجداول البيانات القابلة للتخصيص.'
    },
    tag: {
      en: 'Concept Case Study',
      ar: 'دراسة حالة تصميمية'
    },
    role: {
      en: 'UI/UX Designer',
      ar: 'مصمم UI/UX'
    },
    tools: ['Figma', 'Information Architecture', 'Design Systems'],
    caseStudy: {
      overview: {
        en: 'Pulse explores how operations teams monitor subscription health, active sessions, and support queues in a single calm workspace without getting lost in nested menus.',
        ar: 'يستكشف مشروع بالس كيفية متابعة فرق التشغيل لمؤشرات الاشتراكات والجلسات النشطة وتذاكر الدعم في لوحة واحدة هادئة ومنظمة.'
      },
      problemStatement: {
        en: 'Enterprise dashboards frequently pack too many widgets above the fold with inconsistent spacing, making critical anomalies hard to spot quickly.',
        ar: 'تكتظ لوحات التحكم التقليدية بالعديد من البطاقات المتزاحمة، مما يصعّب اكتشاف التغييرات المهمة بسرعة.'
      },
      informationArchitecture: {
        en: 'Designed a collapsible left rail for workspace switching, paired with sticky global date/segment filters across all metric views.',
        ar: 'تصميم قائمة جانبية قابلة للطي مع شريط تصفية زمني ثابت يطبق على جميع المؤشرات.'
      },
      uiDesign: {
        en: 'Developed an 8px spacing grid, reusable KPI cards, status pills, and responsive data table states (default, hover, empty, loading).',
        ar: 'اعتماد شبكة مسافات 8px ومكونات بطاقات مؤشرات قابلة لإعادة الاستخدام مع تصميم جميع حالات الجداول.'
      },
      finalSolution: {
        en: 'A structured, scalable dashboard system ready for developer handoff with clear typography hierarchy and component variants.',
        ar: 'نظام لوحة تحكم منظم وقابل للتوسع وجاهز للتسليم البرمجي بتسلسل بصري واضح.'
      }
    }
  },
  {
    id: 'khatwa-learning-website',
    category: 'Website',
    bentoSize: 'standard',
    thumbnail: 'assets/images/projects/project-khatwa-website.svg',
    title: {
      en: 'Khatwa — Digital Design Learning Platform',
      ar: 'خطوة — منصة تعليمية لتعلّم التصميم الرقمي'
    },
    shortDescription: {
      en: 'Responsive web platform concept structured to guide Arabic & English learners through curated UI/UX tracks and project critiques.',
      ar: 'مفهوم لمنصة ويب متجاوبة ترشد المتعلمين عبر مسارات UI/UX منظمة وتقييمات عملية للمشاريع.'
    },
    tag: {
      en: 'Concept Case Study',
      ar: 'دراسة حالة تصميمية'
    },
    role: {
      en: 'UI/UX Designer',
      ar: 'مصمم UI/UX'
    },
    tools: ['Figma', 'Responsive Web', 'Wireframing'],
    caseStudy: {
      overview: {
        en: 'Khatwa is a web experience concept designed for aspiring designers looking for structured learning roadmaps rather than scattered video playlists.',
        ar: 'خطوة هو مفهوم منصة ويب لمساعدة المصممين المبتدئين على اتباع مسارات تعليمية واضحة بدلاً من التشتت بين الدروس العشوائية.'
      },
      goals: {
        items: {
          en: [
            'Clarify track progression from fundamentals to portfolio review.',
            'Support seamless bilingual (RTL/LTR) reading layouts.',
            'Highlight course outcomes with honest, scannable syllabi.'
          ],
          ar: [
            'توضيح تسلسل المسار التعليمي من الأساسيات حتى بناء المعرض.',
            'دعم القراءة السلسة باللغتين العربية والإنجليزية.',
            'عرض محتوى الدورات ومخرجاتها بشكل منظم وواضح.'
          ]
        }
      },
      wireframes: {
        en: 'Created desktop (1440px) and mobile (375px) wireframes to ensure syllabus accordions and track cards adapt smoothly without horizontal scroll.',
        ar: 'تصميم مخططات هيكلية لسطح المكتب والهاتف لضمان استجابة البطاقات وقوائم المناهج بسلاسة.'
      },
      uiDesign: {
        en: 'Balanced editorial typography with focused electric-blue calls to action and accessible contrast across all card states.',
        ar: 'موازنة الخطوط التحريرية مع أزرار تفاعل واضحة وتباين لوني مريح للعين.'
      }
    }
  },
  {
    id: 'clinic-booking-ux-study',
    category: 'UX Case Study',
    bentoSize: 'standard',
    thumbnail: 'assets/images/projects/project-clinic-ux.svg',
    title: {
      en: 'Riaya — Outpatient Appointment Booking UX',
      ar: 'رعاية — دراسة تجربة حجز المواعيد الطبية'
    },
    shortDescription: {
      en: 'UX case study tackling appointment drop-off by simplifying specialty search, slot selection, and confirmation clarity.',
      ar: 'دراسة حالة لتجربة المستخدم تعالج تسرب المرضى أثناء الحجز عبر تبسيط البحث عن التخصص واختيار الموعد.'
    },
    tag: {
      en: 'UX Research & Flow',
      ar: 'دراسة تجربة مستخدم'
    },
    role: {
      en: 'UX Researcher & Designer',
      ar: 'باحث ومصمم UX'
    },
    tools: ['UX Research', 'User Journey', 'Usability Testing', 'Figma'],
    caseStudy: {
      overview: {
        en: 'Riaya investigates why patients abandon online clinic booking flows and redesigns the 3-step booking sequence around clarity, accessibility, and reassurance.',
        ar: 'تدرس "رعاية" أسباب تراجع المرضى عن إتمام حجوزات العيادات إلكترونياً، وتعيد تصميم مسار الحجز في ثلاث خطوات واضحة.'
      },
      problemStatement: {
        en: 'Users often face unclear doctor availability, mandatory account creation before seeing time slots, and ambiguous confirmation feedback.',
        ar: 'يواجه المستخدمون غالباً غموضاً في المواعيد المتاحة وإلزاماً بإنشاء حساب قبل رؤية الأوقات، مع ضعف رسائل التأكيد.'
      },
      uxResearch: {
        en: 'Evaluated common booking patterns and mapped user frustrations across ages 22–55, uncovering the need for guest slot preview and larger tap targets.',
        ar: 'تحليل أنماط الحجز الشائعة ورصد تحديات المستخدمين من مختلف الأعمار، مما أبرز أهمية معاينة المواعيد قبل التسجيل.'
      },
      userFlow: {
        en: 'Search Specialty -> Compare Nearest Slots -> Enter Patient Contact -> Instant Confirmation Summary & Calendar Save.',
        ar: 'اختيار التخصص ← مقارنة أقرب المواعيد ← إدخال بيانات التواصل ← ملخص تأكيد فوري.'
      },
      interactivePrototype: {
        en: 'Tested interactive wireframes in Figma with 5 peer reviewers to refine date-picker labels and reduce booking completion time.',
        ar: 'اختبار النماذج الأولية التفاعلية في Figma مع 5 مراجعين لتحسين تسميات اختيار التاريخ وتقليل زمن إتمام الحجز.'
      },
      finalSolution: {
        en: 'A transparent, accessible booking flow that lets patients see real availability first and complete reservations in under a minute.',
        ar: 'مسار حجز واضح وسهل الوصول يتيح للمريض رؤية المواعيد المتاحة أولاً وإتمام الحجز في أقل من دقيقة.'
      }
    }
  }
];
