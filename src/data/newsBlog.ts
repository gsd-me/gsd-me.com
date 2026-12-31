import type {Language} from '../i18n/LanguageContext';

export type NewsCategoryType = 'news' | 'blog';

export interface NewsSignatory {
  organization: string;
  representative: string;
  role: string;
}

export interface NewsHighlightPoint {
  index: string;
  title: string;
  description: string;
}

export interface NewsComparisonTable {
  heading: string;
  intro: string;
  headers: [string, string, string];
  rows: {
    metric: string;
    legacy: string;
    automated: string;
  }[];
}

export interface NewsExtraSection {
  heading: string;
  points: NewsHighlightPoint[];
}

export interface NewsKeyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface NewsAttachmentPdf {
  src: string;
  fileName: string;
  title: string;
  subtitle: string;
  slidesCountLabel: string;
  downloadLabel: string;
  previewOpenLabel: string;
  previewHideLabel: string;
  openNewTabLabel: string;
}

export interface NewsQuote {
  text: string;
  attribution: string;
}

export interface NewsAboutOrg {
  name: string;
  description: string;
  websiteLabel: string;
  websiteUrl: string;
}

export interface NewsMediaInquiries {
  heading: string;
  intro: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  websiteLabel: string;
  websiteText: string;
  websiteUrl: string;
}

export interface LocalizedNewsPost {
  categoryLabel: string;
  location: string;
  dateLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  introParagraphs: string[];
  impactHeading: string;
  impactPoints: NewsHighlightPoint[];
  quote?: NewsQuote;
  comparisonTable?: NewsComparisonTable;
  extraSections?: NewsExtraSection[];
  closingHeading?: string;
  closingParagraph: string;
  closingSecondaryParagraph?: string;
  aboutOrganizations?: NewsAboutOrg[];
  mediaInquiries?: NewsMediaInquiries;
  signatoriesHeading?: string;
  signatories?: NewsSignatory[];
  keyMetricsHeading?: string;
  keyMetrics?: NewsKeyMetric[];
  attachmentPdf?: NewsAttachmentPdf;
  sectorsLabel: string;
  sectors: string[];
  topics: string[];
  imageAlt: string;
  imageCaption: string;
  demoPreselect: string;
  ctaLabel: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
}

export interface NewsBlogPost {
  id: string;
  slug: string;
  categoryType: NewsCategoryType;
  publishedIso: string;
  imageSrc: string;
  videoSrc?: string;
  imageFit?: 'cover' | 'contain' | 'contain-dark';
  en: LocalizedNewsPost;
  ar: LocalizedNewsPost;
}

export interface ResolvedNewsBlogPost extends LocalizedNewsPost {
  id: string;
  slug: string;
  categoryType: NewsCategoryType;
  publishedIso: string;
  imageSrc: string;
  videoSrc?: string;
  imageFit?: 'cover' | 'contain' | 'contain-dark';
}

export const NEWS_BLOG_POSTS: NewsBlogPost[] = [
  {
    id: 'gsd-journey-2022-2027-cairo-to-the-gulf',
    slug: 'gsd-journey-2022-2027-cairo-to-the-gulf',
    categoryType: 'news',
    publishedIso: '2026-12-31',
    imageSrc: '/assets/news/gsd-journey-2022-2027-poster.jpg',
    videoSrc: '/assets/aistudio/GSD_Journey_2022-2027__1__d899fab7.mp4',
    imageFit: 'contain-dark',
    en: {
      categoryLabel: '2027 Vision · Gulf Expansion',
      location: 'Cairo to the Gulf (GCC)',
      dateLabel: 'December 31, 2026',
      readTime: '3 min read · Video',
      title:
        'From an Ambitious Idea in 2022… to a Technology Partner Scaling Across the Gulf in 2027',
      excerpt:
        'As 2026 closes, GSD Technologies reflects on its 2022–2026 journey in Egypt—from transforming existing CCTV into AI HSE and video analytics systems to launching GSD DocAI—and launches its confident 2027 expansion from Cairo to the Arabian Gulf.',
      introParagraphs: [
        'At the close of 2026, we pause today to look back with pride at the journey of GSD Technologies over the past years. The path was never easy, yet our vision was crystal clear from day one: delivering Enterprise AI Solutions that generate real, measurable Return on Investment (ROI)—not unnecessary complexity.',
        'Year after year, client trust grew—and our ambitions grew alongside it. From building proven industrial and enterprise deployments in Egypt to launching our own proprietary platforms, the next chapter for 2027 has already begun.',
      ],
      impactHeading: 'GSD Technologies Journey: 2022 – 2027 Milestones',
      impactPoints: [
        {
          index: '2022',
          title: 'A Clear Vision Built for Egypt’s Market',
          description:
            'The beginning—driven by a clear mission focused on the real operational priorities of operations, security, production, and IT leaders across the Egyptian market.',
        },
        {
          index: '2023 – 2025',
          title: 'Smart Infrastructure, HSE AI & Global Partnerships',
          description:
            'Transforming existing infrastructure and CCTV cameras into intelligent systems that boost operational efficiency, strengthen HSE compliance, forge strategic enterprise partnerships, and represent global leaders such as Carrot Vision and Aipix.',
        },
        {
          index: '2026',
          title: 'Maturity, Proprietary Products & Regional Reach',
          description:
            'A milestone year of maturity and growth—marked by launching our own proprietary products such as GSD DocAI and expanding our regional footprint.',
        },
        {
          index: '2027',
          title: 'The New Chapter: From Cairo to the Arabian Gulf',
          description:
            'The new chapter has already started—stepping confidently from Cairo into the GCC markets to bring our Egypt-proven expertise and AI solutions across the region, creating greater business efficiency and asset protection.',
        },
      ],
      closingHeading: 'Thank You to Our Team, Partners & Clients',
      closingParagraph:
        'Our deepest gratitude goes to our remarkable team, our strategic partners, and our valued clients who have been part of every step on this journey. What lies ahead is even greater.',
      closingSecondaryParagraph:
        'Discover more about our Enterprise AI, AI Video Analytics, Industrial HSE, and GSD DocAI solutions at www.gsd-me.com.',
      sectorsLabel: '2027 Regional Focus',
      sectors: [
        'Enterprise AI Solutions',
        'AI Video Analytics & HSE',
        'GSD DocAI',
        'Egypt & GCC Expansion',
      ],
      topics: [
        '#GSDTechnologies',
        '#EnterpriseAI',
        '#AIVideoAnalytics',
        '#HSE',
        '#DigitalTransformation',
        '#Egypt',
        '#GCC',
        '#GulfExpansion',
        '#2027Vision',
        '#Leadership',
        '#ROI',
      ],
      imageAlt:
        'GSD Technologies 2022–2027 Journey video showing expansion from Cairo, Egypt to the Arabian Gulf',
      imageCaption:
        'Watch the official GSD Technologies 2022–2027 Journey film: From Cairo to the Gulf (من القاهرة إلى الخليج).',
      demoPreselect:
        'GSD Technologies 2027 Enterprise AI & GCC Expansion — AI Video Analytics, HSE & GSD DocAI',
      ctaLabel: 'Explore Our 2027 Solutions',
      seoTitle:
        'GSD Technologies 2022–2027 Journey: Expanding Enterprise AI from Cairo to the Gulf',
      seoDescription:
        'Closing 2026 and entering 2027: watch GSD Technologies’ journey from an ambitious 2022 vision in Egypt to expanding Enterprise AI, HSE, and GSD DocAI across the GCC.',
      seoKeywords:
        'GSD Technologies 2027, Gulf Expansion, Cairo to the Gulf, Enterprise AI Egypt GCC, GSD DocAI, Carrot Vision, Aipix, AI Video Analytics ROI, HSE AI Solutions',
    },
    ar: {
      categoryLabel: 'رؤية 2027 · التوسع في أسواق الخليج',
      location: 'من القاهرة إلى الخليج العربي',
      dateLabel: '٣١ ديسمبر ٢٠٢٦',
      readTime: 'قراءة ٣ دقائق · فيديو',
      title: 'من فكرة طموحة بدأت في 2022... إلى شريك تقني يستعد لغزو أسواق الخليج في 2027',
      excerpt:
        'في نهاية عام 2026، نستعرض بفخر رحلة GSD Technologies منذ 2022 حتى إطلاق منتجاتنا الخاصة مثل GSD DocAI والانطلاق الواثق في 2027 من القاهرة إلى أسواق الخليج العربي.',
      introParagraphs: [
        'في نهاية عام 2026، نقف اليوم لننظر بفخر إلى رحلة GSD Technologies خلال السنوات الماضية. لم يكن الطريق سهلاً، لكن الرؤية كانت واضحة منذ اليوم الأول: تقديم حلول ذكاء اصطناعي مؤسسية (Enterprise AI Solutions) تحقق عائداً حقيقياً وملموساً على الاستثمار (ROI)، لا مجرد تقنيات معقدة.',
        'عاماً بعد عام، كبرت الثقة وكبرت معها طموحاتنا، لنصل اليوم إلى انطلاقة جديدة تنقل خبراتنا وحلولنا التي أثبتت كفاءتها في مصر إلى أسواق الخليج العربي.',
      ],
      impactHeading: 'محطات رحلة GSD Technologies من 2022 إلى 2027',
      impactPoints: [
        {
          index: '2022',
          title: 'البداية بحلم واضح ورؤية مركّزة',
          description:
            'البداية بحلم واضح ورؤية تركز على احتياجات مديري التشغيل والأمن والإنتاج وتكنولوجيا المعلومات في السوق المصري.',
        },
        {
          index: '2023 – 2025',
          title: 'تحويل البنية التحتية والشراكات العالمية',
          description:
            'تحويل البنية التحتية والكاميرات القائمة إلى أنظمة ذكية لرفع كفاءة التشغيل، وتعزيز السلامة والصحة المهنية (HSE)، وبناء شراكات استراتيجية مع كبرى الشركات والمصانع، وتمثيل حلول عالمية مثل Carrot Vision و Aipix.',
        },
        {
          index: '2026',
          title: 'عام النضج والتوسع والمنتجات الخاصة',
          description:
            'عام النضج والتوسع، بإطلاق منتجاتنا الخاصة مثل GSD DocAI وتوسيع حضورنا الإقليمي.',
        },
        {
          index: '2027',
          title: 'الفصل الجديد: من القاهرة إلى الخليج العربي',
          description:
            'الفصل الجديد قد بدأ بالفعل... ننطلق اليوم بخطى واثقة من القاهرة إلى الخليج العربي، لننقل خبراتنا وحلولنا التي أثبتت كفاءتها في مصر إلى أسواق المنطقة، ونصنع أثراً أكبر في كفاءة الأعمال وحماية الأصول.',
        },
      ],
      closingHeading: 'شكراً لفريقنا وشركائنا وعملائنا',
      closingParagraph:
        'كل الشكر لفريق العمل الرائع، ولشركائنا وعملائنا الذين كانوا جزءاً من كل خطوة في هذه الرحلة. القادم أفضل وأكبر بإذن الله.',
      closingSecondaryParagraph: 'اكتشف المزيد عن حلولنا عبر موقعنا الإلكتروني: www.gsd-me.com',
      sectorsLabel: 'محاور الانطلاق في 2027',
      sectors: [
        'حلول الذكاء الاصطناعي للمؤسسات',
        'تحليل الفيديو والسلامة المهنية (HSE)',
        'منصة GSD DocAI',
        'التوسع في مصر والخليج العربي',
      ],
      topics: [
        '#GSDTechnologies',
        '#EnterpriseAI',
        '#AIVideoAnalytics',
        '#HSE',
        '#DigitalTransformation',
        '#Egypt',
        '#GCC',
        '#GulfExpansion',
        '#2027Vision',
        '#Leadership',
        '#ROI',
      ],
      imageAlt:
        'فيديو رحلة GSD Technologies من 2022 إلى 2027 والانطلاق من القاهرة إلى الخليج العربي',
      imageCaption:
        'شاهد الفيديو الرسمي لرحلة GSD Technologies (2022 – 2027): من القاهرة إلى الخليج العربي.',
      demoPreselect:
        'رؤية GSD Technologies 2027 والتوسع في الخليج — حلول الذكاء الاصطناعي للمؤسسات والسلامة المهنية',
      ctaLabel: 'اكتشف حلولنا لعام 2027',
      seoTitle:
        'رحلة GSD Technologies من 2022 إلى 2027: من القاهرة إلى أسواق الخليج العربي',
      seoDescription:
        'في ختام 2026 واستعداداً لعام 2027، شاهد رحلة GSD Technologies في تقديم حلول الذكاء الاصطناعي للمؤسسات (ROI) والسلامة المهنية وGSD DocAI وانطلاقتها من القاهرة إلى الخليج العربي.',
      seoKeywords:
        'GSD Technologies, رحلة 2022 2027, التوسع في الخليج العربي, حلول الذكاء الاصطناعي للمؤسسات, GSD DocAI, Carrot Vision, Aipix, السلامة والصحة المهنية HSE, العائد على الاستثمار ROI',
    },
  },
  {
    id: 'gsd-technologies-capital-support-services-oman-partnership',
    slug: 'gsd-technologies-capital-support-services-oman-partnership',
    categoryType: 'news',
    publishedIso: '2026-12-29',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_61aad678a86991e1_449044d2.jpeg',
    imageFit: 'contain-dark',
    en: {
      categoryLabel: 'Partnerships · Oman Expansion',
      location: 'Muscat, Oman / Cairo, Egypt',
      dateLabel: 'December 29, 2026',
      readTime: '3 min read',
      title:
        'GSD Technologies Partners with Capital Support Services (CSS) to Expand Capabilities in Oman',
      excerpt:
        'GSD Technologies announces a strategic partnership with Capital Support Services (CSS) to expand enterprise AI capabilities and on-the-ground execution across Oman.',
      introParagraphs: [
        'Muscat, Oman / Cairo, Egypt — GSD Technologies, an enterprise AI solutions provider, has announced a strategic partnership with Capital Support Services (CSS) (capitaloman.com) to strengthen its operational footprint and service delivery across the Sultanate of Oman.',
        'The collaboration unites GSD Technologies’ enterprise AI platforms and technical expertise with CSS’s established local presence and industrial support capabilities in Oman—including manpower supply, subcontracting, heavy equipment rental, and management services. Together, both organizations aim to help enterprises across the Sultanate deploy practical, results-driven AI solutions directly into day-to-day operations.',
      ],
      impactHeading: 'What This Partnership Delivers',
      impactPoints: [
        {
          index: '01',
          title: 'Stronger Local Execution',
          description:
            'Faster on-the-ground coordination, resource mobilization, and responsive delivery for enterprise and industrial projects across Oman.',
        },
        {
          index: '02',
          title: 'Integrated Operational Impact',
          description:
            'Pairing AI-driven visibility and automation with established site-level operations to improve efficiency and decision-making.',
        },
        {
          index: '03',
          title: 'Unified Regional Support',
          description:
            'A single, aligned point of engagement combining technical depth with local market knowledge.',
        },
      ],
      quote: {
        text: 'Expanding our presence in Oman through a partnership with Capital Support Services reflects our commitment to delivering real operational value where our clients operate. By combining our enterprise AI capabilities with CSS’s strong local foundation, we are well positioned to support organizations across the Sultanate.',
        attribution: 'GSD Technologies',
      },
      closingHeading: 'Moving Forward in Oman',
      closingParagraph:
        'As organizations across Oman accelerate digital transformation, the partnership between GSD Technologies and Capital Support Services provides the technical capability and local operational support needed to move initiatives smoothly from planning to execution.',
      aboutOrganizations: [
        {
          name: 'About GSD Technologies',
          description:
            'GSD Technologies is an enterprise AI solutions provider focused on empowering business growth through AI across the MEA region and beyond. The company delivers scalable AI systems built for measurable operational performance.',
          websiteLabel: 'www.gsd-me.com',
          websiteUrl: 'https://www.gsd-me.com',
        },
        {
          name: 'About Capital Support Services (CSS)',
          description:
            'Capital Support Services (capitaloman.com) is an Oman-based services provider supporting industrial and commercial operations across the Sultanate with manpower supply, subcontracting, heavy equipment rental, and management services.',
          websiteLabel: 'capitaloman.com',
          websiteUrl: 'https://capitaloman.com',
        },
      ],
      mediaInquiries: {
        heading: 'Media & Project Inquiries',
        intro: 'For partnership details, project inquiries, or enterprise AI consultations in Oman:',
        emailLabel: 'Email',
        email: 'sales@gsd-me.com',
        phoneLabel: 'Phone',
        phone: '+20 102 631 2200',
        websiteLabel: 'Website',
        websiteText: 'www.gsd-me.com',
        websiteUrl: 'https://www.gsd-me.com',
      },
      sectorsLabel: 'Focus Domains',
      sectors: [
        'Oman Enterprise AI',
        'Industrial & Site Operations',
        'Contracting & Heavy Equipment',
        'Regional Digital Transformation',
      ],
      topics: [
        '#GSD_Technologies',
        '#CapitalSupportServices',
        '#CSS_Oman',
        '#OmanExpansion',
        '#StrategicPartnership',
        '#EnterpriseAI',
        '#DigitalTransformation',
        '#Muscat',
      ],
      imageAlt:
        'Strategic Partnership banner between GSD Technologies and Capital Support Services (CSS) for Oman Expansion',
      imageCaption:
        'GSD Technologies partners with Capital Support Services (CSS) to expand enterprise AI capabilities and on-the-ground execution across the Sultanate of Oman.',
      demoPreselect:
        'GSD Technologies × Capital Support Services (CSS) — Enterprise AI & Industrial Execution in Oman',
      ctaLabel: 'Request an Oman AI Consultation',
      seoTitle: 'GSD Technologies Partners with Capital Support Services (CSS) in Oman',
      seoDescription:
        'GSD Technologies announces a strategic partnership with Capital Support Services (CSS) to expand enterprise AI capabilities and on-the-ground execution across Oman.',
      seoKeywords:
        'GSD Technologies Oman, Capital Support Services, CSS Oman, capitaloman.com, Enterprise AI Oman, Strategic Partnership Oman, Industrial AI Muscat, Digital Transformation Oman',
    },
    ar: {
      categoryLabel: 'الشراكات · التوسع في سلطنة عُمان',
      location: 'مسقط، عُمان / القاهرة، مصر',
      dateLabel: '٢٩ ديسمبر ٢٠٢٦',
      readTime: 'قراءة ٣ دقائق',
      title:
        'شركة GSD Technologies تعقد شراكة استراتيجية مع العاصمة للخدمات المساندة (CSS) لتوسيع قدراتها في سلطنة عُمان',
      excerpt:
        'تعلن شركة GSD Technologies عن شراكة استراتيجية مع العاصمة للخدمات المساندة (Capital Support Services - CSS) لتوسيع قدرات الذكاء الاصطناعي للمؤسسات والتنفيذ الميداني في سلطنة عُمان.',
      introParagraphs: [
        'مسقط، عُمان / القاهرة، مصر — أعلنت شركة GSD Technologies، المزوّد الرائد لحلول الذكاء الاصطناعي للمؤسسات، عن شراكة استراتيجية مع شركة العاصمة للخدمات المساندة (Capital Support Services - CSS) (capitaloman.com) لتعزيز حضورها التشغيلي وتقديم خدماتها في جميع أنحاء سلطنة عُمان.',
        'يجمع هذا التعاون بين منصات الذكاء الاصطناعي للمؤسسات والخبرة التقنية لدى GSD Technologies وبين الحضور المحلي الراسخ وقدرات الدعم الصناعي لشركة CSS في سلطنة عُمان — بما يشمل توفير القوى العاملة، والمقاولات من الباطن، وتأجير المعدات الثقيلة، والخدمات الإدارية. وتهدف الشركتان معاً إلى مساعدة المؤسسات في السلطنة على نشر حلول ذكاء اصطناعي عملية وموجهة بالنتائج مباشرةً ضمن العمليات اليومية.',
      ],
      impactHeading: 'ما تقدمه هذه الشراكة للسوق العُماني',
      impactPoints: [
        {
          index: '01',
          title: 'تنفيذ ميداني محلي أقوى',
          description:
            'تنسيق ميداني أسرع، وتعبئة فورية للموارد، وتسليم سريع الاستجابة للمشاريع المؤسسية والصناعية في مختلف أنحاء سلطنة عُمان.',
        },
        {
          index: '02',
          title: 'أثر تشغيلي متكامل',
          description:
            'دمج الرؤية والأتمتة المدعومة بالذكاء الاصطناعي مع العمليات الميدانية الراسخة لرفع الكفاءة وتحسين جودة اتخاذ القرار.',
        },
        {
          index: '03',
          title: 'دعم إقليمي موحّد',
          description:
            'نقطة تواصل واحدة متكاملة تجمع بين العمق التقني والمعرفة الدقيقة بالسوق المحلي في سلطنة عُمان.',
        },
      ],
      quote: {
        text: 'يعكس توسّع حضورنا في سلطنة عُمان من خلال الشراكة مع شركة العاصمة للخدمات المساندة (CSS) التزامنا بتقديم قيمة تشغيلية حقيقية حيثما يعمل عملاؤنا. ومن خلال الجمع بين قدراتنا في الذكاء الاصطناعي للمؤسسات والقاعدة المحلية القوية لشركة CSS، أصبحنا في موقع مثالي لدعم المؤسسات في مختلف أنحاء السلطنة.',
        attribution: 'GSD Technologies',
      },
      closingHeading: 'المضي قدماً في سلطنة عُمان',
      closingParagraph:
        'مع تسارع وتيرة التحول الرقمي لدى المؤسسات في سلطنة عُمان، توفر الشراكة بين GSD Technologies والعاصمة للخدمات المساندة (CSS) القدرات التقنية والدعم التشغيلي المحلي اللازم لنقل المبادرات بسلاسة من مرحلة التخطيط إلى التنفيذ الفعلي.',
      aboutOrganizations: [
        {
          name: 'عن شركة GSD Technologies',
          description:
            'تُعد GSD Technologies مزوّداً لحلول الذكاء الاصطناعي للمؤسسات يركز على تمكين نمو الأعمال عبر الذكاء الاصطناعي في منطقة الشرق الأوسط وأفريقيا وما بعدها، وتقديم أنظمة ذكاء اصطناعي قابلة للتوسع تحقق أداءً تشغيلياً قابلاً للقياس.',
          websiteLabel: 'www.gsd-me.com',
          websiteUrl: 'https://www.gsd-me.com',
        },
        {
          name: 'عن شركة العاصمة للخدمات المساندة (CSS)',
          description:
            'شركة العاصمة للخدمات المساندة (capitaloman.com) هي مزوّد خدمات مقره سلطنة عُمان يدعم العمليات الصناعية والتجارية في جميع أنحاء السلطنة عبر توفير القوى العاملة، والمقاولات من الباطن، وتأجير المعدات الثقيلة، والخدمات الإدارية.',
          websiteLabel: 'capitaloman.com',
          websiteUrl: 'https://capitaloman.com',
        },
      ],
      mediaInquiries: {
        heading: 'استفسارات الإعلام والمشاريع',
        intro: 'لتفاصيل الشراكة، أو استفسارات المشاريع، أو استشارات الذكاء الاصطناعي للمؤسسات في سلطنة عُمان:',
        emailLabel: 'البريد الإلكتروني',
        email: 'sales@gsd-me.com',
        phoneLabel: 'الهاتف',
        phone: '+20 102 631 2200',
        websiteLabel: 'الموقع الإلكتروني',
        websiteText: 'www.gsd-me.com',
        websiteUrl: 'https://www.gsd-me.com',
      },
      sectorsLabel: 'مجالات التركيز',
      sectors: [
        'الذكاء الاصطناعي للمؤسسات في عُمان',
        'العمليات الصناعية والميدانية',
        'المقاولات وتأجير المعدات الثقيلة',
        'التحول الرقمي الإقليمي',
      ],
      topics: [
        '#GSD_Technologies',
        '#CapitalSupportServices',
        '#CSS_Oman',
        '#OmanExpansion',
        '#StrategicPartnership',
        '#EnterpriseAI',
        '#DigitalTransformation',
        '#Muscat',
      ],
      imageAlt:
        'إعلان الشراكة الاستراتيجية بين GSD Technologies وشركة العاصمة للخدمات المساندة (CSS) للتوسع في سلطنة عُمان',
      imageCaption:
        'شراكة استراتيجية بين GSD Technologies والعاصمة للخدمات المساندة (CSS) لتوسيع حلول الذكاء الاصطناعي والتنفيذ الميداني في سلطنة عُمان.',
      demoPreselect:
        'شراكة GSD Technologies والعاصمة للخدمات المساندة (CSS) — حلول الذكاء الاصطناعي والتنفيذ الميداني في سلطنة عُمان',
      ctaLabel: 'اطلب استشارة ذكاء اصطناعي في سلطنة عُمان',
      seoTitle: 'شراكة GSD Technologies مع العاصمة للخدمات المساندة (CSS) في سلطنة عُمان',
      seoDescription:
        'تعلن GSD Technologies عن شراكة استراتيجية مع شركة العاصمة للخدمات المساندة (CSS) لتوسيع قدرات الذكاء الاصطناعي للمؤسسات والتنفيذ الميداني في سلطنة عُمان.',
      seoKeywords:
        'GSD Technologies عُمان, العاصمة للخدمات المساندة, Capital Support Services, CSS Oman, الذكاء الاصطناعي في سلطنة عمان, التحول الرقمي مسقط, شراكة استراتيجية عمان',
    },
  },
  {
    id: 'gsd-technologies-industry-run-strategic-partnership',
    slug: 'gsd-technologies-industry-run-strategic-partnership',
    categoryType: 'news',
    publishedIso: '2026-12-18',
    imageSrc: '/assets/aistudio/1797586181015_49586856.jpg',
    imageFit: 'contain',
    en: {
      categoryLabel: 'Strategic Partnership · Company News',
      location: 'Cairo, Egypt',
      dateLabel: 'December 2026',
      readTime: '3 min read',
      title:
        'A New Step Toward Business Efficiency and Digital Transformation in the Egyptian Market',
      excerpt:
        'GSD Technologies signs a strategic partnership agreement with Industry Run, attended by Eng. Mohamed Kamal (CEO of Industry Run) and Mr. Tamer Sabry (CEO of GSD Technologies), to deliver integrated operational, ROI-driven, and IT/HSE solutions across Egypt.',
      introParagraphs: [
        'We are pleased to announce at GSD Technologies the signing of a strategic partnership agreement with Industry Run, in the presence of Eng. Mohamed Kamal (CEO of Industry Run) and Mr. Tamer Sabry (CEO of GSD Technologies), for joint cooperation in delivering integrated business solutions tailored to the needs of the Egyptian market.',
        'This partnership aims to combine the expertise of both companies to deliver real, tangible value to our clients across Egypt, focusing on operational efficiency, measurable ROI, and enterprise readiness.',
      ],
      impactHeading: 'Core Pillars of the GSD Technologies & Industry Run Partnership',
      impactPoints: [
        {
          index: '01',
          title: 'Enhancing Operational & Production Efficiency',
          description:
            'Practical solutions that support operations and production managers in reducing waste and improving day-to-day performance.',
        },
        {
          index: '02',
          title: 'Maximizing Return on Investment (ROI)',
          description:
            'Transforming operational challenges into measurable outcomes that help executive leadership make faster, more accurate decisions.',
        },
        {
          index: '03',
          title: 'Supporting IT, Security & HSE Teams',
          description:
            'Integrated systems that simplify management and oversight while elevating facility readiness and business continuity.',
        },
      ],
      closingParagraph:
        'We believe that strong partnerships are the foundation for delivering innovative solutions that make a real difference in the local market, and we look forward to achieving new shared successes with our partners at Industry Run in the coming phase.',
      signatoriesHeading: 'Partnership Signatories',
      signatories: [
        {
          organization: 'GSD Technologies',
          representative: 'Mr. Tamer Sabry',
          role: 'Chief Executive Officer, GSD Technologies',
        },
        {
          organization: 'Industry Run',
          representative: 'Eng. Mohamed Kamal',
          role: 'Chief Executive Officer, Industry Run',
        },
      ],
      sectorsLabel: 'Focus Domains',
      sectors: [
        'Manufacturing & Production',
        'Digital Transformation',
        'IT & Enterprise Operations',
        'Security & HSE Readiness',
      ],
      topics: [
        '#GSD_Technologies',
        '#IndustryRun',
        '#StrategicPartnership',
        '#DigitalTransformation',
        '#Egypt',
        '#BusinessSolutions',
        '#ROI',
        '#OperationalExcellence',
      ],
      imageAlt:
        'Strategic Partnership announcement graphic between GSD Technologies and Industry Run featuring Mr. Tamer Sabry and Eng. Mohamed Kamal signing the agreement',
      imageCaption:
        'Signing of the strategic partnership agreement between GSD Technologies (Mr. Tamer Sabry, CEO) and Industry Run (Eng. Mohamed Kamal, CEO) in Cairo, Egypt.',
      demoPreselect:
        'GSD Technologies × Industry Run — Integrated Industrial Digital Transformation & Operational Excellence',
      ctaLabel: 'Explore Joint Enterprise Solutions',
      seoTitle:
        'GSD Technologies & Industry Run Strategic Partnership in Egypt | Operational Excellence & Digital Transformation',
      seoDescription:
        'GSD Technologies and Industry Run sign a strategic partnership in Egypt to boost production efficiency, maximize ROI, and empower IT, security, and HSE teams.',
      seoKeywords:
        'GSD Technologies Egypt, Industry Run, Strategic Partnership Egypt, Digital Transformation Egypt, Operational Excellence, Business Solutions Egypt, ROI, HSE & IT Solutions',
    },
    ar: {
      categoryLabel: 'شراكة استراتيجية · أخبار الشركة',
      location: 'القاهرة، مصر',
      dateLabel: 'ديسمبر ٢٠٢٦',
      readTime: 'قراءة ٣ دقائق',
      title: 'خطوة جديدة نحو تعزيز كفاءة الأعمال والتحول الرقمي في السوق المصري',
      excerpt:
        'يسعدنا في GSD Technologies الإعلان عن توقيع اتفاقية شراكة استراتيجية مع شركة Industry Run بحضور م. محمد كمال (الرئيس التنفيذي لـ Industry Run)، والسيد Tamer Sabry المدير التنفيذي لشركة GSD Technologies للتعاون المشترك في تقديم حلول أعمال متكاملة تلبي احتياجات السوق المصري.',
      introParagraphs: [
        'يسعدنا في GSD Technologies الإعلان عن توقيع اتفاقية شراكة استراتيجية مع شركة Industry Run بحضور م. محمد كمال (الرئيس التنفيذي لـ Industry Run)، والسيد Tamer Sabry المدير التنفيذي لشركة GSD Technologies للتعاون المشترك في تقديم حلول أعمال متكاملة تلبي احتياجات السوق المصري.',
        'تهدف هذه الشراكة إلى الجمع بين خبرة الشركتين لتقديم قيمة حقيقية وملموسة لعملائنا في السوق المصري عبر حلول عملية تدعم التشغيل والإنتاج وتعظّم العائد على الاستثمار.',
      ],
      impactHeading: 'المحاور الرئيسية للشراكة الاستراتيجية بين GSD Technologies و Industry Run',
      impactPoints: [
        {
          index: '01',
          title: 'رفع كفاءة التشغيل والإنتاج',
          description:
            'حلول عملية تدعم مديري التشغيل والإنتاج في تقليل الهدر وتحسين الأداء اليومي.',
        },
        {
          index: '02',
          title: 'تعظيم العائد على الاستثمار (ROI)',
          description:
            'تحويل التحديات التشغيلية إلى نتائج قابلة للقياس تساعد الإدارة العليا على اتخاذ قرارات أسرع وأدق.',
        },
        {
          index: '03',
          title: 'دعم فرق تكنولوجيا المعلومات والأمن والسلامة',
          description:
            'أنظمة متكاملة تسهّل الإدارة والمتابعة وترفع من جاهزية المنشآت واستمرارية الأعمال.',
        },
      ],
      closingParagraph:
        'نؤمن أن الشراكات القوية هي الأساس لتقديم حلول مبتكرة تصنع فارقاً حقيقياً في السوق المحلي، ونتطلع لتحقيق نجاحات مشتركة جديدة مع شركائنا في Industry Run خلال المرحلة المقبلة.',
      signatoriesHeading: 'أطراف وممثلو الشراكة',
      signatories: [
        {
          organization: 'GSD Technologies',
          representative: 'السيد/ Tamer Sabry (تامر صبري)',
          role: 'المدير التنفيذي لشركة GSD Technologies',
        },
        {
          organization: 'Industry Run',
          representative: 'م. محمد كمال',
          role: 'الرئيس التنفيذي لشركة Industry Run',
        },
      ],
      sectorsLabel: 'مجالات التركيز',
      sectors: [
        'التشغيل والإنتاج الصناعي',
        'التحول الرقمي في مصر',
        'تكنولوجيا المعلومات واستمرارية الأعمال',
        'الأمن والسلامة المهنية',
      ],
      topics: [
        '#GSD_Technologies',
        '#IndustryRun',
        '#StrategicPartnership',
        '#DigitalTransformation',
        '#Egypt',
        '#BusinessSolutions',
        '#ROI',
        '#OperationalExcellence',
      ],
      imageAlt:
        'إعلان الشراكة الاستراتيجية بين GSD Technologies وشركة Industry Run بحضور م. محمد كمال والسيد تامر صبري',
      imageCaption:
        'مراسم توقيع اتفاقية الشراكة الاستراتيجية بين شركة GSD Technologies (السيد تامر صبري، المدير التنفيذي) وشركة Industry Run (م. محمد كمال، الرئيس التنفيذي).',
      demoPreselect:
        'شراكة GSD Technologies و Industry Run — حلول التحول الرقمي وكفاءة التشغيل والأمن والسلامة',
      ctaLabel: 'اطلب عرضاً للحلول المشتركة',
      seoTitle:
        'شراكة استراتيجية بين GSD Technologies و Industry Run لتعزيز التحول الرقمي وكفاءة الأعمال في مصر',
      seoDescription:
        'إعلان توقيع اتفاقية شراكة استراتيجية بين GSD Technologies و Industry Run بحضور م. محمد كمال والسيد تامر صبري لرفع كفاءة التشغيل والإنتاج وتعظيم العائد على الاستثمار في السوق المصري.',
      seoKeywords:
        'GSD Technologies, Industry Run, شراكة استراتيجية مصر, التحول الرقمي في السوق المصري, رفع كفاءة التشغيل والإنتاج, تعظيم العائد على الاستثمار ROI, جي اس دي تكنولوجيز مصر',
    },
  },
  {
    id: 'gsd-docai-document-processing-financial-roi',
    slug: 'gsd-docai-document-processing-financial-roi',
    categoryType: 'blog',
    publishedIso: '2026-12-06',
    imageSrc: '/src/assets/images/solution_gsd_docai_1794865969909.jpg',
    en: {
      categoryLabel: 'Technical Article · Enterprise ROI',
      location: 'Egypt & MEA',
      dateLabel: 'December 2026',
      readTime: '5 min read',
      title:
        'Turning Document Workflows into Real Financial ROI: Manual Processing vs. GSD DocAI',
      excerpt:
        'Discover how GSD DocAI cuts document processing costs by 65%, delivers 98%+ Arabic & English OCR accuracy, and achieves a sub-6-month ROI payback for enterprises in Egypt & MEA.',
      introParagraphs: [
        'In 2026, enterprises across Egypt and the Middle East are scrutinizing every technology investment through a single lens: measurable financial return. While most organizations track direct expenses like paper, printing, and physical storage, the far larger drain on profitability is the hidden operational cost of manual document handling.',
        'When accounting, procurement, legal, and operations teams spend hours manually keying data from invoices, contracts, and purchase orders into ERP systems, the business pays twice—first in wasted payroll hours, and second in delayed approvals, human data-entry errors, and lost records.',
        'GSD DocAI, developed by GSD Technologies, eliminates that operational bottleneck by transforming unstructured paper files and scanned PDFs into clean, structured, ERP-ready data in seconds.',
      ],
      impactHeading: 'The Hidden Cost of Manual Document Processing',
      impactPoints: [
        {
          index: '01',
          title: '30%+ of Staff Time Lost to Data Entry & Search',
          description:
            'Skilled finance and operations employees spend nearly a third of their week typing figures, cross-checking line items, and hunting through folders for missing annexes or historical records.',
        },
        {
          index: '02',
          title: 'Slow Approval & Reconciliation Cycles',
          description:
            'Multi-day delays in routing invoices and verifying 3-way matches slow down supplier settlements, cash collection, and month-end closings.',
        },
        {
          index: '03',
          title: 'Costly Human Errors & Compliance Exposure',
          description:
            'A single mistyped figure, duplicate invoice payment, or misplaced contract clause can lead to financial leakage, audit findings, or vendor disputes.',
        },
      ],
      comparisonTable: {
        heading: 'How GSD DocAI Flips the Financial Equation',
        intro:
          'Built specifically for enterprise workflows in Egypt and the MEA region, GSD DocAI combines high-accuracy Arabic and English Optical Character Recognition (OCR) with intelligent document understanding to automate the entire document lifecycle.',
        headers: ['Operational Metric', 'Legacy Manual Processing', 'GSD DocAI Automated'],
        rows: [
          {
            metric: 'Operating Cost',
            legacy: 'High recurring labor & administrative overhead',
            automated: '65% reduction in document processing costs',
          },
          {
            metric: 'Extraction Accuracy',
            legacy: 'Prone to fatigue-induced typos & misreads',
            automated: '98%+ extraction accuracy (Arabic & English)',
          },
          {
            metric: 'System Integration',
            legacy: 'Manual re-keying into business software',
            automated: 'Direct auto-sync with existing ERP & CRM systems',
          },
          {
            metric: 'Investment Payback',
            legacy: 'Ongoing sunk operational expense',
            automated: 'Sub-6-month ROI payback period',
          },
        ],
      },
      extraSections: [
        {
          heading: 'Core Capabilities Driving Immediate Value',
          points: [
            {
              index: '01',
              title: 'Bilingual Intelligent Extraction (Arabic & English)',
              description:
                'Accurately captures headers, tables, line items, and stamps from complex invoices, contracts, purchase orders, and official forms without rigid templates.',
            },
            {
              index: '02',
              title: 'Seamless ERP & CRM Synchronization',
              description:
                'Validates extracted fields against business rules, flags duplicate invoices automatically, and pushes structured records directly into your ERP or financial system.',
            },
            {
              index: '03',
              title: 'Instant Semantic Search & Retrieval',
              description:
                'Converts static archives into a searchable knowledge base—allowing managers and auditors to retrieve any contract clause or transaction record in seconds.',
            },
            {
              index: '04',
              title: 'Enterprise Data Sovereignty (On-Premise or Private Cloud)',
              description:
                'Processes sensitive financial, legal, and customer records inside your own secure infrastructure to ensure full compliance and data privacy.',
            },
          ],
        },
        {
          heading: 'Real Business Impact Across Departments',
          points: [
            {
              index: '01',
              title: 'Finance & Accounts Payable',
              description:
                'Accelerate invoice processing and 3-way matching by up to 80%, eliminate duplicate payments, and close books faster without adding headcount.',
            },
            {
              index: '02',
              title: 'Procurement & Supply Chain',
              description:
                'Automate purchase order validation and delivery note reconciliation to eliminate bottlenecks between warehouse receiving and finance.',
            },
            {
              index: '03',
              title: 'Legal & Compliance',
              description:
                'Maintain complete visibility over contract renewal dates, obligations, and regulatory documentation with instant audit-ready retrieval.',
            },
          ],
        },
      ],
      closingHeading: 'Calculate Your Organization’s DocAI ROI',
      closingParagraph:
        'You do not need to overhaul your core systems to modernize how your business handles documents. GSD DocAI integrates directly alongside your existing ERP and workflows, delivering measurable cost savings from the very first month of deployment.',
      closingSecondaryParagraph:
        'Ready to see how much your team can save? Contact GSD Technologies at www.gsd-me.com to schedule a 15-minute ROI assessment and live demonstration using your own sample documents.',
      keyMetricsHeading: 'Verified DocAI Financial Impact',
      keyMetrics: [
        {
          value: '65%',
          label: 'Lower Processing Cost',
          detail: 'Immediate reduction in manual keying and administrative overhead.',
        },
        {
          value: '98%+',
          label: 'Bilingual OCR Accuracy',
          detail: 'Arabic & English extraction across invoices, POs, stamps & tables.',
        },
        {
          value: '< 6 Mo',
          label: 'ROI Payback Period',
          detail: 'Auto-syncs directly with existing ERP & CRM systems from month one.',
        },
      ],
      sectorsLabel: 'Key Beneficiary Departments',
      sectors: [
        'Finance & Accounts Payable',
        'Procurement & Supply Chain',
        'Legal & Compliance',
        'Enterprise Operations',
      ],
      topics: [
        '#GSD_DocAI',
        '#AIDocumentManagement',
        '#IntelligentOCR',
        '#InvoiceAutomation',
        '#EnterpriseAI',
        '#ROI',
        '#Egypt',
        '#MEA',
      ],
      imageAlt:
        'GSD DocAI intelligent document processing and automated Arabic/English OCR workflow feeding enterprise ERP systems',
      imageCaption:
        'GSD DocAI converts unstructured Arabic and English invoices, contracts, and purchase orders into validated, ERP-ready financial data in seconds.',
      demoPreselect: 'GSD-DocAi — 15-Minute ROI Assessment & Live Document Demo',
      ctaLabel: 'Schedule a 15-Min DocAI ROI Assessment',
      seoTitle: 'GSD DocAI: Turning Document Workflows into Real Financial ROI | GSD Technologies',
      seoDescription:
        'Discover how GSD DocAI cuts document processing costs by 65%, delivers 98%+ Arabic & English OCR accuracy, and achieves a sub-6-month ROI payback for enterprises in Egypt & MEA.',
      seoKeywords:
        'AI Document Management Egypt, Intelligent OCR Arabic English, GSD DocAI, Automated Invoice Processing ROI, Enterprise Document Automation MEA',
    },
    ar: {
      categoryLabel: 'مقال تقني · العائد المالي للمؤسسات',
      location: 'مصر والشرق الأوسط وأفريقيا',
      dateLabel: 'ديسمبر 2026',
      readTime: 'قراءة ٥ دقائق',
      title: 'تحويل إدارة المستندات إلى عائد مالي حقيقي (ROI): المعالجة اليدوية مقابل GSD DocAI',
      excerpt:
        'اكتشف كيف يقلل نظام GSD DocAI تكاليف معالجة المستندات بنسبة 65% بدقة استخلاص تتجاوز 98% باللغتين العربية والإنجليزية وفترة استرداد رأس مال أقل من 6 أشهر.',
      introParagraphs: [
        'في عام 2026، تقيس المؤسسات والشركات في مصر والشرق الأوسط كل استثمار تكنولوجي بمعيار واحد حاسم: العائد المالي القابل للقياس. وبينما تراقب معظم الشركات التكاليف المباشرة مثل الورق والطباعة ومخازن الأرشيف، فإن الاستنزاف الأكبر للربحية يكمن في التكلفة التشغيلية الخفية لإدارة المستندات يدوياً.',
        'عندما تقضي فرق الحسابات، والمشتريات، والشؤون القانونية، والعمليات ساعات طويلة يومياً في إدخال بيانات الفواتير، والعقود، وأوامر التوريد يدوياً إلى أنظمة تخطيط موارد المؤسسات (ERP)، تدفع الشركة التكلفة مرتين: أولاً في ساعات العمل المهدرة، وثانياً في تأخر الاعتمادات المالية، وأخطاء الإدخال البشري، وفقدان المستندات.',
        'يأتي نظام GSD DocAI، المطور من قِبل GSD Technologies، ليقضي على هذا الاختناق التشغيلي من خلال تحويل الملفات الورقية غير المهيكلة وملفات الـ PDF الممسوحة ضوئياً إلى بيانات رقمية دقيقة وجاهزة للربط الفوري مع أنظمتك في ثوانٍ.',
      ],
      impactHeading: 'التكلفة الخفية للمعالجة اليدوية للمستندات',
      impactPoints: [
        {
          index: '01',
          title: 'إهدار أكثر من 30% من وقت الموظفين في الإدخال والبحث',
          description:
            'يقضي موظفو المالية والعمليات ما يقرب من ثلث أسبوع العمل في كتابة الأرقام، ومطابقة البنود، والبحث داخل الملفات عن ملاحق العقود أو السجلات السابقة.',
        },
        {
          index: '02',
          title: 'بطء دورات الاعتماد والمطابقات المالية',
          description:
            'التأخير لعدة أيام في تمرير الفواتير ومراجعة المطابقة الثلاثية (3-Way Matching) يبطئ سداد مستحقات الموردين، وتحصيل التدفقات النقدية، وإغلاق الحسابات الشهرية.',
        },
        {
          index: '03',
          title: 'أخطاء بشرية مكلفة ومخاطر الامتثال',
          description:
            'خطأ واحد في إدخال رقم، أو سداد فاتورة مكررة، أو ضياع بند تعاقدي قد يؤدي إلى خسائر مالية مباشرة أو نزاعات مع الموردين والجهات الرقابية.',
        },
      ],
      comparisonTable: {
        heading: 'كيف يغير GSD DocAI المعادلة المالية؟',
        intro:
          'صُمم نظام GSD DocAI خصيصاً لبيئة الأعمال في مصر ومنطقة الشرق الأوسط وأفريقيا، حيث يجمع بين تقنيات التعرف الضوئي على الحروف (OCR) فائقة الدقة باللغتين العربية والإنجليزية، والذكاء الاصطناعي لفهم سياق المستندات وأتمتة دورتها بالكامل.',
        headers: ['المؤشر التشغيلي', 'المعالجة اليدوية التقليدية', 'الأتمتة عبر GSD DocAI'],
        rows: [
          {
            metric: 'تكلفة التشغيل',
            legacy: 'أعباء إدارية وساعات عمل مرتفعة ومتكررة',
            automated: 'توفير 65% في تكاليف معالجة المستندات',
          },
          {
            metric: 'دقة استخلاص البيانات',
            legacy: 'عرضة للأخطاء البشرية الناتجة عن الإرهاق',
            automated: 'دقة استخلاص تتجاوز 98% (عربي وإنجليزي)',
          },
          {
            metric: 'التكامل مع الأنظمة',
            legacy: 'إعادة إدخال البيانات يدوياً في برامج الشركة',
            automated: 'ربط ومزامنة تلقائية مع أنظمة ERP و CRM',
          },
          {
            metric: 'فترة استرداد الاستثمار',
            legacy: 'تكلفة تشغيلية مستمرة بدون عائد مباشر',
            automated: 'فترة استرداد رأس مال (ROI) أقل من 6 أشهر',
          },
        ],
      },
      extraSections: [
        {
          heading: 'القدرات الأساسية التي تحقق وفورات فورية',
          points: [
            {
              index: '01',
              title: 'استخلاص ذكي ثنائي اللغة (العربية والإنجليزية)',
              description:
                'قراءة واستخراج البيانات الأساسية، والجداول، والبنود، والأختام من الفواتير المعقدة، والعقود، وأوامر التوريد، والمستندات الرسمية دون الحاجة لقوالب ثابتة.',
            },
            {
              index: '02',
              title: 'مزامنة سلسة مع أنظمة ERP و CRM',
              description:
                'التحقق الآلي من صحة البيانات المستخرجة وفق قواعد العمل، واكتشاف الفواتير المكررة تلقائياً، وترحيل السجلات مباشرة إلى النظام المالي للشركة.',
            },
            {
              index: '03',
              title: 'بحث دلالي فوري واسترجاع في ثوانٍ',
              description:
                'تحويل الأرشيف الجامد إلى قاعدة معرفة رقمية قابلة للبحث الفوري — مما يتيح للمديرين والمراجعين الوصول إلى أي بند تعاقدي أو معاملة مالية خلال ثوانٍ.',
            },
            {
              index: '04',
              title: 'سيادة وأمان كامل للبيانات (On-Premise أو Private Cloud)',
              description:
                'معالجة السجلات المالية والقانونية وبيانات العملاء داخل البنية التحتية الآمنة لشركتك لضمان الخصوصية الكاملة والامتثال التنظيمي.',
            },
          ],
        },
        {
          heading: 'الأثر الفعلي على إدارات الشركة',
          points: [
            {
              index: '01',
              title: 'الإدارة المالية والحسابات',
              description:
                'تسريع معالجة الفواتير والمطابقات المالية بنسبة تصل إلى 80%، ومنع التكرار في المدفوعات، وإغلاق الحسابات بدقة وسرعة دون زيادة عدد الموظفين.',
            },
            {
              index: '02',
              title: 'المشتريات وسلاسل الإمداد',
              description:
                'أتمتة مراجعة أوامر التوريد ومطابقتها مع أذون الاستلام لتقليل التأخير بين المخازن والإدارة المالية.',
            },
            {
              index: '03',
              title: 'الشؤون القانونية والامتثال',
              description:
                'متابعة دقيقة لتواريخ تجديد العقود والالتزامات التعاقدية مع جاهزية فورية لأي مراجعة أو تدقيق خارجي.',
            },
          ],
        },
      ],
      closingHeading: 'احسب العائد المتوقع (ROI) لمؤسستك',
      closingParagraph:
        'لست بحاجة إلى تغيير أنظمتك الأساسية لتحديث طريقة إدارة المستندات في شركتك. يتكامل GSD DocAI بسلاسة مع أنظمة الـ ERP الحالية ليحقق وفورات مالية ملموسة منذ الشهر الأول للتشغيل.',
      closingSecondaryParagraph:
        'هل أنت مستعد لمعرفة حجم التوفير الذي يمكن أن يحققه فريقك؟ تواصل مع GSD Technologies عبر موقعنا www.gsd-me.com لجدولة جلسة تقييم للعائد على الاستثمار (15 دقيقة) وعرض عملي مباشر باستخدام نماذج من مستندات شركتك.',
      keyMetricsHeading: 'الأثر المالي الموثق لنظام GSD DocAI',
      keyMetrics: [
        {
          value: '65%',
          label: 'خفض تكاليف المعالجة',
          detail: 'توفير فوري في ساعات الإدخال اليدوي والأعباء الإدارية المتكررة.',
        },
        {
          value: '+98%',
          label: 'دقة الاستخلاص (عربي وإنجليزي)',
          detail: 'قراءة دقيقة للفواتير والعقود والجداول والأختام دون قوالب جامدة.',
        },
        {
          value: '< 6 أشهر',
          label: 'فترة استرداد رأس المال (ROI)',
          detail: 'تكامل مباشر مع أنظمة ERP وCRM مع وفورات ملموسة منذ الشهر الأول.',
        },
      ],
      sectorsLabel: 'الإدارات الأكثر استفادة',
      sectors: [
        'الإدارة المالية والحسابات',
        'المشتريات وسلاسل الإمداد',
        'الشؤون القانونية والامتثال',
        'العمليات المؤسسية',
      ],
      topics: [
        '#GSD_DocAI',
        '#الإدارة_الذكية_للمستندات',
        '#استخلاص_البيانات_بالذكاء_الاصطناعي',
        '#أتمتة_الفواتير_والعقود',
        '#التحول_الرقمي_في_مصر',
        '#ERP',
        '#ROI',
      ],
      imageAlt:
        'منظومة GSD DocAI للإدارة الذكية للمستندات واستخلاص البيانات باللغتين العربية والإنجليزية والربط الفوري مع أنظمة ERP',
      imageCaption:
        'يحوّل GSD DocAI الفواتير والعقود وأوامر التوريد باللغتين العربية والإنجليزية إلى بيانات منظمة ومطابقة جاهزة للترحيل الفوري إلى أنظمة ERP.',
      demoPreselect: 'GSD-DocAi — جلسة تقييم العائد على الاستثمار (15 دقيقة) وعرض مباشر',
      ctaLabel: 'احجز جلسة تقييم العائد (15 دقيقة) لـ GSD DocAI',
      seoTitle: 'GSD DocAI: تحويل إدارة المستندات إلى عائد مالي حقيقي (ROI) | GSD Technologies',
      seoDescription:
        'اكتشف كيف يقلل نظام GSD DocAI تكاليف معالجة المستندات بنسبة 65% بدقة استخلاص تتجاوز 98% باللغتين العربية والإنجليزية وفترة استرداد رأس مال أقل من 6 أشهر.',
      seoKeywords:
        'الإدارة الذكية للمستندات, استخلاص البيانات بالذكاء الاصطناعي, أتمتة الفواتير والعقود, التحول الرقمي في مصر, GSD DocAI',
    },
  },
  {
    id: 'petrocore-carrot-vision-partnership',
    slug: 'gsd-technologies-carrot-vision-petrocore-strategic-partnership',
    categoryType: 'news',
    publishedIso: '2026-12-03',
    imageSrc: '/assets/aistudio/petrocore_1b50ef9c.jpg',
    en: {
      categoryLabel: 'Partnership News · Press Release',
      location: 'Cairo, Egypt',
      dateLabel: 'Strategic Announcement',
      readTime: '3 min read',
      title:
        'Strategic Partnership Uniting Industrial Safety Engineering Expertise with Next-Generation AI',
      excerpt:
        'GSD Technologies Egypt, exclusive regional distributor of Carrot Vision, signs a strategic business partnership with Petrocore to deploy AI Video Analytics across oil & gas, energy, industrial facilities, and banking.',
      introParagraphs: [
        'We are pleased to announce at GSD Technologies Egypt—represented by Mr. Tamer Sabry, Founder & Managing Director, as the exclusive regional distributor for Carrot Vision solutions, represented by Eng. Mustafa Ellebody—the signing of a strategic business partnership with Petrocore Petroleum Services & HSE Solutions, represented by Eng. Said Essa, Chairman of the Board, a leader in integrated engineering solutions, fire and gas systems, and oil & gas sector services.',
        'Under this partnership, Petrocore becomes an authorized Business Partner to deliver and deploy Carrot Vision AI Video Analytics solutions for its clients across the oil & gas, energy, industrial facilities, and banking sectors.',
      ],
      impactHeading:
        'Why This Partnership Is a Game-Changer for HSE, Operations, and Security Leaders',
      impactPoints: [
        {
          index: '01',
          title: 'Shifting from Reactive Response to Proactive Hazard Prevention',
          description:
            'Combining Petrocore’s specialized engineering expertise in fire and gas systems (NFPA / UL / FM) with Carrot Vision computer vision to detect smoke, flame, and personal protective equipment (AI-PPE) violations in milliseconds before incidents escalate.',
        },
        {
          index: '02',
          title: 'Securing High-Risk Environments & Industrial Turnarounds',
          description:
            'Strengthening real-time oversight during maintenance shutdowns, working at height (Rope Access), and critical zones across oil & gas facilities to uphold the highest standards of occupational health, safety, and compliance.',
        },
        {
          index: '03',
          title: 'Maximizing Return on Investment (ROI)',
          description:
            'Transforming existing CCTV camera networks already installed across industrial facilities and banks into an intelligent real-time analytics and decision-making system without replacing existing camera infrastructure.',
        },
      ],
      closingParagraph:
        'We are proud to welcome Petrocore to our partner network and look forward to working together to build safer, more sustainable workplaces across Egypt and the wider region.',
      signatoriesHeading: 'Partnership Representatives',
      signatories: [
        {
          organization: 'GSD Technologies Egypt',
          representative: 'Mr. Tamer Sabry',
          role: 'Founder & Managing Director · Exclusive Regional Distributor of Carrot Vision',
        },
        {
          organization: 'Carrot Vision',
          representative: 'Eng. Mustafa Ellebody',
          role: 'Carrot Vision Representative',
        },
        {
          organization: 'Petrocore Petroleum Services & HSE Solutions',
          representative: 'Eng. Said Essa',
          role: 'Chairman of the Board · Authorized Business Partner',
        },
      ],
      sectorsLabel: 'Target Deployment Sectors',
      sectors: ['Oil & Gas', 'Energy', 'Industrial Facilities', 'Banking & Financial Sites'],
      topics: [
        '#GSD_Technologies',
        '#CarrotVision',
        '#Petrocore',
        '#AI',
        '#VideoAnalytics',
        '#HSE',
        '#FireAndGas',
        '#OilAndGas',
        '#SmartSafety',
        '#DigitalTransformation',
        '#Egypt',
      ],
      imageAlt:
        'Strategic Partnership Announcement between GSD Technologies Egypt, Carrot Vision, and Petrocore showing executives holding signed partnership agreements',
      imageCaption:
        'Official partnership signing between GSD Technologies Egypt, Carrot Vision, and Petrocore.',
      demoPreselect:
        'Carrot Vision AI & Petrocore HSE Partnership — Oil & Gas, Fire & Gas AI Video Analytics',
      ctaLabel: 'Request an AI HSE & Fire/Gas Demo',
    },
    ar: {
      categoryLabel: 'أخبار الشراكات · بيان صحفي',
      location: 'القاهرة، مصر',
      dateLabel: 'إعلان استراتيجي',
      readTime: 'قراءة ٣ دقائق',
      title:
        'شراكة استراتيجية تجمع بين الخبرة الهندسية في السلامة الصناعية وأحدث تقنيات الذكاء الاصطناعي',
      excerpt:
        'تعلن GSD Technologies Egypt — الموزع الحصري لحلول Carrot Vision في المنطقة — عن توقيع شراكة عمل استراتيجية مع شركة بتروكور (Petrocore) لنشر حلول الذكاء الاصطناعي وتحليل الفيديو في قطاعات البترول والطاقة والمنشآت الصناعية والبنوك.',
      introParagraphs: [
        'يسعدنا في GSD Technologies Egypt — ويمثلها السيد/ تامر صبري (Tamer Sabry) المؤسس والمدير التنفيذي بصفتنا الموزع الحصري لحلول Carrot Vision في المنطقة، ويمثلها المهندس مصطفى اللبودي (Mustafa Ellebody) — الإعلان عن توقيع شراكة عمل استراتيجية مع شركة بتروكور للخدمات البترولية وحلول السلامة والبيئة (Petrocore) ويمثلها المهندس سعيد عيسى (Said Essa) رئيس مجلس الإدارة، الرائدة في الحلول الهندسية المتكاملة وأنظمة الحريق والغاز وخدمات قطاع النفط والغاز.',
        'بموجب هذه الشراكة، أصبحت بتروكور (Petrocore) شريك عمل معتمد (Business Partner) لتقديم ونشر حلول الذكاء الاصطناعي وتحليل الفيديو (AI Video Analytics) من Carrot Vision لعملائها في قطاعات البترول، الطاقة، المنشآت الصناعية، والبنوك.',
      ],
      impactHeading:
        'لماذا تمثل هذه الشراكة نقلة نوعية لمديري السلامة (HSE)، العمليات، والأمن؟',
      impactPoints: [
        {
          index: '01',
          title: 'الانتقال من الاستجابة إلى المنع الاستباقي للمخاطر',
          description:
            'دمج خبرة بتروكور الهندسية في أنظمة الحريق والغاز (NFPA / UL / FM) مع الرؤية الحاسوبية من Carrot Vision لرصد الدخان، الحريق، ومخالفات مهمات الوقاية الشخصية (AI-PPE) في أجزاء من الثانية قبل تفاقم الحوادث.',
        },
        {
          index: '02',
          title: 'تأمين البيئات عالية الخطورة والعمرات الصناعية',
          description:
            'تعزيز الرقابة اللحظية خلال أعمال الصيانة، العمل على المرتفعات (Rope Access)، والمناطق الحرجة في مواقع البترول والغاز لضمان أعلى درجات الامتثال والسلامة المهنية.',
        },
        {
          index: '03',
          title: 'تعظيم العائد على الاستثمار (ROI)',
          description:
            'تحويل شبكات كاميرات المراقبة (CCTV) القائمة بالفعل لدى المنشآت والبنوك إلى منظومة ذكية للتحليل الفوري واتخاذ القرار دون الحاجة لتغيير البنية التحتية.',
        },
      ],
      closingParagraph:
        'نحن فخورون بانضمام Petrocore إلى شبكة شركائنا، ونتطلع معاً إلى بناء بيئات عمل أكثر أماناً واستدامة في السوق المصري والإقليمي.',
      signatoriesHeading: 'أطراف وممثلو الشراكة',
      signatories: [
        {
          organization: 'GSD Technologies Egypt',
          representative: 'السيد/ تامر صبري (Tamer Sabry)',
          role: 'المؤسس والمدير التنفيذي · الموزع الحصري لحلول Carrot Vision في المنطقة',
        },
        {
          organization: 'Carrot Vision',
          representative: 'المهندس مصطفى اللبودي (Mustafa Ellebody)',
          role: 'ممثل شركة Carrot Vision',
        },
        {
          organization: 'بتروكور للخدمات البترولية وحلول السلامة والبيئة (Petrocore)',
          representative: 'المهندس سعيد عيسى (Said Essa)',
          role: 'رئيس مجلس الإدارة · شريك عمل معتمد (Business Partner)',
        },
      ],
      sectorsLabel: 'القطاعات المستهدفة',
      sectors: ['قطاع البترول والغاز', 'الطاقة', 'المنشآت الصناعية', 'البنوك والمؤسسات المالية'],
      topics: [
        '#GSD_Technologies',
        '#CarrotVision',
        '#Petrocore',
        '#AI',
        '#VideoAnalytics',
        '#HSE',
        '#FireAndGas',
        '#OilAndGas',
        '#SmartSafety',
        '#DigitalTransformation',
        '#Egypt',
        '#الذكاء_الاصطناعي',
        '#السلامة_والصحة_المهنية',
        '#قطاع_البترول',
      ],
      imageAlt:
        'إعلان الشراكة الاستراتيجية بين GSD Technologies Egypt وCarrot Vision وشركة بتروكور (Petrocore) مع صور مراسم التوقيع',
      imageCaption:
        'مراسم توقيع الشراكة الاستراتيجية بين GSD Technologies Egypt وCarrot Vision وشركة بتروكور (Petrocore).',
      demoPreselect:
        'شراكة Carrot Vision وبتروكور — حلول تحليل الفيديو والسلامة الصناعية (HSE) والحريق والغاز',
      ctaLabel: 'اطلب عرضاً لحلول Carrot Vision وبتروكور',
    },
  },
];

export function getNewsBlogPosts(lang: Language): ResolvedNewsBlogPost[] {
  return NEWS_BLOG_POSTS.map((post) => {
    const localized = lang === 'ar' ? post.ar : post.en;
    return {
      id: post.id,
      slug: post.slug,
      categoryType: post.categoryType,
      publishedIso: post.publishedIso,
      imageSrc: post.imageSrc,
      videoSrc: post.videoSrc,
      imageFit: post.imageFit,
      ...localized,
    };
  });
}
