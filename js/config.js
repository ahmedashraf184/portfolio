/**
 * ============================================================================
 * SITE CONFIGURATION & EDITABLE DATA
 * ============================================================================
 * Update your personal details, contact links, CV path, certificate images,
 * and experience entries in this single file.
 * ============================================================================
 */

window.SITE_CONFIG = {
  // Personal Identity & Assets
  profile: {
    imagePath: 'assets/images/profile/profile.jpg',
    cvPath: 'assets/documents/Ahmed-Ashraf-CV.pdf',
    cvFileName: 'Ahmed-Ashraf-CV.pdf',
    initials: 'AA',
    location: {
      en: 'Egypt',
      ar: 'مصر'
    },
    availability: {
      en: 'Open to UI/UX Opportunities',
      ar: 'متاح لفرص تصميم UI/UX'
    }
  },

  // All Contact & Social Details (Editable in one place)
  contact: {
    email: 'elmorsy401@gmail.com', // Replace with your personal email
    whatsappNumber: '201552920915', // Digits only with country code, e.g. 201012345678
    whatsappDisplay: '201552920915',
    linkedin: 'https://www.linkedin.com/', // Replace with your LinkedIn profile URL
    behance: 'https://www.behance.net/',   // Replace with your Behance portfolio URL
    dribbble: 'https://dribbble.com/'      // Replace with your Dribbble profile URL
  },

  // Education & Certifications (Factual records + optional certificate image paths)
  certificates: [
    {
      id: 'nti',
      image: 'assets/images/certificates/nti-certificate.jpg',
      issuer: {
        en: 'NTI (National Telecommunication Institute)',
        ar: 'المعهد القومي للاتصالات (NTI)'
      },
      title: {
        en: 'UI/UX Design Certificate',
        ar: 'شهادة تصميم واجهة وتجربة المستخدم (UI/UX)'
      },
      description: {
        en: 'Intensive hands-on training covering user research, wireframing, visual hierarchy, Figma prototyping, and usability principles.',
        ar: 'تدريب عملي مكثف شمل أبحاث المستخدم، التخطيط الهيكلي، التسلسل البصري، النماذج التفاعلية عبر Figma، ومبادئ سهولة الاستخدام.'
      }
    },
    {
      id: 'experince',
      image: 'assets/images/certificates/experince-certificate.jpg',
      issuer: {
        en: 'Experince',
        ar: 'Experince'
      },
      title: {
        en: 'UI/UX Design Certificate',
        ar: 'شهادة تصميم واجهة وتجربة المستخدم (UI/UX)'
      },
      description: {
        en: 'Applied UI/UX design program focused on user flows, design systems, responsive interfaces, and end-to-end product thinking.',
        ar: 'برنامج تطبيقي في تصميم UI/UX ركز على تدفقات المستخدم، أنظمة التصميم، الواجهات المتجاوبة، والتفكير المتكامل للمنتجات الرقمية.'
      }
    }
  ],

  /**
   * Experience Timeline Entries
   * Supported types:
   * - 'employment'    : Professional Employment
   * - 'training'      : Training & Programs
   * - 'collaborative' : Collaborative Projects
   *
   * Note: Only verified training tracks are included by default.
   * Add new employment or collaborative objects below when available.
   */
  experience: [
    {
      id: 'exp-nti-training',
      type: 'training',
      organization: {
        en: 'National Telecommunication Institute (NTI)',
        ar: 'المعهد القومي للاتصالات (NTI)'
      },
      role: {
        en: 'UI/UX Design Trainee',
        ar: 'متدرب تصميم واجهة وتجربة المستخدم (UI/UX)'
      },
      period: {
        en: 'Completed Training',
        ar: 'برنامج تدريبي مكتمل'
      },
      summary: {
        en: 'Completed structured UX research, information architecture, wireframing, high-fidelity UI design, and interactive Figma prototyping exercises.',
        ar: 'إتمام تدريبات منهجية في أبحاث تجربة المستخدم، هندسة المعلومات، التخطيط الهيكلي، تصميم الواجهات عالية الدقة، والنماذج التفاعلية في Figma.'
      },
      highlights: {
        en: ['UX Research', 'Wireframing', 'Figma Prototyping'],
        ar: ['أبحاث UX', 'التخطيط الهيكلي', 'النماذج التفاعلية Figma']
      }
    },
    {
      id: 'exp-experince-training',
      type: 'training',
      organization: {
        en: 'Experince',
        ar: 'Experince'
      },
      role: {
        en: 'UI/UX Design Program Participant',
        ar: 'مشارك في برنامج تصميم UI/UX'
      },
      period: {
        en: 'Completed Program',
        ar: 'برنامج مكتمل'
      },
      summary: {
        en: 'Practiced human-centered problem solving, user journey mapping, component-driven UI systems, and usability review workflows.',
        ar: 'ممارسة حل المشكلات المتمحور حول الإنسان، رسم رحلة المستخدم، بناء أنظمة مكونات الواجهة، ومراجعة سهولة الاستخدام.'
      },
      highlights: {
        en: ['User Flows', 'UI Design', 'Design Systems'],
        ar: ['تدفقات المستخدم', 'تصميم الواجهات', 'أنظمة التصميم']
      }
    }
  ]
};
