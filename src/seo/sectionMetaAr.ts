import type {SectionId} from './sectionMeta';

export interface SectionSeoArConfig {
  title: string;
  description: string;
  keywords: string;
  ogImageAlt: string;
  breadcrumbName: string;
}

export const SECTION_SEO_AR_BY_ID: Record<SectionId, SectionSeoArConfig> = {
  top: {
    title: 'تحليلات الفيديو بالذكاء الاصطناعي وحلول السلامة المهنية (HSE AI) | GSD مصر',
    description:
      'تحليلات الفيديو بالذكاء الاصطناعي، وحلول السلامة الصناعية (HSE AI)، ودمج الذكاء الاصطناعي بكاميرات CCTV، وكشف مهمات الوقاية، وأتمتة QHSE ومعالجة الوثائق الذكية.',
    keywords:
      'AI, AI Enterprise Solutions Provider, مزود حلول الذكاء الاصطناعي للمؤسسات, AI Video Analytics, HSE AI Solutions, AI Safety, CCTV, VAAS, Video Analytics, Computer Vision, AI Security, Artificial Intel, Industrial HSE, Occupational Health & Safety, PPE Detection, Oil & Gas Safety, Predictive Safety Analytics, CCTV AI Integration, QHSE Automation, Intelligent Document Processing, People Counting & Heatmaps, Retail Video Analytics, Mobile Phone Detection, Industrial Safety AI, السلامة المهنية بالذكاء الاصطناعي مصر, كشف مهمات الوقاية PPE, تحليل الفيديو الصناعي للحريق والدخان, مراقبة الأوناش العلوية, GSD Technologies مصر',
    ogImageAlt: 'غرفة عمليات الذكاء الاصطناعي وتحليل الفيديو التابعة لشركة GSD Technologies',
    breadcrumbName: 'GSD Technologies مصر',
  },
  ecosystem: {
    title: 'منظومة AI Video Analytics وVAAS وأتمتة QHSE ومعالجة الوثائق | GSD',
    description:
      'نشر منظومات Carrot Vision للسلامة الصناعية، وEocortex، والمراقبة السحابية Aipix VAAS، ومكوك لذكاء القرار، وكاميرات السائقين DMS لرصد الهاتف، وGSD-DocAi لمعالجة الوثائق الذكية.',
    keywords:
      'AI Video Analytics, VAAS, CCTV AI Integration, QHSE Automation, Intelligent Document Processing, Retail Video Analytics, People Counting & Heatmaps, Mobile Phone Detection, AI Security, Carrot Vision مصر, شريك Eocortex مصر, Cloud VSaaS الشرق الأوسط, مكوك لذكاء القرار, GSD-DocAi',
    ogImageAlt: 'الرؤية الحاسوبية الصناعية ومراقبة مهمات الوقاية والأوناش العلوية',
    breadcrumbName: 'منظومة الخدمات',
  },
  solutions: {
    title: 'حلول السلامة الصناعية HSE وتحليل فيديو التجزئة والأمن الذكي | GSD مصر',
    description:
      'حلول دمج الذكاء الاصطناعي بكاميرات CCTV للسلامة والصحة المهنية، وسلامة النفط والغاز، وبوابات اللوحات LPR في القاهرة، وعدّ الزوار والخرائط الحرارية للتجزئة والمولات.',
    keywords:
      'Industrial HSE, Occupational Health & Safety, Industrial Safety AI, Oil & Gas Safety, PPE Detection, Predictive Safety Analytics, People Counting & Heatmaps, Retail Video Analytics, AI Security, بوابات LPR مصر, كاميرات قراءة اللوحات القاهرة, حساب زوار التجزئة مصر, الخرائط الحرارية للمولات',
    ogImageAlt: 'كاميرات ذكاء اصطناعي للتعرف على الوجوه وحساب الزوار وسلامة المنشآت',
    breadcrumbName: 'الحلول',
  },
  customers: {
    title: 'عملاء تحليل الفيديو والسلامة الصناعية في مصر والمنطقة | GSD',
    description:
      'ثقة كبرى المؤسسات في مصر والمنطقة: هايدلبرج ماتيريالز (القطامية والسويس وحلوان)، أوراسكوم CPD، العربية للأسمنت، ماستر غاز، ومصانع وقطاعات تجارية رائدة.',
    keywords:
      'عملاء GSD Technologies مصر, هايدلبرج ماتيريالز ذكاء اصطناعي, أوراسكوم السلامة المهنية, ماستر غاز مراقبة السائقين, العربية للأسمنت',
    ogImageAlt: 'مصانع الأسمنت وأساطيل النقل التجاري المحمية بأنظمة GSD',
    breadcrumbName: 'العملاء',
  },
  about: {
    title: 'عن GSD Technologies | خبراء الرؤية الحاسوبية والتحول الرقمي في مصر',
    description:
      'أكثر من 25 عاماً من الخبرة الإقليمية في تكنولوجيا المعلومات والذكاء الاصطناعي لتقديم تحليلات الفيديو والسلامة الصناعية وأتمتة الوثائق دون استبدال الكاميرات.',
    keywords:
      'عن شركة GSD Technologies مصر, تكامل أنظمة الذكاء الاصطناعي القاهرة, مزود حلول الذكاء الاصطناعي للمؤسسات, AI Enterprise Solutions Provider, الرؤية الحاسوبية الشرق الأوسط',
    ogImageAlt: 'الفريق الهندسي لشركة GSD Technologies في المعادي بالقاهرة',
    breadcrumbName: 'عن الشركة',
  },
  'success-stories': {
    title: 'دراسات حالة السلامة الصناعية ومراقبة الأوناش والأساطيل والتجزئة | GSD',
    description:
      'نتائج ميدانية موثقة: تأمين 3 مصانع أسمنت ومصانع الورق والكرتون في مصر، ومراقبة الأوناش والغلايات، وحماية الورش الميكانيكية، ومراقبة أساطيل نقل الغاز DMS، وقياس زوار التجزئة.',
    keywords:
      'دراسات حالة السلامة المهنية مصر, الوقاية من حرائق مصانع الورق والكرتون, أتمتة مصانع الأسمنت بالذكاء الاصطناعي, سلامة أساطيل الغاز DMS, حساب عملاء التجزئة مصر',
    ogImageAlt: 'مواقع الصناعة الثقيلة وأساطيل الشاحنات المحمية بالذكاء الاصطناعي',
    breadcrumbName: 'دراسات الحالة',
  },
  partners: {
    title: 'شركاء التكنولوجيا المعتمدون في الرؤية الحاسوبية وأتمتة الأعمال | GSD',
    description:
      'شراكات معتمدة في مصر والشرق الأوسط مع Carrot Vision وEocortex ومكوك وAipix وAIS وClaromentis وAugnito وTSPlus وبتروكور (Petrocore) وSDS ومجموعة المنارات (Minaret Group).',
    keywords:
      'شركاء GSD Technologies, وكيل Carrot Vision مصر, شريك Eocortex القاهرة, مكوك لذكاء القرار, Aipix الشرق الأوسط, بتروكور Petrocore, SDS Smart Way Digital Solutions, مجموعة المنارات, Minaret Group, ERP',
    ogImageAlt: 'شعار شركة GSD Technologies مصر — مزود حلول الذكاء الاصطناعي للمؤسسات',
    breadcrumbName: 'الشركاء',
  },
  contact: {
    title: 'اطلب عرضاً توضيحياً أو تجربة ميدانية (POC) | GSD Technologies القاهرة',
    description:
      'احجز عرضاً مباشراً لأنظمة تحليل الفيديو ومهمات الوقاية وإدارة الوثائق والمدير الافتراضي للتجزئة. تواصل عبر sales@gsd-me.com أو +20 102 631 2200.',
    keywords:
      'طلب عرض تحليل فيديو مصر, تواصل GSD Technologies القاهرة, حجز تجربة POC المعادي, sales@gsd-me.com',
    ogImageAlt: 'بطاقة التواصل الخاصة بمكتب GSD Technologies في المعادي بالقاهرة',
    breadcrumbName: 'تواصل معنا',
  },
  'sol-industrial-hse': {
    title: 'السلامة المهنية بالذكاء الاصطناعي ومراقبة مهمات الوقاية والأوناش | GSD مصر',
    description:
      'الامتثال الصناعي لمتطلبات HSE في مصر والسعودية عبر Carrot Vision: كشف مهمات الوقاية PPE، والإنذار المبكر للحريق والدخان، ومراقبة الأوناش العلوية.',
    keywords:
      'السلامة المهنية بالذكاء الاصطناعي مصر, كشف مهمات الوقاية PPE, تحليل الفيديو للحريق والدخان, مراقبة الأوناش العلوية, Carrot Vision مصر',
    ogImageAlt: 'منظومة Carrot Vision لمراقبة مهمات الوقاية والأوناش داخل المصانع',
    breadcrumbName: 'السلامة الصناعية وتحليل الفيديو',
  },
  'sol-retail-malls-compounds': {
    title: 'بوابات اللوحات LPR وحساب زوار التجزئة والخرائط الحرارية للمولات | GSD',
    description:
      'قياس عدد الزوار الحقيقي والربط مع نقاط البيع POS، والخرائط الحرارية للمولات، وبوابات التعرف على اللوحات LPR للكمبوندات والمولات في مصر والسعودية.',
    keywords:
      'حساب زوار التجزئة مصر, ربط الكاميرات بنقاط البيع POS, بوابات LPR للكمبوندات, الخرائط الحرارية للمولات, نظام الحضور الذكي',
    ogImageAlt: 'مراقبة المجمعات التجارية والمولات الذكية بالذكاء الاصطناعي',
    breadcrumbName: 'التجزئة والمولات والكمبوندات الذكية',
  },
  'sol-fleet-dms': {
    title: 'مراقبة سائقي الأساطيل بالذكاء الاصطناعي وكاميرات DMS وADAS | GSD مصر',
    description:
      'حماية السائقين والشاحنات في مصر والسعودية عبر كاميرات DMS داخل المقصورة لرصد الإرهاق واستخدام الهاتف مع تحذيرات التصادم الأمامي ADAS.',
    keywords:
      'مراقبة سائقي الأساطيل مصر, كاميرات DMS للشاحنات, نظام ADAS لتفادي التصادم, سلامة أساطيل نقل الغاز, كاميرات مراقبة السائقين مصر',
    ogImageAlt: 'أساطيل النقل الثقيل المحمية بكاميرات مراقبة السائقين DMS وADAS',
    breadcrumbName: 'مراقبة الأساطيل والسائقين (DMS)',
  },
  'sol-decision-intelligence': {
    title: 'منصة مكوك لذكاء القرار وجدولة الإنتاج بالذكاء الاصطناعي | GSD مصر',
    description:
      'أكثر من 60 محركاً خوارزمياً في مصر والسعودية لجدولة خطوط الإنتاج وتوزيع المخزون وتوجيه الأساطيل لتحقيق تسليم في الموعد بنسبة تتجاوز 98%.',
    keywords:
      'مكوك لذكاء القرار مصر, جدولة الإنتاج بالذكاء الاصطناعي, تحسين سلاسل الإمداد, توجيه أساطيل التوزيع',
    ogImageAlt: 'منصة مكوك لذكاء القرار التشغيلي في المصانع ومراكز التوزيع',
    breadcrumbName: 'ذكاء القرار التشغيلي (مكوك)',
  },
  'news-blog': {
    title: 'الأخبار والمدونة | شراكة GSD Technologies وCarrot Vision وبتروكور | GSD',
    description:
      'أحدث أخبار GSD Technologies مصر ومقالات الذكاء الاصطناعي والسلامة الصناعية، بما في ذلك الشراكة الاستراتيجية مع بتروكور (Petrocore) وCarrot Vision لحلول تحليل الفيديو والسلامة في البترول والطاقة والبنوك.',
    keywords:
      'أخبار GSD Technologies, شراكة بتروكور, Petrocore, Carrot Vision مصر, الذكاء الاصطناعي, السلامة والصحة المهنية, قطاع البترول, تحليل الفيديو بالذكاء الاصطناعي, أنظمة الحريق والغاز NFPA UL FM, كشف مهمات الوقاية AI-PPE',
    ogImageAlt:
      'إعلان الشراكة الاستراتيجية بين GSD Technologies Egypt وCarrot Vision وشركة بتروكور (Petrocore)',
    breadcrumbName: 'الأخبار والمدونة',
  },
};
