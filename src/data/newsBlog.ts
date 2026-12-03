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
  closingParagraph: string;
  signatoriesHeading: string;
  signatories: NewsSignatory[];
  sectorsLabel: string;
  sectors: string[];
  topics: string[];
  imageAlt: string;
  imageCaption: string;
  demoPreselect: string;
}

export interface NewsBlogPost {
  id: string;
  slug: string;
  categoryType: NewsCategoryType;
  publishedIso: string;
  imageSrc: string;
  en: LocalizedNewsPost;
  ar: LocalizedNewsPost;
}

export interface ResolvedNewsBlogPost extends LocalizedNewsPost {
  id: string;
  slug: string;
  categoryType: NewsCategoryType;
  publishedIso: string;
  imageSrc: string;
}

export const NEWS_BLOG_POSTS: NewsBlogPost[] = [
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
      ...localized,
    };
  });
}
