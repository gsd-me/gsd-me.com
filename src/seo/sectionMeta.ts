export type SolutionSubpageId =
  | 'sol-industrial-hse'
  | 'sol-retail-malls-compounds'
  | 'sol-fleet-dms'
  | 'sol-decision-intelligence';

export type EcosystemPageId =
  | 'eco-carrot-vision'
  | 'eco-eocortex'
  | 'eco-makkook-dios'
  | 'eco-aipix'
  | 'eco-vehicle-ai'
  | 'eco-gsd-docai'
  | 'eco-gsd-ai-attendance'
  | 'eco-retail-command';

export type SectionId =
  | 'top'
  | 'ecosystem'
  | 'solutions'
  | 'customers'
  | 'about'
  | 'success-stories'
  | 'partners'
  | 'news-blog'
  | 'contact'
  | SolutionSubpageId
  | EcosystemPageId;

export function isSolutionSubpageId(id: string): id is SolutionSubpageId {
  return (
    id === 'sol-industrial-hse' ||
    id === 'sol-retail-malls-compounds' ||
    id === 'sol-fleet-dms' ||
    id === 'sol-decision-intelligence'
  );
}

export function isEcosystemPageId(id: string): id is EcosystemPageId {
  return (
    id === 'eco-carrot-vision' ||
    id === 'eco-eocortex' ||
    id === 'eco-makkook-dios' ||
    id === 'eco-aipix' ||
    id === 'eco-vehicle-ai' ||
    id === 'eco-gsd-docai' ||
    id === 'eco-gsd-ai-attendance' ||
    id === 'eco-retail-command'
  );
}

export const ECOSYSTEM_SERVICE_TO_PAGE_ID: Record<string, EcosystemPageId> = {
  'carrot-vision': 'eco-carrot-vision',
  eocortex: 'eco-eocortex',
  'makkook-dios': 'eco-makkook-dios',
  aipix: 'eco-aipix',
  'vehicle-ai': 'eco-vehicle-ai',
  'gsd-docai': 'eco-gsd-docai',
  'gsd-ai-attendance': 'eco-gsd-ai-attendance',
  'retail-command': 'eco-retail-command',
};

export interface SectionSeoConfig {
  id: SectionId;
  slug: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  ogImageAlt: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

export const DEFAULT_CANONICAL_ORIGIN = 'https://www.gsd-me.com';

export const SECTION_SEO_LIST: SectionSeoConfig[] = [
  {
    id: 'top',
    slug: '/',
    title: 'AI Video Analytics, HSE AI Solutions & CCTV AI Safety | GSD',
    description:
      'Enterprise AI Video Analytics, HSE AI Solutions, CCTV AI Integration, PPE Detection, Industrial Safety AI, QHSE Automation, VAAS & Retail Video Analytics.',
    keywords:
      'AI, AI Enterprise Solutions Provider, AI Video Analytics, HSE AI Solutions, AI Safety, CCTV, VAAS, VSaaS, Video Analytics, Computer Vision, AI Security, Artificial Intel, Artificial Intelligence, Industrial HSE, Occupational Health & Safety, PPE Detection, Oil & Gas Safety, Predictive Safety Analytics, CCTV AI Integration, QHSE Automation, Intelligent Document Processing, People Counting & Heatmaps, Retail Video Analytics, Mobile Phone Detection, Industrial Safety AI, AI HSE compliance Egypt, GSD Technologies Egypt',
    ogImage: '/src/assets/images/hero_control_center_1794852239757.jpg',
    ogImageAlt: 'GSD Technologies AI video analytics and computer vision command room',
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    id: 'ecosystem',
    slug: '/gsd-services-ecosystem',
    title: 'AI Video Analytics, VAAS, QHSE Automation & IDP Suite | GSD',
    description:
      'CCTV AI Integration across Carrot Vision Industrial Safety AI, Eocortex Computer Vision, Aipix VAAS / Cloud VSaaS, DMS Mobile Phone Detection & GSD-DocAi IDP.',
    keywords:
      'AI, AI Video Analytics, Video Analytics, Computer Vision, VAAS, Cloud VSaaS Middle East, AI Security, Artificial Intel, Artificial Intelligence, CCTV AI Integration, QHSE Automation, Predictive Safety Analytics, Intelligent Document Processing, Retail Video Analytics, People Counting & Heatmaps, Mobile Phone Detection, Eocortex partner Egypt, Carrot Vision AI Egypt, hardware-agnostic VMS, Makkook decision intelligence Egypt, GSD-DocAi',
    ogImage: '/src/assets/images/ecosystem_industrial_ai_1794852240167.jpg',
    ogImageAlt: 'Industrial computer vision and AI cameras monitoring overhead cranes and PPE',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    id: 'solutions',
    slug: '/our-solutions',
    title: 'Industrial HSE, Retail Video Analytics & AI Security | GSD',
    description:
      'Turnkey CCTV AI Integration for Industrial HSE, Occupational Health & Safety, PPE Detection, People Counting & Heatmaps, AI Security & LPR gate control.',
    keywords:
      'HSE AI Solutions, Industrial HSE, Occupational Health & Safety, Industrial Safety AI, PPE Detection, Oil & Gas Safety, CCTV, CCTV AI Integration, AI Security, Video Analytics, Computer Vision, People Counting & Heatmaps, Retail Video Analytics, LPR gate control Egypt, ANPR camera system Cairo, ONVIF AI video analytics Egypt',
    ogImage: '/src/assets/images/solutions_smart_facility_1794852240500.jpg',
    ogImageAlt: 'AI cameras running face recognition, AI counting, and facility safety monitoring',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    id: 'customers',
    slug: '/customers',
    title: 'Enterprise AI Safety & Video Analytics Clients Egypt | GSD',
    description:
      'Trusted for AI Video Analytics, Industrial Safety AI, Oil & Gas Safety, and Retail Video Analytics by Heidelberg Materials, Orascom CPD, Master Gas & Mlameh.',
    keywords:
      'AI Safety, Industrial Safety AI, Oil & Gas Safety, AI Video Analytics, Retail Video Analytics, Heidelberg Materials Egypt AI, Orascom CPD HSE AI, Arabian Cement video analytics, Master Gas AI driver camera, Mlameh AI store',
    ogImage: '/src/assets/images/stories_cement_fleet_1794852242743.jpg',
    ogImageAlt: 'Cement plants and commercial fleets using GSD computer vision safety systems',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    id: 'about',
    slug: '/about',
    title: 'About GSD Technologies | Computer Vision & AI Safety MEA',
    description:
      '25+ years of MEA ICT leadership delivering AI Video Analytics, HSE AI Solutions, CCTV AI Integration, QHSE Automation & Intelligent Document Processing.',
    keywords:
      'AI, Artificial Intel, Artificial Intelligence, Computer Vision, AI Safety, AI Security, HSE AI Solutions, CCTV AI Integration, QHSE Automation, Intelligent Document Processing, GSD Technologies Egypt, computer vision integrator Cairo',
    ogImage: '/src/assets/images/about_cairo_engineering_1794852240968.jpg',
    ogImageAlt: 'GSD Technologies computer vision and systems engineering team in Cairo',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'success-stories',
    slug: '/success-stories',
    title: 'Industrial Safety AI, QHSE Automation & Retail Cases | GSD',
    description:
      '6 verified deployments: cement & paper fire/PPE Detection, Mobile Phone Detection, Predictive Safety Analytics, Oil & Gas fleet DMS & People Counting & Heatmaps.',
    keywords:
      'Industrial Safety AI, QHSE Automation, PPE Detection, Mobile Phone Detection, Predictive Safety Analytics, Occupational Health & Safety, Oil & Gas Safety, Retail Video Analytics, People Counting & Heatmaps, CCTV AI Integration, paper packaging fire prevention AI Egypt',
    ogImage: '/src/assets/images/stories_cement_fleet_1794852242743.jpg',
    ogImageAlt: 'Heavy industry and commercial truck fleet protected by AI video and driver cameras',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    id: 'partners',
    slug: '/our-partners',
    title: 'AI Security, VAAS & Computer Vision Partners MEA | GSD',
    description:
      'Authorized Egypt & MEA partnerships with Carrot Vision HSE AI, Eocortex Video Analytics, Aipix VAAS, Makkook DIOS, AIS, Claromentis, Augnito, TSPlus, Petrocore, SDS & Minaret Group.',
    keywords:
      'AI Security, VAAS, Video Analytics, Computer Vision, HSE AI Solutions, Intelligent Document Processing, Carrot Vision partner, Eocortex Egypt, Makkook DIOS, Aipix cloud surveillance, AIS edge AI, Claromentis, Augnito, Petrocore, SDS Smart Way Digital Solutions, Minaret Group, Al-Manarat ERP',
    ogImage: '/assets/gsd-logo-banner.png',
    ogImageAlt: 'GSD Technologies Egypt — AI Enterprise Solutions Provider',
    changefreq: 'monthly',
    priority: '0.75',
  },
  {
    id: 'contact',
    slug: '/contact-us',
    title: 'Book an AI Video Analytics & HSE AI Solutions Demo | GSD',
    description:
      'Schedule a CCTV AI Integration, PPE Detection, QHSE Automation, Retail Video Analytics, or Intelligent Document Processing demo at sales@gsd-me.com.',
    keywords:
      'AI Video Analytics demo, HSE AI Solutions Egypt, CCTV AI Integration Cairo, PPE Detection POC, QHSE Automation demo, Retail Video Analytics demo, Intelligent Document Processing Cairo, sales@gsd-me.com',
    ogImage: '/assets/gsd-logo-banner.png',
    ogImageAlt: 'GSD Technologies Egypt — AI Enterprise Solutions Provider',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    id: 'sol-industrial-hse',
    slug: '/solutions/industrial-hse-video-analytics',
    title: 'Industrial Safety AI, HSE AI Solutions & PPE Detection | GSD',
    description:
      'Industrial HSE & Occupational Health & Safety via CCTV AI Integration: PPE Detection, Oil & Gas Safety, Mobile Phone Detection, QHSE Automation & fire AI.',
    keywords:
      'HSE AI Solutions, AI Safety, Industrial HSE, Occupational Health & Safety, Industrial Safety AI, PPE Detection, Oil & Gas Safety, Predictive Safety Analytics, CCTV AI Integration, QHSE Automation, Mobile Phone Detection, AI Video Analytics, Computer Vision, CCTV, Carrot Vision AI Egypt',
    ogImage: '/src/assets/images/solution_carrot_vision_1794865969929.jpg',
    ogImageAlt: 'Carrot Vision industrial HSE AI monitoring PPE compliance and overhead cranes',
    changefreq: 'weekly',
    priority: '0.95',
  },
  {
    id: 'sol-retail-malls-compounds',
    slug: '/solutions/retail-malls-smart-compounds',
    title: 'Retail Video Analytics, People Counting & Heatmaps | GSD',
    description:
      'Retail Video Analytics, People Counting & Heatmaps, POS CCTV AI Integration, AI Security, VAAS & LPR gate control for malls, retail chains, and compounds.',
    keywords:
      'Retail Video Analytics, People Counting & Heatmaps, AI Video Analytics, Video Analytics, Computer Vision, AI Security, VAAS, CCTV, CCTV AI Integration, LPR gate control Egypt, ANPR camera system Cairo, POS camera integration Egypt',
    ogImage: '/src/assets/images/solutions_smart_facility_1794852240500.jpg',
    ogImageAlt: 'Commercial mall and smart compound monitored by AI counting and LPR cameras',
    changefreq: 'weekly',
    priority: '0.95',
  },
  {
    id: 'sol-fleet-dms',
    slug: '/solutions/fleet-driver-monitoring-dms',
    title: 'Oil & Gas Safety, Fleet DMS & Mobile Phone Detection | GSD',
    description:
      'AI Safety & Oil & Gas Safety for commercial fleets: in-cabin DMS fatigue and Mobile Phone Detection, Predictive Safety Analytics & ADAS collision alerts.',
    keywords:
      'Oil & Gas Safety, AI Safety, Mobile Phone Detection, Predictive Safety Analytics, AI Video Analytics, Computer Vision, Industrial Safety AI, AI fleet driver monitoring Egypt, DMS dashcam fleet safety, ADAS collision warning Egypt',
    ogImage: '/src/assets/images/stories_cement_fleet_1794852242743.jpg',
    ogImageAlt: 'Commercial heavy truck logistics fleet protected by in-cabin DMS and ADAS cameras',
    changefreq: 'weekly',
    priority: '0.95',
  },
  {
    id: 'sol-decision-intelligence',
    slug: '/solutions/decision-intelligence-makkook',
    title: 'Makkook Decision Intelligence AI & Supply Chain OS | GSD',
    description:
      'Artificial Intelligence decision OS with 60+ engines for production scheduling, Predictive Safety Analytics alignment, fleet routing & Intelligent Document Processing.',
    keywords:
      'AI, Artificial Intel, Artificial Intelligence, Makkook decision intelligence Egypt, AI production scheduling, Predictive Safety Analytics, Intelligent Document Processing, supply chain optimization MEA',
    ogImage: '/src/assets/images/solution_makkook_dios_1794865969666.jpg',
    ogImageAlt: 'Makkook DIOS algorithmic optimization across production lines and logistics dispatch',
    changefreq: 'weekly',
    priority: '0.95',
  },
  {
    id: 'news-blog',
    slug: '/news-blog',
    title: 'News & Blog | GSD DocAI Financial ROI, Carrot Vision & Petrocore',
    description:
      'Discover how GSD DocAI cuts document processing costs by 65% with 98%+ Arabic & English OCR accuracy and sub-6-month ROI, alongside GSD Technologies Egypt news and partnerships.',
    keywords:
      'AI Document Management Egypt, Intelligent OCR Arabic English, GSD DocAI, Automated Invoice Processing ROI, Enterprise Document Automation MEA, GSD Technologies news, Carrot Vision Egypt, Petrocore partnership, AI Video Analytics, HSE AI Solutions, Oil & Gas Safety, Smart Safety Egypt',
    ogImage: '/src/assets/images/solution_gsd_docai_1794865969909.jpg',
    ogImageAlt:
      'GSD DocAI — Turning Document Workflows into Real Financial ROI | GSD Technologies',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    id: 'eco-carrot-vision',
    slug: '/ecosystem/carrot-vision',
    title: 'Carrot Vision AI | 24/7 Industrial QHSE & CCTV Safety | GSD',
    description:
      'The leading AI QHSE management system on existing CCTV: 18+ safety modules (PPE, fire & smoke, thermal RDF, fall, crane, forklift) running 100% on-premise with 96% fewer violations.',
    keywords:
      'Carrot Vision AI Egypt, Industrial QHSE AI, PPE Detection CCTV, Thermal Fire Detection, Overhead Crane Safety AI, Forklift Safety AI, HSE AI Solutions',
    ogImage: '/src/assets/images/solution_carrot_vision_1794865969929.jpg',
    ogImageAlt: 'Carrot Vision AI industrial QHSE monitoring on existing CCTV cameras',
    changefreq: 'weekly',
    priority: '0.92',
  },
  {
    id: 'eco-eocortex',
    slug: '/ecosystem/eocortex',
    title: 'Eocortex Open-Platform AI VMS & 7 Sector Solutions | GSD',
    description:
      'Hardware-agnostic AI VMS running 25+ native analytics across 100+ camera brands and 7 sectors: restaurants, hospitals, malls, compounds, corporate offices, hotels, and retail.',
    keywords:
      'Eocortex Egypt, Open-Platform AI VMS, ONVIF Video Analytics, LPR Barrier Control, Face Recognition VMS, Crowd Counting AI, Smart Facility VMS',
    ogImage: '/src/assets/images/solutions_smart_facility_1794852240500.jpg',
    ogImageAlt: 'Eocortex open-platform AI VMS for smart commercial facilities',
    changefreq: 'weekly',
    priority: '0.92',
  },
  {
    id: 'eco-makkook-dios',
    slug: '/ecosystem/makkook-dios',
    title: 'Makkook DIOS | Decision Intelligence Operating System | GSD',
    description:
      'Optimization-native Decision Intelligence OS with 60+ mathematical solver engines across Production, Supply Chain, Logistics & Retail—delivering 300%+ Year-1 ROI in 2–3 months.',
    keywords:
      'Makkook DIOS Egypt, Decision Intelligence OS, Mathematical Optimization AI, Production Scheduling Optimization, Supply Chain AI MEA, Fleet Routing Optimization',
    ogImage: '/src/assets/images/solution_makkook_dios_1794865969666.jpg',
    ogImageAlt: 'Makkook DIOS optimization across manufacturing, logistics, and retail',
    changefreq: 'weekly',
    priority: '0.92',
  },
  {
    id: 'eco-aipix',
    slug: '/ecosystem/aipix-suite',
    title: 'Aipix & GSD AI Video Analytics Suite for Commercial Business | GSD',
    description:
      'Cloud VSaaS & 8-module AI Video Analytics Suite: People Counting, Visitor Demographics, Car Counting & Parking, Visitor Emotions, Restricted Zones, Fire & Smoke, and Multi-Branch Cloud Monitoring.',
    keywords:
      'Aipix Suite Middle East, Cloud VSaaS Egypt, Commercial AI Video Analytics, People Counting AI, Visitor Emotions AI, Car Parking Analytics, Multi-Branch Cloud CCTV',
    ogImage: '/src/assets/images/vertical_malls_shopping_1796421338847.jpg',
    ogImageAlt: 'GSD and Aipix commercial AI video analytics suite',
    changefreq: 'weekly',
    priority: '0.92',
  },
  {
    id: 'eco-vehicle-ai',
    slug: '/ecosystem/dms-adas',
    title: 'Vehicle AI Monitoring: In-Cabin DMS & Forward ADAS | GSD',
    description:
      'Protect commercial fleets with real-time in-cabin Driver Monitoring (fatigue, phone distraction, biometric Driver ID) and forward ADAS collision, headway, and lane departure alerts.',
    keywords:
      'DMS Driver Monitoring Egypt, ADAS Fleet Safety, AI Driver Camera, Fatigue Detection Fleet, Mobile Phone Detection Driver, Commercial Fleet AI MEA',
    ogImage: '/src/assets/images/case_gas_fleet_1796287618846.jpg',
    ogImageAlt: 'Commercial fleet trucks protected by in-cabin DMS and forward ADAS AI cameras',
    changefreq: 'weekly',
    priority: '0.92',
  },
  {
    id: 'eco-gsd-docai',
    slug: '/ecosystem/gsd-docai',
    title: 'GSD-DocAi | Neural OCR, IDP & ISO 15489 Document Governance | GSD',
    description:
      'Enterprise Intelligent Document Management with zero-client scanning, Arabic & English neural OCR, SLA approval workflows, ABAC security, and ISO 15489 / 21 CFR Part 11 compliance in 4 weeks.',
    keywords:
      'GSD-DocAi Egypt, Intelligent Document Processing, Arabic English Neural OCR, ISO 15489 Governance, 21 CFR Part 11 Compliance, Automated Document Workflows MEA',
    ogImage: '/src/assets/images/solution_gsd_docai_1794865969909.jpg',
    ogImageAlt: 'GSD-DocAi intelligent document management and neural OCR suite',
    changefreq: 'weekly',
    priority: '0.92',
  },
  {
    id: 'eco-gsd-ai-attendance',
    slug: '/ecosystem/gsd-ai-attendance',
    title: 'Smart Employee Attendance & HR Insights on Existing CCTV | GSD',
    description:
      '100% in-house, private AI employee attendance using existing security cameras—zero monthly fees, stops buddy punching, supports split & past-midnight shifts, and exports 5 payroll formats.',
    keywords:
      'AI Employee Attendance Egypt, Camera Attendance System, Replace Fingerprint Punch Machine, In-House HR Attendance Software, Multi-Branch Attendance CCTV',
    ogImage: '/src/assets/images/about_cairo_engineering_1794852240968.jpg',
    ogImageAlt: 'Smart employee attendance and HR reporting powered by existing cameras',
    changefreq: 'weekly',
    priority: '0.92',
  },
  {
    id: 'eco-retail-command',
    slug: '/ecosystem/retail-command',
    title: 'Retail Command & Virtual Manager | True Conversion & POS AI | GSD',
    description:
      'Real-time visibility across 10 to 50+ retail branches: dual-camera staff subtraction, true shopper footfall, direct POS sync (AOV, UPT), and AI Virtual Manager prescriptive actions.',
    keywords:
      'Retail Command Virtual Manager, True Conversion Rate Retail, Staff-Subtracted Footfall Counting, POS Camera Integration Egypt, Multi-Branch Retail AI Analytics',
    ogImage: '/src/assets/images/vertical_ai_retail_store_1796421340812.jpg',
    ogImageAlt: 'Retail Command and Virtual Manager multi-branch conversion analytics',
    changefreq: 'weekly',
    priority: '0.92',
  },
];

export const SECTION_SEO_BY_ID: Record<SectionId, SectionSeoConfig> = SECTION_SEO_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SectionId, SectionSeoConfig>,
);

export function getSectionByPathname(pathname: string): SectionId | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/our-partners-1') {
    return 'partners';
  }
  if (normalized.startsWith('/blog/')) {
    return 'news-blog';
  }
  const match = SECTION_SEO_LIST.find((item) => item.slug === normalized);
  return match ? match.id : null;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateSitemapXml(baseOrigin: string, lastmodDate: string): string {
  const cleanOrigin = baseOrigin.replace(/\/+$/, '');
  const urls = SECTION_SEO_LIST.map((section) => {
    const loc = section.slug === '/' ? `${cleanOrigin}/` : `${cleanOrigin}${section.slug}`;
    const imageLoc = `${cleanOrigin}${section.ogImage}`;
    return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(lastmodDate)}</lastmod>
    <changefreq>${section.changefreq}</changefreq>
    <priority>${section.priority}</priority>
    <image:image>
      <image:loc>${escapeXml(imageLoc)}</image:loc>
      <image:title>${escapeXml(section.title)}</image:title>
    </image:image>
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

export function generateRobotsTxt(baseOrigin: string): string {
  const cleanOrigin = baseOrigin.replace(/\/+$/, '');
  return `User-agent: *
Allow: /

Sitemap: ${cleanOrigin}/sitemap.xml
`;
}
