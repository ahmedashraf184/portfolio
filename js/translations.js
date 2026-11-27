/**
 * ============================================================================
 * BILINGUAL TRANSLATION DICTIONARY (EN / AR)
 * ============================================================================
 * Complete translations for every UI element on both index.html and
 * projects/project-template.html.
 * ============================================================================
 */

window.TRANSLATIONS = {
  en: {
    meta: {
      homeTitle: 'Ahmed Ashraf — UI/UX Designer Portfolio',
      homeDescription: 'Portfolio of Ahmed Ashraf, a UI/UX Designer crafting thoughtful, clean, and user-centered digital experiences.',
      caseStudyTitle: 'Case Study — Ahmed Ashraf | UI/UX Designer'
    },
    nav: {
      brand: 'Ahmed Ashraf',
      home: 'Home',
      about: 'About',
      education: 'Education',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      testimonials: 'Testimonials',
      services: 'Services',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      langSwitch: 'AR',
      langAria: 'Switch language to Arabic'
    },
    hero: {
      eyebrow: 'UI/UX DESIGNER • DIGITAL PRODUCT THINKER',
      title: 'AHMED ASHRAF',
      role: 'UI/UX Designer',
      intro: "I'm Ahmed Ashraf, a UI/UX Designer passionate about creating digital experiences that people love.",
      ctaWork: 'View My Work',
      ctaTalk: "Let's Talk",
      ctaCv: 'Download My CV',
      portraitLabel: 'Ahmed Ashraf Portrait',
      portraitPlaceholderTitle: 'Portrait Placeholder',
      portraitPlaceholderHint: 'Place photo at assets/images/profile/profile.jpg',
      scrollHint: 'Scroll to explore'
    },
    about: {
      label: '01 / ABOUT ME',
      heading: 'Designing with empathy, structure, and purpose.',
      lead: 'I combine analytical thinking from a Financial Accounting background with human-centered UI/UX design to create intuitive, well-structured digital products.',
      philosophyTitle: 'Design Philosophy',
      philosophyText: 'Great design feels effortless. Every screen should reduce cognitive load, clarify intent, and guide users smoothly toward their goals without visual noise.',
      approachTitle: 'Creative Approach',
      approachText: 'I start by understanding user pain points and business context, map clear information architecture and user flows, validate early wireframes, and polish reusable UI systems in Figma.',
      infoTitle: 'Profile Overview',
      infoNameLabel: 'Name',
      infoNameValue: 'Ahmed Ashraf',
      infoRoleLabel: 'Discipline',
      infoRoleValue: 'UI/UX Designer',
      infoEducationLabel: 'Background',
      infoEducationValue: 'B.Com, Mansoura University',
      infoFocusLabel: 'Primary Tool',
      infoFocusValue: 'Figma (Intermediate)',
      statsProjects: 'Case Studies',
      statsSkills: 'Core UX Skills',
      statsCertificates: 'UI/UX Certificates',
      statsServices: 'Design Services',
      highlightsTitle: 'Core Highlights'
    },
    education: {
      label: '02 / EDUCATION & CERTIFICATIONS',
      heading: 'Academic foundation & specialized design training.',
      subtitle: 'Combining structured analytical education with dedicated UI/UX design certifications.',
      academicBadge: 'Academic Degree',
      university: 'Mansoura University',
      faculty: 'Faculty of Commerce',
      majorLabel: 'Major',
      majorValue: 'Financial Accounting',
      statusLabel: 'Status',
      statusValue: 'Graduate',
      certsHeading: 'UI/UX Certifications',
      certPlaceholder: 'Certificate image can be added at:',
      viewCert: 'Preview Certificate',
      certModalClose: 'Close preview'
    },
    experience: {
      label: '03 / EXPERIENCE',
      heading: 'Training, collaboration & career readiness.',
      subtitle: 'Structured to distinguish professional employment, specialized training programs, and collaborative product work.',
      filterAll: 'All',
      filterEmployment: 'Employment',
      filterTraining: 'Training',
      filterCollaborative: 'Collaborative',
      typeLabels: {
        employment: 'Professional Employment',
        training: 'Training Program',
        collaborative: 'Collaborative Project'
      },
      emptyTitle: 'Ready for the next product team',
      emptyText: 'No entries added under this category yet. Update js/config.js to publish new roles or collaborative milestones.'
    },
    skills: {
      label: '04 / SKILLS & TOOLKIT',
      heading: 'Crafted workflows from research to design systems.',
      subtitle: 'Focused on clarity, usability, and scalable interface architecture.',
      figmaTitle: 'Figma',
      figmaLevel: 'Intermediate',
      figmaDesc: 'Auto Layout, interactive prototyping, component variants, tokens, and collaborative handoff.',
      uxHeading: 'Core UX & UI Competencies',
      items: [
        { name: 'UX Research', desc: 'User interviews, problem discovery, and synthesis of actionable insights.' },
        { name: 'User Personas', desc: 'Evidence-based archetypes capturing user goals, behaviors, and frustrations.' },
        { name: 'User Journey Maps', desc: 'End-to-end experience mapping to pinpoint friction and opportunity areas.' },
        { name: 'User Flows', desc: 'Logical task pathways ensuring minimal steps and clear decision states.' },
        { name: 'Information Architecture', desc: 'Structured content hierarchy and intuitive navigation taxonomies.' },
        { name: 'Wireframing', desc: 'Low-to-mid fidelity layouts focused on structure before visual styling.' },
        { name: 'Interactive Prototyping', desc: 'Clickable flows for realistic testing, validation, and stakeholder review.' },
        { name: 'Usability Testing', desc: 'Task-based evaluation to uncover friction and refine interface clarity.' },
        { name: 'UI Design', desc: 'Clean, modern visual systems with strong typography, contrast, and spacing.' },
        { name: 'Design Systems', desc: 'Consistent, reusable components, styles, and guidelines built to scale.' }
      ]
    },
    projects: {
      label: '05 / SELECTED WORK',
      heading: 'Projects & UX Case Studies',
      subtitle: 'Explore concept case studies and interface explorations rendered dynamically from js/projects.js.',
      filters: {
        all: 'All',
        'Mobile App': 'Mobile App',
        'Website': 'Website',
        'Dashboard': 'Dashboard',
        'UX Case Study': 'UX Case Study',
        'Other': 'Other'
      },
      viewCaseStudy: 'View Case Study',
      emptyTitle: 'No projects in this category yet',
      emptyText: 'Add project objects to js/projects.js to display them automatically in this Bento Grid.',
      thumbPlaceholder: 'Project Preview'
    },
    testimonials: {
      label: '06 / TESTIMONIALS',
      heading: 'Words from collaborators & peers.',
      subtitle: 'Feedback from people I have worked and trained alongside.'
    },
    services: {
      label: '07 / SERVICES',
      heading: 'How I can help your product.',
      subtitle: 'End-to-end design support tailored for web, mobile, and SaaS experiences.',
      items: [
        {
          title: 'UI/UX Design',
          desc: 'Holistic digital product design balancing user needs, usability, and clean modern aesthetics.'
        },
        {
          title: 'Mobile App Design',
          desc: 'Intuitive iOS and Android app interfaces crafted around thumb-friendly ergonomics and clear flows.'
        },
        {
          title: 'Website Design',
          desc: 'Responsive marketing sites and web platforms built with strong visual hierarchy and conversion clarity.'
        },
        {
          title: 'UX Research',
          desc: 'Structured discovery, persona modeling, journey mapping, and usability evaluation to reduce guesswork.'
        },
        {
          title: 'Wireframing & Prototyping',
          desc: 'Rapid structural wireframes and interactive Figma prototypes to test ideas before development.'
        },
        {
          title: 'Design Systems',
          desc: 'Scalable component libraries, typography scales, and UI foundations for consistent product growth.'
        }
      ]
    },
    contact: {
      label: '08 / GET IN TOUCH',
      heading: "Let's build something thoughtful together.",
      subtitle: 'Available for UI/UX opportunities, freelance collaborations, and product design conversations. Reach out directly or send a message below.',
      channelsTitle: 'Direct Channels',
      emailLabel: 'Email',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied!',
      whatsappLabel: 'WhatsApp',
      linkedinLabel: 'LinkedIn',
      behanceLabel: 'Behance',
      dribbbleLabel: 'Dribbble',
      formTitle: 'Send a Message',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your name',
      emailInputLabel: 'Your Email',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Project inquiry or opportunity',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project, timeline, or idea...',
      sendButton: 'Open in Email App',
      formNote: 'Static site notice: Submitting validates your message and opens your default email client via mailto (no data is stored on a server).',
      errors: {
        nameRequired: 'Please enter your name (at least 2 characters).',
        emailInvalid: 'Please enter a valid email address.',
        subjectRequired: 'Please enter a subject.',
        messageRequired: 'Please write a message (at least 10 characters).'
      },
      successMailto: 'Your email client has been triggered with your prepared message. You can also copy the email address directly.'
    },
    footer: {
      role: 'UI/UX Designer',
      tagline: 'Designing clear, human-centered interfaces with precision and intent.',
      quickNav: 'Navigation',
      socialTitle: 'Connect',
      backToTop: 'Back to top',
      copyrightPrefix: '©',
      copyrightSuffix: 'Ahmed Ashraf. All rights reserved.'
    },
    caseStudy: {
      backToProjects: 'Back to Projects',
      roleLabel: 'Role',
      categoryLabel: 'Category',
      toolsLabel: 'Tools',
      tagLabel: 'Type',
      prototypeBtn: 'Interactive Prototype',
      contentsTitle: 'Case Study Sections',
      prevProject: 'Previous Project',
      nextProject: 'Next Project',
      notFoundTitle: 'Case Study Not Found',
      notFoundDesc: 'The requested project could not be found in js/projects.js. Please return to the portfolio and select an available project.',
      returnHome: 'Return to Portfolio',
      sections: {
        overview: '01. Project Overview',
        goals: '02. Project Goals',
        problemStatement: '03. Problem Statement',
        uxResearch: '04. UX Research',
        userPersonas: '05. User Personas',
        userJourney: '06. User Journey',
        userFlow: '07. User Flow',
        informationArchitecture: '08. Information Architecture',
        wireframes: '09. Wireframes',
        uiDesign: '10. UI Design',
        interactivePrototype: '11. Interactive Prototype',
        finalSolution: '12. Final Solution'
      }
    }
  },

  ar: {
    meta: {
      homeTitle: 'أحمد أشرف — مصمم واجهة وتجربة المستخدم (UI/UX)',
      homeDescription: 'معرض أعمال أحمد أشرف، مصمم واجهة وتجربة المستخدم المتخصص في ابتكار تجارب رقمية حديثة وسلسة.',
      caseStudyTitle: 'دراسة حالة — أحمد أشرف | مصمم UI/UX'
    },
    nav: {
      brand: 'أحمد أشرف',
      home: 'الرئيسية',
      about: 'عني',
      education: 'التعليم',
      experience: 'الخبرات',
      skills: 'المهارات',
      projects: 'المشاريع',
      testimonials: 'التوصيات',
      services: 'الخدمات',
      contact: 'تواصل معي',
      menuOpen: 'فتح قائمة التنقل',
      menuClose: 'إغلاق قائمة التنقل',
      langSwitch: 'EN',
      langAria: 'التبديل إلى اللغة الإنجليزية'
    },
    hero: {
      eyebrow: 'مصمم UI/UX • تفكير تصميمي للمنتجات الرقمية',
      title: 'أحمد أشرف',
      role: 'مصمم واجهة وتجربة المستخدم',
      intro: 'أنا أحمد أشرف، مصمم واجهة وتجربة مستخدم شغوف بابتكار تجارب رقمية يحبها المستخدمون.',
      ctaWork: 'استعرض أعمالي',
      ctaTalk: 'لنتحدث',
      ctaCv: 'تحميل السيرة الذاتية',
      portraitLabel: 'صورة أحمد أشرف الشخصية',
      portraitPlaceholderTitle: 'مساحة الصورة الشخصية',
      portraitPlaceholderHint: 'أضف الصورة في assets/images/profile/profile.jpg',
      scrollHint: 'مرر للاستكشاف'
    },
    about: {
      label: '01 / نبذة عني',
      heading: 'تصميم يجمع بين التعاطف والوضوح والبنية المدروسة.',
      lead: 'أدمج بين التفكير التحليلي المكتسب من دراسة المحاسبة المالية ومبادئ تصميم تجربة وواجهة المستخدم المتمحورة حول الإنسان لبناء منتجات رقمية واضحة وسلسة.',
      philosophyTitle: 'فلسفة التصميم',
      philosophyText: 'التصميم الجيد يبدو بديهياً وسلساً. كل شاشة يجب أن تقلل الجهد الذهني، وتوضح الهدف، وتوجه المستخدم بسلاسة دون تعقيد بصري.',
      approachTitle: 'منهجية العمل الإبداعي',
      approachText: 'أبدأ بفهم احتياجات المستخدم وسياق المنتج، ثم أبني هندسة المعلومات وتدفقات المستخدم، وأختبر المخططات الهيكلية مبكراً، وصولاً إلى تصميم واجهات وأنظمة قابلة لإعادة الاستخدام في Figma.',
      infoTitle: 'نظرة عامة',
      infoNameLabel: 'الاسم',
      infoNameValue: 'أحمد أشرف',
      infoRoleLabel: 'التخصص',
      infoRoleValue: 'مصمم UI/UX',
      infoEducationLabel: 'المؤهل',
      infoEducationValue: 'بكالوريوس التجارة — جامعة المنصورة',
      infoFocusLabel: 'الأداة الأساسية',
      infoFocusValue: 'Figma (متوسط)',
      statsProjects: 'دراسات الحالة',
      statsSkills: 'مهارات UX الأساسية',
      statsCertificates: 'شهادات UI/UX',
      statsServices: 'خدمات التصميم',
      highlightsTitle: 'نقاط القوة'
    },
    education: {
      label: '02 / التعليم والشهادات',
      heading: 'أساس أكاديمي وتدريب متخصص في التصميم.',
      subtitle: 'الجمع بين الدراسة التحليلية المنظمة والتأهيل العملي في تصميم واجهة وتجربة المستخدم.',
      academicBadge: 'المؤهل الجامعي',
      university: 'جامعة المنصورة',
      faculty: 'كلية التجارة',
      majorLabel: 'التخصص',
      majorValue: 'المحاسبة المالية',
      statusLabel: 'الحالة',
      statusValue: 'خريج',
      certsHeading: 'شهادات UI/UX المعتمدة',
      certPlaceholder: 'يمكن إضافة صورة الشهادة لاحقاً في:',
      viewCert: 'معاينة الشهادة',
      certModalClose: 'إغلاق المعاينة'
    },
    experience: {
      label: '03 / الخبرات والتدريب',
      heading: 'التدريب والتعاون والجاهزية المهنية.',
      subtitle: 'بنية مرنة تميّز بوضوح بين الخبرة الوظيفية، البرامج التدريبية المتخصصة، والمشاريع التعاونية.',
      filterAll: 'الكل',
      filterEmployment: 'العمل المهني',
      filterTraining: 'التدريب',
      filterCollaborative: 'مشاريع تعاونية',
      typeLabels: {
        employment: 'خبرة مهنية',
        training: 'برنامج تدريبي',
        collaborative: 'مشروع تعاوني'
      },
      emptyTitle: 'جاهز للانضمام إلى فرق المنتجات الرقمية',
      emptyText: 'لا توجد عناصر مضافة في هذا التصنيف حالياً. يمكنك تحديث ملف js/config.js لإضافة الخبرات الجديدة بسهولة.'
    },
    skills: {
      label: '04 / المهارات والأدوات',
      heading: 'مسار عمل متكامل من البحث إلى أنظمة التصميم.',
      subtitle: 'تركيز على الوضوح، سهولة الاستخدام، وقابلية التوسع في الواجهات.',
      figmaTitle: 'Figma',
      figmaLevel: 'مستوى متوسط',
      figmaDesc: 'التخطيط التلقائي (Auto Layout)، النماذج التفاعلية، المتغيرات والمكونات، وتجهيز الملفات للتطوير.',
      uxHeading: 'مهارات تجربة وواجهة المستخدم الأساسية',
      items: [
        { name: 'أبحاث تجربة المستخدم (UX Research)', desc: 'مقابلات المستخدمين، استكشاف المشكلات، واستخلاص رؤى قابلة للتطبيق.' },
        { name: 'شخصيات المستخدمين (User Personas)', desc: 'نماذج مستندة إلى البحث توضح أهداف المستخدمين وسلوكهم وتحدياتهم.' },
        { name: 'خرائط رحلة المستخدم (User Journey Maps)', desc: 'تتبع تجربة المستخدم خطوة بخطوة لتحديد نقاط الاحتكاك وفرص التحسين.' },
        { name: 'تدفقات المستخدم (User Flows)', desc: 'رسم المسارات المنطقية لإتمام المهام بأقل خطوات ممكنة وبوضوح تام.' },
        { name: 'هندسة المعلومات (Information Architecture)', desc: 'تنظيم المحتوى وبناء هيكل تنقل بديهي يسهل الوصول للمعلومات.' },
        { name: 'التخطيط الهيكلي (Wireframing)', desc: 'تصميم الهياكل الأولية للتركيز على البنية والوظيفة قبل التفاصيل البصرية.' },
        { name: 'النماذج الأولية التفاعلية (Interactive Prototyping)', desc: 'بناء نماذج قابلة للنقر لاختبار الأفكار ومراجعتها بشكل واقعي.' },
        { name: 'اختبار سهولة الاستخدام (Usability Testing)', desc: 'تقييم أداء الواجهات عبر مهام حقيقية لاكتشاف العقبات وتحسين التجربة.' },
        { name: 'تصميم الواجهات (UI Design)', desc: 'تصميم واجهات عصرية نظيفة تعتمد على التباين والخطوط والمسافات المتوازنة.' },
        { name: 'أنظمة التصميم (Design Systems)', desc: 'بناء مكتبات مكونات وأنماط متسقة قابلة لإعادة الاستخدام والتوسع.' }
      ]
    },
    projects: {
      label: '05 / أعمال مختارة',
      heading: 'المشاريع ودراسات الحالة',
      subtitle: 'استعرض مشاريع ودراسات حالة تصميمية يتم عرضها ديناميكياً من ملف js/projects.js.',
      filters: {
        all: 'الكل',
        'Mobile App': 'تطبيق جوال',
        'Website': 'موقع ويب',
        'Dashboard': 'لوحة تحكم',
        'UX Case Study': 'دراسة حالة UX',
        'Other': 'أخرى'
      },
      viewCaseStudy: 'عرض دراسة الحالة',
      emptyTitle: 'لا توجد مشاريع في هذا التصنيف حالياً',
      emptyText: 'أضف المشاريع داخل مصفوفة البيانات في js/projects.js لتظهر تلقائياً في الشبكة.',
      thumbPlaceholder: 'معاينة المشروع'
    },
    testimonials: {
      label: '06 / التوصيات',
      heading: 'آراء الزملاء والشركاء في العمل.',
      subtitle: 'انطباعات من أشخاص تعاونت أو تدربت معهم.'
    },
    services: {
      label: '07 / الخدمات',
      heading: 'كيف يمكنني المساهمة في منتجك الرقمي.',
      subtitle: 'خدمات تصميم متكاملة لتطبيقات الجوال، المواقع الإلكترونية، ولوحات التحكم.',
      items: [
        {
          title: 'تصميم واجهة وتجربة المستخدم (UI/UX)',
          desc: 'تصميم منتجات رقمية متكاملة توازن بين احتياجات المستخدم وسهولة الاستخدام والجاذبية البصرية.'
        },
        {
          title: 'تصميم تطبيقات الجوال',
          desc: 'واجهات تطبيقات iOS و Android مصممة لراحة الاستخدام اليومي وسلاسة التدفق.'
        },
        {
          title: 'تصميم المواقع الإلكترونية',
          desc: 'مواقع ومنصات ويب متجاوبة بتسلسل بصري قوي يعزز الوضوح وتفاعل الزوار.'
        },
        {
          title: 'أبحاث تجربة المستخدم (UX Research)',
          desc: 'استكشاف معمق، بناء الشخصيات، رسم الرحلات، وتقييم القابلية للاستخدام لاتخاذ قرارات مبنية على فهم حقيقي.'
        },
        {
          title: 'التخطيط الهيكلي والنماذج التفاعلية',
          desc: 'تحويل الأفكار إلى مخططات هيكلية واضحة ونماذج تفاعلية في Figma لاختبارها قبل التطوير.'
        },
        {
          title: 'أنظمة التصميم (Design Systems)',
          desc: 'مكتبات مكونات وأدلة بصرية متناسقة تضمن توحيد الهوية وتسريع تطوير المنتج.'
        }
      ]
    },
    contact: {
      label: '08 / تواصل معي',
      heading: 'لنصمم معاً تجربة رقمية متميزة.',
      subtitle: 'متاح لفرص العمل في مجال UI/UX، التعاون المستقل، ومناقشة تصميم المنتجات الرقمية. يمكنك التواصل مباشرة أو عبر النموذج التالي.',
      channelsTitle: 'قنوات التواصل المباشر',
      emailLabel: 'البريد الإلكتروني',
      copyEmail: 'نسخ البريد',
      copiedEmail: 'تم النسخ!',
      whatsappLabel: 'واتساب',
      linkedinLabel: 'لينكدإن',
      behanceLabel: 'بيهانس',
      dribbbleLabel: 'دريبل',
      formTitle: 'أرسل رسالة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك',
      emailInputLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'الموضوع',
      subjectPlaceholder: 'استفسار عن مشروع أو فرصة عمل',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب تفاصيل مشروعك أو رسالتك هنا...',
      sendButton: 'فتح في تطبيق البريد',
      formNote: 'ملاحظة للموقع الثابت: يتحقق النموذج من صحة الحقول ثم يفتح تطبيق البريد الافتراضي لديك عبر mailto (لا يتم حفظ البيانات على خادم).',
      errors: {
        nameRequired: 'يرجى إدخال الاسم (حرفان على الأقل).',
        emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
        subjectRequired: 'يرجى كتابة موضوع الرسالة.',
        messageRequired: 'يرجى كتابة رسالة (10 أحرف على الأقل).'
      },
      successMailto: 'تم تجهيز رسالتك وفتح تطبيق البريد الإلكتروني. يمكنك أيضاً نسخ البريد الإلكتروني مباشرة.'
    },
    footer: {
      role: 'مصمم واجهة وتجربة المستخدم (UI/UX)',
      tagline: 'تصميم واجهات رقمية واضحة ومتمحورة حول الإنسان بدقة وعناية.',
      quickNav: 'روابط سريعة',
      socialTitle: 'التواصل',
      backToTop: 'العودة للأعلى',
      copyrightPrefix: '©',
      copyrightSuffix: 'أحمد أشرف. جميع الحقوق محفوظة.'
    },
    caseStudy: {
      backToProjects: 'العودة إلى المشاريع',
      roleLabel: 'الدور',
      categoryLabel: 'التصنيف',
      toolsLabel: 'الأدوات',
      tagLabel: 'النوع',
      prototypeBtn: 'النموذج التفاعلي',
      contentsTitle: 'أقسام دراسة الحالة',
      prevProject: 'المشروع السابق',
      nextProject: 'المشروع التالي',
      notFoundTitle: 'لم يتم العثور على دراسة الحالة',
      notFoundDesc: 'المشروع المطلوب غير موجود في ملف js/projects.js. يرجى العودة إلى المعرض واختيار مشروع متاح.',
      returnHome: 'العودة إلى المعرض',
      sections: {
        overview: '01. نظرة عامة على المشروع',
        goals: '02. أهداف المشروع',
        problemStatement: '03. تحديد المشكلة',
        uxResearch: '04. أبحاث تجربة المستخدم',
        userPersonas: '05. شخصيات المستخدمين',
        userJourney: '06. رحلة المستخدم',
        userFlow: '07. تدفق المستخدم',
        informationArchitecture: '08. هندسة المعلومات',
        wireframes: '09. المخططات الهيكلية (Wireframes)',
        uiDesign: '10. تصميم الواجهات (UI Design)',
        interactivePrototype: '11. النموذج الأولي التفاعلي',
        finalSolution: '12. الحل النهائي'
      }
    }
  }
};
