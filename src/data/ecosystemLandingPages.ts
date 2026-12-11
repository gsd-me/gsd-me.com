import type {EcosystemPageId} from '../seo/sectionMeta';

export interface EcosystemLandingKpi {
  value: string;
  label: string;
  context: string;
}

export interface EcosystemChallengePair {
  index: string;
  challenge: string;
  resolution: string;
}

export interface EcosystemArchitectureCard {
  index: string;
  tag: string;
  title: string;
  detail: string;
  bullets?: string[];
}

export interface EcosystemInteractiveTab {
  id: string;
  label: string;
  badge?: string;
  summary: string;
  metrics?: {value: string; label: string}[];
  columns: {
    title: string;
    items: string[];
  }[];
}

export interface EcosystemComparisonTable {
  eyebrow: string;
  heading: string;
  columns: [string, string, string];
  rows: {
    metric: string;
    legacy: string;
    modern: string;
  }[];
}

export interface EcosystemFormulaBanner {
  eyebrow: string;
  title: string;
  formula: string;
  note: string;
}

export interface EcosystemRolloutStep {
  step: string;
  title: string;
  detail: string;
}

export interface EcosystemReferenceItem {
  name: string;
  detail: string;
}

export interface EcosystemLandingData {
  id: EcosystemPageId;
  serviceId: string;
  slug: string;
  index: string;
  eyebrow: string;
  shortName: string;
  category: string;
  h1: string;
  subtitle: string;
  lead: string;
  heroImage: {src: string; alt: string};
  vendorLogos?: {src: string; alt: string}[];
  demoPreselect: string;
  kpis: EcosystemLandingKpi[];
  formulaBanner?: EcosystemFormulaBanner;
  challengesSection: {
    eyebrow: string;
    heading: string;
    subcopy?: string;
    items: EcosystemChallengePair[];
  };
  architectureSection: {
    eyebrow: string;
    heading: string;
    subcopy?: string;
    items: EcosystemArchitectureCard[];
  };
  interactiveTabsSection: {
    eyebrow: string;
    heading: string;
    subcopy?: string;
    tabs: EcosystemInteractiveTab[];
  };
  comparisonTable?: EcosystemComparisonTable;
  rolloutSection: {
    eyebrow: string;
    heading: string;
    steps: EcosystemRolloutStep[];
  };
  referencesStrip?: {
    eyebrow: string;
    heading: string;
    items: EcosystemReferenceItem[];
  };
  includeCarrotDashboard?: boolean;
}

export const ECOSYSTEM_LANDING_PAGES: EcosystemLandingData[] = [
  // =========================================================================
  // 01. CARROT VISION AI
  // =========================================================================
  {
    id: 'eco-carrot-vision',
    serviceId: 'carrot-vision',
    slug: '/ecosystem/carrot-vision',
    index: '01',
    eyebrow: 'GSD Technologies · AI Enterprise Solutions Provider · Industrial QHSE',
    shortName: 'Carrot Vision AI',
    category: 'Industrial HSE & Video AI',
    h1: 'Carrot Vision AI — Your 24/7 Automated QHSE Engineer on Existing CCTV',
    subtitle: 'The leading AI QHSE management system transforming passive plant cameras into proactive, life-saving hazard detection.',
    lead: 'Industrial accidents cost the global economy $3T annually (~4% of world GDP) and average $1.5M per major injury. Carrot Vision connects directly to your existing plant CCTV and runs 100% on-premise—delivering 18+ specialized QHSE detection modules with sub-5-second alert response.',
    heroImage: {
      src: '/src/assets/images/solution_carrot_vision_1794865969929.jpg',
      alt: 'Carrot Vision QHSE computer vision monitoring PPE compliance and overhead crane safety inside an industrial plant',
    },
    vendorLogos: [{src: '/assets/partners/carrot-vision.png', alt: 'Carrot Vision AI logo'}],
    demoPreselect: 'Carrot Vision AI — Industrial HSE & Video AI',
    kpis: [
      {value: '96%', label: 'Violation Reduction', context: 'Compliance climbs from 45% to 98% by Month 6'},
      {value: '76–86%', label: 'Fewer Safety Incidents', context: 'Measured within the first 3 months of go-live'},
      {value: '<5s', label: 'Alert Response Time', context: 'Instant Email, WhatsApp, Telegram & PLC triggers'},
      {value: '<12 Mo.', label: 'Typical Payback Period', context: '20–40% lower injury & illness costs (OSHA)'},
    ],
    formulaBanner: {
      eyebrow: 'Proven Safety Compliance Curve',
      title: 'Sustained behavioral transformation from manual inspection to continuous AI oversight',
      formula: '45% Manual Baseline  →  72% Month 1  →  88% Month 3  →  98% Month 6',
      note: 'Average clients expand their deployment 3× across additional production lines and sister plants after initial proof of value.',
    },
    challengesSection: {
      eyebrow: 'Why Industrial Leaders Deploy Carrot Vision',
      heading: 'Eliminating the blind spots and indirect costs of manual QHSE audits',
      subcopy: 'Indirect costs of industrial incidents—downtime, investigations, regulatory exposure, and lost productivity—multiply direct injury costs by 2–10×.',
      items: [
        {
          index: '01',
          challenge: 'Fatigue & blind spots in manual safety patrols across 24/7 shifts',
          resolution: 'Automated QHSE engine monitors every connected CCTV stream day, night, and weekends without fatigue.',
        },
        {
          index: '02',
          challenge: 'Dusty, low-light harsh industrial zones defeating generic video analytics',
          resolution: 'SOTA computer vision tuned specifically for cement dust, kilns, workshops, and outdoor yards with site-specific calibration.',
        },
        {
          index: '03',
          challenge: 'Delayed fire, smoke, and thermal hotspot awareness in RDF & warehouse piles',
          resolution: 'Early flame/smoke vision plus thermal camera hotspot monitoring (detecting 153.8°C RDF spikes before open ignition).',
        },
        {
          index: '04',
          challenge: 'Strict plant data privacy prohibiting cloud video streaming',
          resolution: '100% on-premise installation on local plant servers with best-in-class AI functions-per-GPU hardware efficiency.',
        },
      ],
    },
    architectureSection: {
      eyebrow: '5 Core Differentiators · 4 Integrated Safety Domains',
      heading: 'Comprehensive 18+ module QHSE library engineered for heavy industry',
      items: [
        {
          index: '01',
          tag: 'Worker Protection',
          title: 'PPE, Uniform & Habit Compliance',
          detail: 'Continuous detection of mandatory protective equipment and unsafe behavioral habits across active production lines.',
          bullets: [
            'Hard hats, reflective vests, thermal suits, gloves, goggles & boots',
            'Approved site uniform & coverall compliance verification',
            'Mobile phone distraction, smoking & seat-belt monitoring',
          ],
        },
        {
          index: '02',
          tag: 'Critical Hazard AI',
          title: 'Fire, Smoke & Thermal RDF Guard',
          detail: 'Sub-5-second early hazard alerting for visual flames, smoke plumes, and abnormal thermal spikes before catastrophic loss.',
          bullets: [
            'Visual fire & indoor/outdoor smoke plume detection',
            'Thermal camera RDF fuel pile & kiln hotspot alerts',
            'Fall / Man-Down collapse detection for lone workers',
          ],
        },
        {
          index: '03',
          tag: 'Heavy Equipment & Zones',
          title: 'Cranes, Forklifts & Red-Zone Geofencing',
          detail: 'Real-time spatial rules keeping pedestrians clear of overhead loads, moving forklifts, and restricted machinery.',
          bullets: [
            'Overhead crane & hanging-load under-zone alerts',
            'Forklift speed, pedestrian proximity & aisle safety rules',
            'Time/headcount restricted zones & wrong-direction trespassing',
          ],
        },
        {
          index: '04',
          tag: 'Governance & Automation',
          title: 'Face ID Attribution, LPR & PLC Interlocks',
          detail: 'Closes the loop from detection to corrective action with named accountability, camera health, and machine interlocks.',
          bullets: [
            'Face Recognition linking violations to worker/contractor records',
            'Direct PLC triggers, Email, WhatsApp & Telegram notifications',
            'Camera sabotage/tamper alerts, LPR & automated object counting',
          ],
        },
      ],
    },
    interactiveTabsSection: {
      eyebrow: 'Complete Module Catalog · 16+ Field-Proven Modules',
      heading: 'Explore every Carrot Vision AI module by operational risk domain',
      tabs: [
        {
          id: 'ppe-worker',
          label: 'Worker Safety & PPE',
          badge: '5 Core Modules',
          summary: 'Enforce PPE, site coveralls, ergonomics, and behavioral rules automatically across every shift without manual clipboard patrols.',
          columns: [
            {
              title: 'Detected Gear & Attire',
              items: [
                'PPE Detection: helmets, high-visibility vests, thermal suits, gloves & safety boots',
                'Uniform Detection: ensures authorized coveralls in designated plant zones',
                'Face Recognition: attributes verified violations to employee/contractor directories',
              ],
            },
            {
              title: 'Behavioral & Medical Alerts',
              items: [
                'Fall / Man-Down Detection: flags collapses and slips immediately for emergency response',
                'Smoking & Mobile Phone Usage Detection in hazardous and machine zones',
                'Personnel Monitoring: tracks workstation presence and minimum safe staffing',
              ],
            },
          ],
        },
        {
          id: 'fire-thermal',
          label: 'Fire, Smoke & Thermal',
          badge: 'Early Prevention',
          summary: 'Combine optical cameras with radiometric thermal sensors to intercept combustion risks minutes before sprinklers or conventional detectors react.',
          columns: [
            {
              title: 'Optical & Thermal Analytics',
              items: [
                'Early Flame & Smoke Plume AI in open yards, warehouses, and pump halls',
                'Thermal Camera RDF Fire Monitoring (proven 153.8°C hotspot catch vs 16.6°C ambient)',
                '24/7 continuous heat-threshold escalation for kilns, silos, and waste bale storage',
              ],
            },
            {
              title: 'Incident Evidence & Standards',
              items: [
                'Instant snapshot & clip archival supporting visual Root Cause Analysis (RCA) & CAPA',
                'Supports PTW, LOTO, COSHH, JSA, JHA, HAZID & ALARP safety frameworks',
                'Directly reduces LTIFR & TRIR through Proactive, Active & Predictive HSE KPIs',
              ],
            },
          ],
        },
        {
          id: 'zones-machinery',
          label: 'Cranes, Forklifts & Zones',
          badge: 'Heavy Equipment',
          summary: 'Enforce strict spatial separation between walking personnel and high-energy industrial machinery.',
          columns: [
            {
              title: 'Machinery & Lifting Safety',
              items: [
                'Overhead Crane & Hanging Load Zones: alerts when staff walk beneath suspended loads',
                'Forklift Safety: aisle proximity, pedestrian collision avoidance & safe speed checks',
                'PLC Integration: triggers warning strobes, sirens, or automated line stoppages',
              ],
            },
            {
              title: 'Perimeter & Asset Integrity',
              items: [
                'Restricted Zone Monitoring with configurable time and headcount thresholds',
                'Trespassing & Wrong-Direction Perimeter Crossing across boundary fences',
                'Camera Sabotage / Tamper Detection, LPR gate logs & Object Counting for inventory',
              ],
            },
          ],
        },
      ],
    },
    comparisonTable: {
      eyebrow: 'Operational Benchmark',
      heading: 'Manual Safety Audits vs. Carrot Vision 24/7 AI QHSE',
      columns: ['Operational Dimension', 'Manual Safety Patrols', 'Carrot Vision AI (On-Premise)'],
      rows: [
        {metric: 'Shift Coverage', legacy: 'Periodic spot-checks; night & weekend gaps', modern: '24/7 simultaneous monitoring across all cameras'},
        {metric: 'Alert Latency', legacy: 'Post-incident review hours or days later', modern: '<5 seconds via Control Room, WhatsApp, Email & PLC'},
        {metric: 'Compliance Trajectory', legacy: '~45% stagnant manual audit baseline', modern: '98% sustained compliance by Month 6 (96% fewer violations)'},
        {metric: 'Hardware & Privacy', legacy: 'High labor overhead & subjective reporting', modern: 'Zero camera replacement · 100% on-site private servers'},
      ],
    },
    rolloutSection: {
      eyebrow: '4-Step Zero-Replacement Deployment',
      heading: 'From existing plant CCTV to live QHSE automation',
      steps: [
        {step: '01', title: 'Connect Existing CCTV', detail: 'Link current IP/ONVIF and thermal plant cameras directly with zero hardware replacement.'},
        {step: '02', title: 'Real-Time AI Analysis', detail: 'Activate selected safety modules and calibrate site-specific thresholds for dust and lighting.'},
        {step: '03', title: 'Instant Multi-Channel Alerts', detail: 'Route <5s alerts to safety officers via Control Room, Email, WhatsApp, Telegram, or PLC.'},
        {step: '04', title: 'Unified Dashboard & CAPA', detail: 'Review verified events, Face ID attributions, and compliance KPIs in one executive hub.'},
      ],
    },
    referencesStrip: {
      eyebrow: 'Regional Production Deployments',
      heading: 'Trusted across Egypt’s most demanding industrial facilities',
      items: [
        {name: 'Heidelberg Materials (3 Plants)', detail: 'Kattameya, Suez & Helwan cement plants — PPE on dusty packing lines & 153.8°C thermal RDF guard'},
        {name: 'Orascom CPD', detail: 'Concrete Products Division — heavy lifting, overhead crane zones & site-wide PPE automation'},
        {name: 'Arabian Cement', detail: 'Industrial QHSE video analytics and restricted-zone safety compliance on existing CCTV'},
        {name: 'Powerhouse & Heavy Workshops', detail: 'Hot-work fire prevention, fall monitoring, and automated PPE compliance across fabrication bays'},
      ],
    },
    includeCarrotDashboard: true,
  },

  // =========================================================================
  // 02. EOCORTEX PLATFORM
  // =========================================================================
  {
    id: 'eco-eocortex',
    serviceId: 'eocortex',
    slug: '/ecosystem/eocortex',
    index: '02',
    eyebrow: 'GSD Technologies · Authorized Regional Partner · Open-Platform AI VMS',
    shortName: 'Eocortex Platform',
    category: 'Intelligent Video Analytics',
    h1: 'Eocortex Open-Platform AI VMS — Smarter Spaces, Safer Operations Across 7 Sectors',
    subtitle: 'Hardware-agnostic Video Management Software with 25+ native AI analytics modules, 1-time camera licensing, and free upgrades.',
    lead: 'Running across ~1 million cameras in 85+ countries and 15,000+ active projects, Eocortex unifies security, safety, traffic, and business intelligence on a single open VMS supporting 100+ camera brands and nearly 8,000 IP camera models.',
    heroImage: {
      src: '/src/assets/images/solutions_smart_facility_1794852240500.jpg',
      alt: 'Modern smart facility and enterprise corridor monitored by ceiling-mounted AI security cameras',
    },
    vendorLogos: [{src: '/assets/partners/eocortex.png', alt: 'Eocortex logo'}],
    demoPreselect: 'Eocortex Platform — Intelligent Video Analytics',
    kpis: [
      {value: '25+ AI', label: 'Native Analytic Modules', context: 'Face ID, LPR, PPE, Fire/Smoke, Crowd & Heatmaps'},
      {value: '15,000+', label: 'Active Global Projects', context: 'Deployed across 85+ countries worldwide'},
      {value: '~1M', label: 'Connected Cameras', context: '100+ brands & <8,000 models (ONVIF & PSIA)'},
      {value: '1-Time', label: 'Per-Camera Licensing', context: 'Free version upgrades & free technical support'},
    ],
    challengesSection: {
      eyebrow: 'Why Enterprises Standardize on Eocortex',
      heading: 'Eliminating vendor lock-in, recurring VMS fees, and fragmented security tools',
      items: [
        {
          index: '01',
          challenge: 'Proprietary VMS lock-in forcing costly camera replacements',
          resolution: 'Hardware-agnostic integration with Axis, Bosch, Hikvision, Dahua, Hanwha, Avigilon, Cisco, Honeywell, Pelco, Sony, Uniview, Vivotek, ONVIF & PSIA.',
        },
        {
          index: '02',
          challenge: 'Unpredictable annual software maintenance and upgrade fees',
          resolution: 'Transparent 1-time purchase (1 License = 1 Camera) backed by free version upgrades and free technical support.',
        },
        {
          index: '03',
          challenge: 'Siloed software for video security, parking LPR, safety, and retail analytics',
          resolution: '25+ native AI modules operating inside one unified Windows/Linux client with iOS, Android, and Web remote viewing.',
        },
        {
          index: '04',
          challenge: 'Mission-critical sites unable to tolerate video server downtime',
          resolution: 'Built-in Failover Protection, H.264/H.265/MJPEG/MPEG-4 optimization, and free SDK & API tools for ERP/access integration.',
        },
      ],
    },
    architectureSection: {
      eyebrow: 'Platform Architecture & Commercial Advantages',
      heading: 'Built for multi-site scale, resilience, and open integration',
      items: [
        {
          index: '01',
          tag: 'Commercial Licensing',
          title: '1-Time Purchase & Free Upgrades',
          detail: 'Predictable CAPEX ownership without mandatory recurring annual license renewals.',
          bullets: [
            '1 License = 1 Camera across flexible edition tiers',
            'Free lifetime version upgrades & free technical support',
            'Add only the exact AI modules needed per individual camera',
          ],
        },
        {
          index: '02',
          tag: 'Open Hardware',
          title: '100+ Brands & <8,000 Camera Models',
          detail: 'Connect mixed legacy and modern IP camera estates effortlessly under one glass pane.',
          bullets: [
            'Native drivers plus full ONVIF & PSIA compatibility',
            'Supports MJPEG, MPEG-4, H.264 & H.265 streams',
            'Zero rip-and-replace across brownfield facilities',
          ],
        },
        {
          index: '03',
          tag: 'Enterprise Resilience',
          title: 'Windows & Linux + Automatic Failover',
          detail: 'Engineered for 24/7 command centers requiring high availability and flexible OS deployment.',
          bullets: [
            'Native server deployment on Windows and Linux',
            'Automatic Failover Protection preserving continuous recording',
            'Free SDK & REST APIs for access control, POS & BMS integration',
          ],
        },
        {
          index: '04',
          tag: 'Anywhere Command',
          title: 'Desktop, Web & Mobile Clients',
          detail: 'Instant live monitoring, multi-attribute archive search, and push alerts from any device.',
          bullets: [
            'Native iOS, Android, Web & multi-monitor Workstation clients',
            'Rapid suspect tracking & cross-camera appearance search',
            'Role-based multi-site permissions for security & operations',
          ],
        },
      ],
    },
    interactiveTabsSection: {
      eyebrow: '7 Complete Sector AI Solutions',
      heading: 'Tailored AI module bundles across seven commercial and institutional industries',
      subcopy: 'Select any sector below to view the operational challenges addressed, the 6 recommended Eocortex AI modules, and direct business outcomes.',
      tabs: [
        {
          id: 'restaurants',
          label: 'Restaurants & Cafés',
          badge: 'Sector 01',
          summary: 'Protect kitchen safety, enforce uniform/hygiene standards, shorten order queues, and monitor table-service speed automatically.',
          columns: [
            {
              title: '6 Recommended AI Modules',
              items: [
                'Queue Length & Waiting Time Monitoring',
                'Visitor Counting & Unique vs. Returning Profiling',
                'Fire & Smoke Detection for kitchen hoods & prep zones',
                'Uniform & Hygiene Compliance (hats, gloves, aprons)',
                'Employee Activity & Service Station Presence',
                'POS Event Overlay & Cash Register Fraud Prevention',
              ],
            },
            {
              title: 'Challenges Solved & Business Benefits',
              items: [
                'Eliminates peak-hour ordering bottlenecks and walk-aways',
                'Catches kitchen fire/smoke hazards seconds after ignition',
                'Protects cash register integrity with synced video receipts',
                'Improves table turnover and staff shift scheduling accuracy',
                'Standardizes hygiene compliance across franchise branches',
              ],
            },
          ],
        },
        {
          id: 'hospitals',
          label: 'Hospitals & Healthcare',
          badge: 'Sector 02',
          summary: 'Safeguard ICUs, pharmacies, patients, and medical staff with 24/7 fall detection, sterile-zone access control, and rapid search.',
          columns: [
            {
              title: '6 Recommended AI Modules',
              items: [
                'Face Recognition for ICU, pharmacy & records access',
                'Fall / Man-Down Detection for patient & staff emergencies',
                'Mask & Sterile PPE Compliance Monitoring',
                'Restricted Zone & Perimeter Intrusion Detection',
                'Crowd & Emergency Waiting-Room Density Control',
                'Cross-Camera Person Search & Tracking',
              ],
            },
            {
              title: 'Challenges Solved & Business Benefits',
              items: [
                'Prevents unauthorized entry into narcotics & sterile areas',
                'Accelerates clinical response to unattended patient falls',
                'Reduces waiting-room congestion in ER and outpatient clinics',
                'Locates wandering patients or visitors across floors in seconds',
                'Maintains auditable safety compliance without extra guards',
              ],
            },
          ],
        },
        {
          id: 'malls',
          label: 'Malls & Shopping Centers',
          badge: 'Sector 03',
          summary: 'Unify crowd safety, organized retail crime prevention, automated parking LPR, and leasing heatmaps across every concourse.',
          columns: [
            {
              title: '6 Recommended AI Modules',
              items: [
                'People Counting & Multi-Entrance Footfall Aggregation',
                'Crowd Monitoring & Overcrowding Safety Alerts',
                'License Plate Recognition (LPR) & Automated Parking',
                'Face Recognition VIP & Repeat-Offender Watchlists',
                'Heat Mapping & Concourse Dwell-Time Analytics',
                'Abandoned Object, Loud Sound & Cross-Camera Tracking',
              ],
            },
            {
              title: 'Challenges Solved & Business Benefits',
              items: [
                'Eliminates parking gate queues and vehicle access disputes',
                'Provides verified zone traffic data to optimize tenant leases',
                'Locates lost children or shoplifting suspects rapidly',
                'Prevents unsafe crowding during sales and public events',
                'Reduces security staffing costs via automated alert triage',
              ],
            },
          ],
        },
        {
          id: 'compounds',
          label: 'Compounds & Residential',
          badge: 'Sector 04',
          summary: 'Automate resident and guest gate access, guard long perimeter fences, and protect community facilities around the clock.',
          columns: [
            {
              title: '6 Recommended AI Modules',
              items: [
                'Automated LPR Barrier Control for residents & visitors',
                'Perimeter Intrusion & Fence-Line Crossing Detection',
                'Face Recognition for clubhouse, lobby & staff gates',
                'Fire & Smoke Detection across basements & landscaped yards',
                'Sabotage & Camera Obstruction Alarms',
                'Abandoned Object & Suspicious Loitering Detection',
              ],
            },
            {
              title: 'Challenges Solved & Business Benefits',
              items: [
                'Hands-free barrier opening removes resident gate congestion',
                'Detects perimeter trespassing before intruders reach villas',
                'Cuts manual guard post overhead while boosting coverage',
                'Provides searchable vehicle & visitor logs for community security',
                'Protects camera uptime with instant tamper notifications',
              ],
            },
          ],
        },
        {
          id: 'corporate',
          label: 'Corporate Buildings',
          badge: 'Sector 05',
          summary: 'Modernize headquarters security, lobby access, executive parking, and time-attendance oversight across multi-floor campuses.',
          columns: [
            {
              title: '6 Recommended AI Modules',
              items: [
                'Face Recognition Access Control & Time Tracking',
                'LPR Executive & Visitor Garage Automation',
                'Restricted Server-Room & Floor Tailgating Alerts',
                'Personnel Activity & Reception Desk Monitoring',
                'Fire, Smoke & Emergency Evacuation Headcounts',
                'Interactive Site Maps & Multi-Site Central Monitoring',
              ],
            },
            {
              title: 'Challenges Solved & Business Benefits',
              items: [
                'Eliminates badge sharing and tailgating into sensitive floors',
                'Automates contractor and VIP visitor arrival alerts',
                'Centralizes security across regional headquarters & branches',
                'Accelerates post-incident investigation with smart archive filters',
                'Integrates natively with HR, access panels & building systems',
              ],
            },
          ],
        },
        {
          id: 'hotels',
          label: 'Hotels & Hospitality',
          badge: 'Sector 06',
          summary: 'Elevate VIP guest recognition while discreetly protecting pools, corridors, parking, and back-of-house operations.',
          columns: [
            {
              title: '6 Recommended AI Modules',
              items: [
                'VIP & Blacklist Face Recognition at lobby & concierge',
                'LPR Valet & Guest Parking Recognition',
                'Perimeter, Poolside & Back-of-House Restricted Zones',
                'Abandoned Luggage & Corridor Safety Monitoring',
                'Queue & Check-In Desk Wait-Time Analytics',
                'Fire & Smoke Early Detection in kitchens & utility rooms',
              ],
            },
            {
              title: 'Challenges Solved & Business Benefits',
              items: [
                'Enables personalized VIP welcomes the moment guests arrive',
                'Protects guest safety across expansive resort footprints',
                'Reduces lobby check-in queues during peak group arrivals',
                'Secures staff-only storage, kitchens, and cash offices',
                'Delivers rapid evidence retrieval for guest claims & audits',
              ],
            },
          ],
        },
        {
          id: 'retail',
          label: 'Retail Shops',
          badge: 'Sector 07',
          summary: 'Turn store CCTV into a revenue and loss-prevention engine tracking shoppers, shelf gaps, checkout queues, and staff coverage.',
          columns: [
            {
              title: '6 Recommended AI Modules',
              items: [
                'Accurate People Counting & Conversion Analytics',
                'Zone Heat Mapping & Merchandising Dwell-Time',
                'Shelf Fullness & Out-of-Stock Detection',
                'Checkout Queue Length Alerts for dynamic staffing',
                'Gender, Age & Returning Visitor Demographics',
                'Face Recognition Shoplifter Watchlists & POS Sync',
              ],
            },
            {
              title: 'Challenges Solved & Business Benefits',
              items: [
                'Prevents lost sales from empty shelves and long checkout lines',
                'Measures real campaign uplift and window-display pull',
                'Curbs shrinkage and organized retail theft proactively',
                'Benchmarks store-by-store performance across chains',
                'Runs on existing store IP cameras with zero monthly fees',
              ],
            },
          ],
        },
      ],
    },
    comparisonTable: {
      eyebrow: 'Total Cost of Ownership',
      heading: 'Proprietary Legacy VMS vs. Eocortex Open-Platform AI VMS',
      columns: ['Evaluation Criteria', 'Proprietary Legacy VMS', 'Eocortex Open-Platform AI VMS'],
      rows: [
        {metric: 'Camera Compatibility', legacy: 'Locked to single hardware vendor', modern: '100+ brands & <8,000 models (ONVIF / PSIA)'},
        {metric: 'Software Licensing', legacy: 'Recurring annual renewal & upgrade fees', modern: '1-Time Purchase (1 License = 1 Camera) + Free Upgrades'},
        {metric: 'AI Analytics Suite', legacy: 'Expensive 3rd-party plugins & separate servers', modern: '25+ native AI modules built directly into VMS'},
        {metric: 'Technical Support & API', legacy: 'Paid support tiers & closed integration', modern: 'Free technical support + Free SDK & API tools'},
      ],
    },
    rolloutSection: {
      eyebrow: 'Implementation Blueprint',
      heading: 'Four steps from camera audit to multi-site AI operations',
      steps: [
        {step: '01', title: 'Camera & Network Audit', detail: 'Verify existing IP camera feeds, resolution, and server sizing across your facilities.'},
        {step: '02', title: 'VMS & Module Selection', detail: 'Assign exact AI licenses only to the specific cameras that need each analytic.'},
        {step: '03', title: 'Integration & Calibration', detail: 'Connect LPR barriers, access panels, POS systems, and alert workflows via SDK/API.'},
        {step: '04', title: 'Command Center Handover', detail: 'Train security and operations teams on desktop, web, and mobile clients with ongoing local support.'},
      ],
    },
    referencesStrip: {
      eyebrow: 'Global Enterprise References',
      heading: 'Proven at scale with world-leading brands across every sector',
      items: [
        {name: 'Mercedes-Benz & Hulamin', detail: 'Industrial & automotive deployments up to 1,000+ cameras running unified AI VMS'},
        {name: 'IKEA, Hugo Boss & MediaMarkt', detail: 'Global retail chains running people counting, loss prevention & 200+ camera estates'},
        {name: 'Hilton, Mövenpick & Wish More', detail: 'Hospitality leaders deploying VIP recognition, LPR & 150-camera resort security'},
        {name: 'Unipharma, Termo Teknik & Worldmark', detail: 'Healthcare, manufacturing & commercial hubs (128–256 cameras) with 24/7 failover'},
      ],
    },
  },

  // =========================================================================
  // 03. MAKKOOK DIOS
  // =========================================================================
  {
    id: 'eco-makkook-dios',
    serviceId: 'makkook-dios',
    slug: '/ecosystem/makkook-dios',
    index: '03',
    eyebrow: 'GSD Technologies · AI Enterprise Solutions Provider · Decision Intelligence OS',
    shortName: 'Makkook DIOS',
    category: 'Decision Intelligence OS',
    h1: 'Makkook DIOS — Optimization-Native Decision Intelligence Operating System',
    subtitle: 'Self-driving mathematical optimization across Production, Supply Chain, Logistics, and Retail—delivering 300%+ Year-1 ROI.',
    lead: 'Fortune Global 500 firms lose $1.4T/year to downtime and suboptimal operational decisions ($3M–$12M/year for a mid-size plant). Makkook DIOS composes 60+ mathematical optimization engines into one unified solver—with zero LLM in the solver core, ensuring 100% provable feasibility and full data sovereignty.',
    heroImage: {
      src: '/src/assets/images/solution_makkook_dios_1794865969666.jpg',
      alt: 'Makkook DIOS optimization across logistics truck bays, warehouse inventory, and automated production conveyors',
    },
    vendorLogos: [{src: '/assets/partners/makkook.png', alt: 'Makkook logo'}],
    demoPreselect: 'Makkook DIOS — Decision Intelligence OS',
    kpis: [
      {value: '300%+', label: 'Proven Year-1 ROI', context: '340% Mfg · 280% Logistics · 310% Retail'},
      {value: '60+', label: 'Optimization Engines', context: 'Auto-composed across 35+ industry verticals'},
      {value: '2–3 Mo.', label: 'Rapid Deployment', context: 'Modular SaaS/On-Prem vs multi-year consulting'},
      {value: 'Zero LLM', label: 'In the Solver Core', context: '100% deterministic, provably feasible & auditable'},
    ],
    formulaBanner: {
      eyebrow: 'Why Spreadsheets, ERP, BI & GenAI Cannot Solve Industrial Complexity',
      title: '5 local optima ≠ 1 global optimum — real plants face >10¹⁰⁰⁰ feasible plans',
      formula: '6.5M Production-Slot Decisions  ×  500,000+ Hard Constraints  ×  9 Competing Objectives',
      note: 'ERP records transactions, BI reports the past, and LLMs hallucinate constraints. Makkook DIOS uses solver-grade mathematical optimization with On-Demand Strategy Switching (Speed vs. Margin vs. Cash Flow).',
    },
    challengesSection: {
      eyebrow: 'The Enterprise Decision Bottleneck',
      heading: 'Closing the gap between static ERP records and real-time optimal execution',
      items: [
        {
          index: '01',
          challenge: 'Siloed departmental planning creating conflicting local optima',
          resolution: 'Compose engine auto-assembles 60+ engines across production, sourcing, inventory, and fleet into a single unified mathematical model.',
        },
        {
          index: '02',
          challenge: '8-hour manual spreadsheet schedules breaking the moment a machine trips',
          resolution: 'Compute & Adapt layers re-optimize full plant or fleet schedules in minutes (e.g., 8 hrs → 3 min) when disruptions occur.',
        },
        {
          index: '03',
          challenge: 'Non-deterministic GenAI / LLM tools unable to guarantee hard operational constraints',
          resolution: 'Zero LLM inside the solver core—every generated plan is mathematically provably feasible, auditable, and sovereign.',
        },
        {
          index: '04',
          challenge: 'Multi-year custom OR consulting engagements that fail to scale',
          resolution: 'Pre-validated industry engines on a shared entity model—deployed in 2–3 months starting from $60K, backed by 60+ scientific papers.',
        },
      ],
    },
    architectureSection: {
      eyebrow: '4 Decision Intelligence Suites · Compose · Compute · Adapt',
      heading: 'Four integrated optimization suites spanning 35+ industries',
      items: [
        {
          index: '01',
          tag: 'Suite 01 · Manufacturing',
          title: 'Production Intelligence Suite',
          detail: 'Synchronizes lines, furnaces, mills, shifts, and maintenance windows to maximize throughput and slash energy waste.',
          bullets: [
            'Optimal scheduling, sequencing & line assignment',
            'Changeover bottleneck & raw-material waste minimization',
            'Energy-per-ton & overtime reduction across continuous plants',
          ],
        },
        {
          index: '02',
          tag: 'Suite 02 · Sourcing & Inventory',
          title: 'Supply Chain Intelligence Suite',
          detail: 'Balances multi-echelon demand, supplier lead times, and working capital across regional networks.',
          bullets: [
            'Multi-echelon demand forecasting & dynamic alignment',
            'Optimal sourcing strategies & safety-stock positioning',
            'Working-capital & cash-conversion cycle compression',
          ],
        },
        {
          index: '03',
          tag: 'Suite 03 · Distribution',
          title: 'Logistics Intelligence Suite',
          detail: 'Automates multi-drop vehicle dispatch, load building, and dynamic re-routing for 98%+ on-time delivery.',
          bullets: [
            'Real-time vehicle dispatch & multi-drop route sequencing',
            'Fleet utilization maximization & fuel/transit cost reduction',
            'Instant re-optimization for traffic or order disruptions',
          ],
        },
        {
          index: '04',
          tag: 'Suite 04 · Omnichannel & Hypermarkets',
          title: 'Retail Intelligence Suite',
          detail: 'Protects shelf availability, eliminates shrink/waste, and expands gross margin across thousands of SKUs.',
          bullets: [
            'Automated replenishment triggers & optimal shelf allocation',
            'Markdown, freshness & shrink/waste minimization',
            'On-demand strategy switch: Speed vs. Margin vs. Cash Flow',
          ],
        },
      ],
    },
    interactiveTabsSection: {
      eyebrow: '3 Verified 4-Month Case Studies',
      heading: 'Audited financial and operational impact delivered within four months',
      subcopy: 'Switch between verified industrial and retail deployments to inspect exact financial returns and before-vs-after KPIs.',
      tabs: [
        {
          id: 'cement',
          label: 'Cement Manufacturing (+27.1M EGP)',
          badge: '4-Month Verified Impact',
          summary: 'Unified mill scheduling, energy-tariff optimization, and dispatch planning delivered +27.1M EGP verified impact in just 4 months.',
          metrics: [
            {value: '+27.1M EGP', label: 'Verified 4-Mo. Impact'},
            {value: '-8.8%', label: 'Energy per Ton'},
            {value: '+11.2 pts', label: 'Mill Utilization'},
            {value: '-32%', label: 'Plant Overtime'},
          ],
          columns: [
            {
              title: 'Production & Energy Gains',
              items: [
                '-8.8% reduction in energy consumption per ton produced',
                '+11.2 percentage-point increase in cement mill utilization',
                '-32% drop in unplanned shift overtime across grinding lines',
              ],
            },
            {
              title: 'Service & Quality Outcomes',
              items: [
                '+4.5 percentage-point improvement in On-Time In-Full (OTIF)',
                '-3.8 percentage-point reduction in quality holds and rework',
                'Seamless integration atop existing plant ERP & MES data',
              ],
            },
          ],
        },
        {
          id: 'glass',
          label: 'Glass Manufacturing ($620K)',
          badge: '4-Month Verified Impact',
          summary: 'Continuous furnace optimization and automated changeover sequencing compressed planning from 8 hours to 3 minutes (~99% faster).',
          metrics: [
            {value: '$620K', label: 'Verified 4-Mo. Impact'},
            {value: '8h → 3m', label: 'Planning Cycle (-99%)'},
            {value: '92%', label: 'Furnace Utilization'},
            {value: '-37%', label: 'Changeover Hours'},
          ],
          columns: [
            {
              title: 'Throughput & Planning Velocity',
              items: [
                'Planning cycle compressed from 8 hours to 3 minutes (~99% faster)',
                '+6% to +10% increase in daily salable glass output',
                '92% sustained continuous furnace utilization',
              ],
            },
            {
              title: 'Changeover & Delivery Discipline',
              items: [
                '-37% reduction in costly mold & color changeover hours',
                '+9.0 percentage-point gain in On-Time In-Full (OTIF)',
                'Instant what-if scenario simulation for urgent customer orders',
              ],
            },
          ],
        },
        {
          id: 'hypermarket',
          label: 'Hypermarket Retail (385M EGP)',
          badge: '4-Month Verified Impact',
          summary: 'Multi-branch replenishment, fresh-category allocation, and inventory-cycle optimization unlocked 385M EGP in impact and +45% net cash flow.',
          metrics: [
            {value: '385M EGP', label: 'Verified 4-Mo. Impact'},
            {value: '97.8%', label: 'Stock Availability'},
            {value: '-70%', label: 'Waste & Shrink'},
            {value: '+45%', label: 'Net Cash Flow'},
          ],
          columns: [
            {
              title: 'Inventory & Turnover Transformation',
              items: [
                '97.8% sustained on-shelf stock availability across SKUs',
                '-39% shorter inventory cycle (compressed from 36 days to 22 days)',
                '+70% faster inventory turnover (climbing from 10× to 17×)',
              ],
            },
            {
              title: 'Margin & Cash Flow Expansion',
              items: [
                '+5.3 percentage-point increase in net gross margin',
                '-70% reduction in perishable waste and store shrinkage',
                '+45% surge in net free operating cash flow',
              ],
            },
          ],
        },
      ],
    },
    comparisonTable: {
      eyebrow: 'Architectural Comparison',
      heading: 'Traditional OR Consulting vs. Makkook DIOS Scalable Software',
      columns: ['Dimension', 'Traditional Custom Consulting', 'Makkook DIOS Platform'],
      rows: [
        {metric: 'Time to Value', legacy: '12–24+ months custom code build', modern: '2–3 months deployment with pre-validated engines'},
        {metric: 'Model Architecture', legacy: 'Single-use siloed scripts', modern: '60+ engines auto-composed on a shared entity model'},
        {metric: 'Solver Reliability', legacy: 'Brittle heuristics or non-deterministic AI', modern: 'Zero LLM in core · Provably feasible mathematical solvers'},
        {metric: 'Investment & Proven ROI', legacy: 'Multi-million custom engagement fees', modern: 'Starting from $60K · 300%+ Year-1 ROI (60+ papers)'},
      ],
    },
    rolloutSection: {
      eyebrow: '6-Step Closed-Loop Execution · Deployed in 2–3 Months',
      heading: 'How Makkook DIOS connects, optimizes, and adapts continuously',
      steps: [
        {step: '01', title: 'Connect & Model', detail: 'Ingest live feeds from ERP, MES, WMS, TMS, POS & IoT into Makkook’s shared entity model.'},
        {step: '02', title: 'Optimize Globally', detail: 'Compose relevant mathematical engines to compute provably feasible global optima.'},
        {step: '03', title: 'Simulate Scenarios', detail: 'Stress-test trade-offs and toggle strategies between Speed, Margin, and Cash Flow.'},
        {step: '04', title: 'Execute & Learn', detail: 'Push schedules back to shop-floor/ERP systems and re-optimize automatically on disruption.'},
      ],
    },
  },

  // =========================================================================
  // 04. AIPIX SUITE — GSD AI VIDEO ANALYTICS SUITE (COMMERCIAL BUSINESS)
  // =========================================================================
  {
    id: 'eco-aipix',
    serviceId: 'aipix',
    slug: '/ecosystem/aipix-suite',
    index: '04',
    eyebrow: 'GSD Technologies · AI Enterprise Solutions Provider · Commercial Cloud VSaaS',
    shortName: 'Aipix Suite',
    category: 'VAAS / VSaaS & AI Security',
    h1: 'Aipix & GSD AI Video Analytics Suite — 8 Commercial Intelligence Modules in the Cloud',
    subtitle: 'Cloud VSaaS and privacy-first AI video analytics unifying customer intelligence, parking, safety, attendance, and multi-branch command.',
    lead: 'Eliminate bulky on-premise DVR/NVR infrastructure and turn existing commercial cameras into an 8-module cloud intelligence platform—combining 4 Core Commercial Modules (People Counting, Demographics, Parking, Visitor Emotions) with 4 Optional Enterprise Modules across every branch.',
    heroImage: {
      src: '/src/assets/images/vertical_malls_shopping_1796421338847.jpg',
      alt: 'Multi-level modern shopping mall atrium with shoppers and overhead dome AI crowd counting and security cameras',
    },
    vendorLogos: [{src: '/assets/partners/aipix.png', alt: 'Aipix logo'}],
    demoPreselect: 'Aipix Suite — VAAS / VSaaS & AI Security',
    kpis: [
      {value: '8 Modules', label: '4 Core + 4 Optional AI', context: 'Commercial insights, safety & HR in one suite'},
      {value: '4.2s', label: 'Avg Fire/Smoke Alert', context: 'Instant visual flame & smoke snapshot escalation'},
      {value: '99.6%', label: 'Multi-Site Uptime', context: 'Centralized cloud monitoring across Egypt & KSA'},
      {value: '100%', label: 'Privacy-First AI', context: 'On-the-fly demographics with zero stored faces'},
    ],
    challengesSection: {
      eyebrow: 'Commercial Operations Transformed',
      heading: 'Turning passive multi-branch CCTV into live commercial and security intelligence',
      items: [
        {
          index: '01',
          challenge: 'Multi-camera entrances double-counting shoppers and distorting occupancy',
          resolution: 'Deduplicated multi-camera People Counting aggregates bi-directional entries/exits and compares gate traffic accurately.',
        },
        {
          index: '02',
          challenge: 'No real-time insight into shopper demographics or in-store customer satisfaction',
          resolution: 'Privacy-first Visitor Demographics (gender & age bands) paired with live Visitor Emotions scoring across store zones.',
        },
        {
          index: '03',
          challenge: 'Parking bottlenecks and unmonitored restricted rooms or fire hazards',
          resolution: 'Automated Car Counting & live Parking Occupancy Map alongside 18s Restricted Zone breach and 4.2s Fire/Smoke alerts.',
        },
        {
          index: '04',
          challenge: 'Fragmented DVRs across Cairo, Alexandria, Jeddah & Riyadh branches',
          resolution: 'Unified Cloud VSaaS dashboard (99% ONVIF support) with WebRTC low-latency feeds, smart intercom & cross-branch uptime health.',
        },
      ],
    },
    architectureSection: {
      eyebrow: '4 Core Commercial Modules Included',
      heading: 'Built-in visitor, demographic, parking, and sentiment intelligence',
      items: [
        {
          index: '01',
          tag: 'Core Module 01',
          title: 'People Counting & Occupancy',
          detail: 'Multi-camera deduplicated aggregation measuring exact visitor inflows, outflows, and live venue capacity.',
          bullets: [
            'Bi-directional entry/exit tracking across multiple doors',
            'Real-time occupancy thresholds & hourly peak curves',
            'Side-by-side gate traffic & branch comparison',
          ],
        },
        {
          index: '02',
          tag: 'Core Module 02',
          title: 'Privacy-First Visitor Demographics',
          detail: 'Real-time gender classification and age-band segmentation computed on the fly without storing biometric photos.',
          bullets: [
            'Age brackets: <18, 18–30, 30–45, and 45+',
            'Gender split analytics for targeted merchandising & media',
            '100% privacy-compliant on-the-fly inference (zero stored facial images)',
          ],
        },
        {
          index: '03',
          tag: 'Core Module 03',
          title: 'Car Counting & Smart Parking',
          detail: 'Automated vehicle classification and live lot capacity visualization for malls, plazas, and commercial compounds.',
          bullets: [
            'Bi-directional counting by type: car, truck, bus & motorcycle',
            'Live parking occupancy map & barrier/gate status',
            'Peak arrival/departure forecasting for valet & traffic flow',
          ],
        },
        {
          index: '04',
          tag: 'Core Module 04',
          title: 'Visitor Emotions & Sentiment',
          detail: 'Real-time facial sentiment analysis quantifying customer experience across every touchpoint in your venue.',
          bullets: [
            'Detects happy, neutral & sad expressions with satisfaction score (e.g. 8.1/10)',
            'Zone-level comparison: Entrance, Checkout, Food Court, Customer Service & Parking',
            'Spots service friction immediately so supervisors can intervene',
          ],
        },
      ],
    },
    interactiveTabsSection: {
      eyebrow: 'Optional Enterprise Modules & Cloud VSaaS Platform',
      heading: 'Expand seamlessly into safety, touchless HR, and regional cloud command',
      tabs: [
        {
          id: 'safety-security',
          label: 'Restricted Zones & Fire AI',
          badge: 'Optional Modules 05–06',
          summary: 'Protect high-value rooms, electrical panels, loading docks, and outdoor yards with automated perimeter and flame/smoke AI.',
          metrics: [
            {value: '18s', label: 'Avg Breach Response'},
            {value: '4.2s', label: 'Avg Fire/Smoke Alert'},
          ],
          columns: [
            {
              title: 'Restricted Zones (Module 05)',
              items: [
                'Unlimited virtual perimeters for Server Rooms, High Voltage & Loading Docks',
                'Shift-based active schedules (e.g., armed after closing hours)',
                'Instant breach escalation with 18-second average response workflow',
              ],
            },
            {
              title: 'Fire & Smoke Detection (Module 06)',
              items: [
                'Visual flame & smoke AI inside warehouses and outdoor commercial yards',
                '4.2-second average detection speed before smoke reaches ceiling sensors',
                'Automatic camera snapshot attachment for instant security verification',
              ],
            },
          ],
        },
        {
          id: 'hr-cloud',
          label: 'Attendance & Multi-Branch Cloud',
          badge: 'Optional Modules 07–08',
          summary: 'Unify touchless employee sign-in/out with a single regional cloud command console across Egypt and Saudi Arabia.',
          metrics: [
            {value: '99.6%', label: 'Multi-Site Uptime'},
            {value: '99%', label: 'ONVIF Cam Support'},
          ],
          columns: [
            {
              title: 'Touchless Employee Sign-In / Sign-Out (Module 07)',
              items: [
                'Facial recognition check-in/out without badges, cards, or kiosks',
                'Automated shift duration, early-leave, and lateness reporting',
                'Eliminates buddy punching across retail & commercial offices',
              ],
            },
            {
              title: 'Unified Cloud Monitoring (Module 08)',
              items: [
                'Centralized dashboard across branches (Cairo Maadi, Nasr City, Alexandria, Giza, Jeddah, Riyadh)',
                'WebRTC zero-latency remote viewing & 100% white-label mobile app option',
                'Automated camera health alerts, smart intercom QR guest access & native billing',
              ],
            },
          ],
        },
      ],
    },
    rolloutSection: {
      eyebrow: 'Fast Cloud Onboarding',
      heading: 'Go live across all branches without replacing cameras',
      steps: [
        {step: '01', title: 'Connect ONVIF Cameras', detail: 'Onboard existing IP cameras (99% ONVIF compatible) directly to encrypted cloud hubs.'},
        {step: '02', title: 'Activate Core Modules', detail: 'Enable People Counting, Demographics, Parking & Visitor Emotions per camera zone.'},
        {step: '03', title: 'Configure Safety & HR', detail: 'Draw virtual restricted perimeters, enable Fire/Smoke AI & sync staff rosters.'},
        {step: '04', title: 'Unified Regional Command', detail: 'Monitor every Cairo, Alexandria, Jeddah & Riyadh site from one web and mobile portal.'},
      ],
    },
  },

  // =========================================================================
  // 05. VEHICLE AI MONITORING — DMS & ADAS
  // =========================================================================
  {
    id: 'eco-vehicle-ai',
    serviceId: 'vehicle-ai',
    slug: '/ecosystem/dms-adas',
    index: '05',
    eyebrow: 'GSD Technologies · AI Enterprise Solutions Provider · Fleet Safety AI',
    shortName: 'DMS & ADAS Fleet AI',
    category: 'Vehicle AI Monitoring',
    h1: 'Vehicle AI Monitoring — In-Cabin DMS & Forward ADAS Co-Pilot for Commercial Fleets',
    subtitle: 'Prevent high-risk highway incidents before they happen with real-time driver fatigue, phone distraction, and collision-avoidance AI.',
    lead: 'Designed for high-stakes oil & gas tankers, cement haulers, and commercial logistics fleets across Egypt and MEA. Dual-facing rugged MDVR AI cameras protect both inside the cabin (Driver Monitoring System) and the road ahead (Advanced Driver Assistance System) with instant corrective alerts and centralized fleet compliance analytics.',
    heroImage: {
      src: '/src/assets/images/case_gas_fleet_1796287618846.jpg',
      alt: 'Commercial heavy gas transport trucks protected by in-cabin DMS and forward ADAS AI cameras',
    },
    demoPreselect: 'DMS & ADAS AI Driver Camera — Vehicle AI Monitoring',
    kpis: [
      {value: 'DMS + ADAS', label: '360° Cab & Road AI', context: 'Simultaneous driver-facing & forward-road vision'},
      {value: 'Real-Time', label: 'In-Cab Audio Warnings', context: 'Immediate spoken & visual corrective intervention'},
      {value: 'Face ID', label: 'Biometric Driver Login', context: 'Verifies authorized certified driver at cabin entry'},
      {value: '24/7 IR', label: 'Night & Sun-Glare Ready', context: 'Infrared cabin vision works through sunglasses & darkness'},
    ],
    challengesSection: {
      eyebrow: 'Eliminating Human Error on Highway Corridors',
      heading: 'Why fleet safety directors pair in-cabin DMS with forward ADAS',
      items: [
        {
          index: '01',
          challenge: 'Driver microsleep and fatigue during long overnight desert haulage',
          resolution: 'In-cabin IR DMS tracks eye-closure duration, yawning, and head-nodding—firing instant audio/visual alerts before lane drift occurs.',
        },
        {
          index: '02',
          challenge: 'Mobile phone texting, calling, and eyes-off-road distraction',
          resolution: 'Real-time Distraction Detection identifies handheld phone use and prolonged gaze diversion, alerting the driver and logging video evidence.',
        },
        {
          index: '03',
          challenge: 'Tailgating, sudden braking, and pedestrian blind spots in heavy trucks',
          resolution: 'Forward ADAS computes live time-to-collision (FCW), safe following headway (HMW), pedestrian proximity, and lane departure (LDW).',
        },
        {
          index: '04',
          challenge: 'Unverified driver handovers and lack of objective coaching data',
          resolution: 'Biometric Driver ID authenticates who is behind the wheel and builds evidence-backed driver risk scorecards per route.',
        },
      ],
    },
    architectureSection: {
      eyebrow: 'Dual-Layer Fleet Protection Architecture',
      heading: 'Four integrated pillars securing drivers, cargo, and public roads',
      items: [
        {
          index: '01',
          tag: 'In-Cabin DMS',
          title: 'Distraction & Fatigue Detection',
          detail: 'Continuous neural vision inside the cab stops the leading causes of preventable commercial vehicle accidents.',
          bullets: [
            'Eyes-off-road & handheld mobile phone usage alerts',
            'Microsleep, prolonged eye-closure & fatigue detection',
            'Smoking, seat-belt & camera-obstruction monitoring',
          ],
        },
        {
          index: '02',
          tag: 'Driver Accountability',
          title: 'Biometric Driver ID & Cab Alerts',
          detail: 'Ensures only certified personnel operate hazardous or high-value vehicles while intervening instantly.',
          bullets: [
            'Automatic Face Recognition driver verification at cabin entry',
            'Real-time in-cab audio & visual corrective warnings',
            'Instant dispatch escalation for high-severity repeat events',
          ],
        },
        {
          index: '03',
          tag: 'Forward Road ADAS',
          title: 'Collision, Headway & Lane Co-Pilot',
          detail: 'Forward-facing computer vision watches traffic dynamics continuously across highways and industrial yards.',
          bullets: [
            'Forward Collision Warning (FCW) & Pedestrian Warning (PCW)',
            'Headway Monitoring Warning (HMW) enforcing safe following distance',
            'Lane Departure Warning (LDW) flagging unintended lane drift',
          ],
        },
        {
          index: '04',
          tag: 'Fleet Command Center',
          title: 'Evidence-Backed Policy Analytics',
          detail: 'Multi-channel MDVR clip uploads and executive scorecards turn raw video into measurable safety culture.',
          bullets: [
            'Synchronized multi-channel cab, road & cargo video clips',
            'Driver risk scorecards, route heatmaps & trend reports',
            'Oil & Gas HSE fleet compliance documentation ready for audits',
          ],
        },
      ],
    },
    interactiveTabsSection: {
      eyebrow: 'Technical Capabilities Breakdown',
      heading: 'Inspect every in-cabin, forward-road, and fleet-command capability',
      tabs: [
        {
          id: 'dms-cabin',
          label: 'In-Cabin Safety (DMS)',
          badge: 'Driver Protection',
          summary: 'Infrared-assisted driver monitoring operates reliably day and night, detecting fatigue and distraction milliseconds after onset.',
          columns: [
            {
              title: 'Real-Time Behavioral Detections',
              items: [
                'Distraction Detection: eyes-off-road gaze tracking & handheld phone usage',
                'Fatigue & Drowsiness: microsleep, eye-closure & yawning detection',
                'Safety Policy Checks: smoking in hazmat cabs & unfastened seat belts',
              ],
            },
            {
              title: 'Corrective Intervention & Identity',
              items: [
                'Immediate localized audio & visual alerts inside the cabin',
                'Biometric Driver ID verification matched against authorized fleet rosters',
                'Camera-covering / lens-blocking tamper alerts routed to dispatch',
              ],
            },
          ],
        },
        {
          id: 'adas-road',
          label: 'Forward Road AI (ADAS)',
          badge: 'Collision Avoidance',
          summary: 'Dedicated forward-facing road optics calculate relative speeds, lane markings, and vulnerable road users in real time.',
          columns: [
            {
              title: 'Active Collision Alerts',
              items: [
                'Forward Collision Warning (FCW) for rapidly closing vehicles ahead',
                'Pedestrian & Cyclist Collision Warning in urban and loading-yard zones',
                'Headway Monitoring enforcing minimum safe stopping distance for heavy trucks',
              ],
            },
            {
              title: 'Lane & Fleet Evidence',
              items: [
                'Lane Departure Warning (LDW) catching unintended drift at highway speed',
                'GPS speed, location & G-sensor telemetry stamped onto every event clip',
                'Automated evidence-backed coaching & fleet HSE compliance reporting',
              ],
            },
          ],
        },
      ],
    },
    rolloutSection: {
      eyebrow: 'Fleet Rollout Process',
      heading: 'From pilot trucks to full-fleet safety intelligence',
      steps: [
        {step: '01', title: 'Pilot Vehicle Installation', detail: 'Install rugged multi-channel MDVR, IR DMS cab lens & forward ADAS optics on trial trucks.'},
        {step: '02', title: 'Threshold & Roster Setup', detail: 'Enroll authorized driver Face IDs and tune alert speeds for highway vs. yard operations.'},
        {step: '03', title: 'Live Dispatch Telemetry', detail: 'Connect 4G/LTE fleet portal for instant event clips, GPS maps, and escalation rules.'},
        {step: '04', title: 'Fleet-Wide Coaching & Scale', detail: 'Use objective driver scorecards to reduce risky behaviors and roll out across the full fleet.'},
      ],
    },
    referencesStrip: {
      eyebrow: 'Proven in Egyptian Energy Logistics',
      heading: 'Field-validated on hazardous material & heavy commercial transport fleets',
      items: [
        {name: 'Master Gas Fleet Logistics', detail: 'In-cabin DMS fatigue/phone detection and forward ADAS deployed across energy & gas transport vehicles'},
        {name: 'Heavy Cement & Building Materials', detail: 'Multi-channel MDVR visibility across quarry-to-site heavy haulage corridors'},
        {name: 'Hazardous Cargo Compliance', detail: 'Biometric Driver ID verification and zero-smoking enforcement inside fuel and gas cabs'},
        {name: '24/7 Cairo Engineering Support', detail: 'Local calibration, rugged vehicle installation, and fleet HSE dashboard onboarding'},
      ],
    },
  },

  // =========================================================================
  // 06. GSD-DOCAI
  // =========================================================================
  {
    id: 'eco-gsd-docai',
    serviceId: 'gsd-docai',
    slug: '/ecosystem/gsd-docai',
    index: '06',
    eyebrow: 'GSD Technologies · AI Enterprise Solutions Provider · Enterprise IDP & DMS',
    shortName: 'GSD-DocAi',
    category: 'Intelligent Document Processing & DMS',
    h1: 'GSD-DocAi — Neural OCR Cognition & ISO 15489 Enterprise Document Governance',
    subtitle: 'Transform unstructured paper archives and scanned PDFs into structured, ERP-ready, audit-compliant enterprise records in 4 weeks.',
    lead: 'Built for finance, legal, procurement, and operations teams across Egypt and MEA. GSD-DocAi combines zero-client scanning, Arabic & English neural OCR cognition, real-time SLA approval workflows, and ironclad ISO 15489-1 & 21 CFR Part 11 governance.',
    heroImage: {
      src: '/src/assets/images/solution_gsd_docai_1794865969909.jpg',
      alt: 'GSD-DocAi high-speed document scanning, neural OCR indexing, and digital approval workflows in an enterprise office',
    },
    vendorLogos: [
      {src: '/assets/partners/claromentis.jpg', alt: 'Claromentis logo'},
      {src: '/assets/partners/augnito.png', alt: 'Augnito logo'},
      {src: '/assets/partners/tsplus.png', alt: 'TSPlus logo'},
    ],
    demoPreselect: 'GSD-DocAi & Workplace — Intelligent Document Processing & DMS',
    kpis: [
      {value: '85%', label: 'Faster Turnaround', context: 'Hours instead of 5–7 business days'},
      {value: '100%', label: 'Compliance Guarantee', context: 'ISO 15489-1 & 21 CFR Part 11 aligned'},
      {value: 'Zero', label: 'Lost Records', context: 'Statutory legal hold & immutable audit trails'},
      {value: '4 Weeks', label: 'Enterprise Cutover', context: 'Concept to full production rollout'},
    ],
    challengesSection: {
      eyebrow: 'Enterprise Document Challenges Solved',
      heading: 'Replacing manual keying, paper sprawl, and compliance exposure',
      items: [
        {
          index: '01',
          challenge: 'Unstructured paper & digital sprawl scattered across desks and folders',
          resolution: 'Universal Zero-Client Ingestion via eSCL AirScan/TWAIN scanners or mobile camera with live A4 alignment guides & B&W photocopy filters.',
        },
        {
          index: '02',
          challenge: 'High compliance & legal exposure tracking 5–25 year statutory retention manually',
          resolution: 'Automated ISO 15489 & ABAC governance with retention countdowns, statutory legal-hold locks (Sec 8.4), and granular role segregation.',
        },
        {
          index: '03',
          challenge: 'Slow manual data entry suffering 12–15% error rates and 5–7 day approval lags',
          resolution: 'High-precision Arabic & English Neural OCR Cognition extracting vendors, amounts, dates & line items with split-screen human verification.',
        },
        {
          index: '04',
          challenge: 'Lack of departmental access segregation and missed approval deadlines',
          resolution: 'Visual multi-stage workflow automation with 12h/24h/48h real-time SLA trackers, automatic escalations, and 7-dimensional privilege controls.',
        },
      ],
    },
    architectureSection: {
      eyebrow: '4-Tier Modular Enterprise Architecture',
      heading: 'End-to-end document lifecycle from capture to sealed audit certificate',
      items: [
        {
          index: 'Tier 01',
          tag: 'Capture Without Plugins',
          title: 'Universal Ingestion Layer',
          detail: 'Zero-client capture working seamlessly across HP, Canon, Brother, Epson scanners and smartphones.',
          bullets: [
            'eSCL AirScan & TWAIN scanner support with zero browser plugins',
            'Same-device mobile camera with A4 alignment guides & B&W photocopy filters',
            'High-speed batch PDF, TIFF & JPEG ingestion queues',
          ],
        },
        {
          index: 'Tier 02',
          tag: 'Neural Vision AI',
          title: 'Cognition & Extraction Engine',
          detail: 'Bilingual Arabic & English intelligent extraction converting complex invoices and contracts into structured JSON/ERP fields.',
          bullets: [
            'Google Gemini Neural Vision OCR with field-level confidence scoring',
            'Automated entity extraction (headers, tables, line items & stamps)',
            'Proactive PII heuristic detection & split-screen human verification UI',
          ],
        },
        {
          index: 'Tier 03',
          tag: 'Process Orchestration',
          title: 'Workflow Studio & Retention',
          detail: 'Eliminate approval bottlenecks with visual routing rules, live SLA clocks, and statutory lifecycle schedules.',
          bullets: [
            'Drag-and-drop Visual Workflow Studio with role-based approval stages',
            'Real-time 12h / 24h / 48h SLA countdown trackers & auto-escalations',
            'Automated ISO 15489 retention schedules (5–25 years) & renewal alerts',
          ],
        },
        {
          index: 'Tier 04',
          tag: 'Zero-Trust Compliance',
          title: 'Governance, ABAC & Audit Exports',
          detail: 'Bank-grade encryption, immutable logging, and instant multi-format audit packages for regulators.',
          bullets: [
            'ABAC matrix with 7 privilege dimensions (View/Upload/Edit/Approve/Download/Legal Hold/Delete)',
            'Statutory Legal Hold (Sec 8.4), TLS 1.3 in transit & AES-256 at rest',
            '4 Audit Exports: Sealed Printable PDF, Word (.doc), PNG Certificate & Dublin Core JSON',
          ],
        },
      ],
    },
    interactiveTabsSection: {
      eyebrow: 'Governance, UX & Financial ROI',
      heading: 'Explore security controls, user experience, and departmental impact',
      tabs: [
        {
          id: 'governance',
          label: 'Security & ABAC Governance',
          badge: 'ISO 15489 & 21 CFR Part 11',
          summary: 'Granular attribute-based access control and immutable tamper-evident audit logs deployed on-premise or in your private cloud.',
          columns: [
            {
              title: '7-Dimensional Privilege Matrix',
              items: [
                'Granular per-department & per-document controls: View, Upload, Edit, Approve, Download, Legal Hold, Delete',
                'Statutory Legal Hold (Sec 8.4) freezes disposition immediately during audits or litigation',
                'TLS 1.3 encryption in transit, AES-256 at rest & proactive PII redaction alerts',
              ],
            },
            {
              title: '4 Multi-Format Audit Exports',
              items: [
                'Printable PDF dossier stamped with verifiable digital seal',
                'Editable Microsoft Word (.doc) compliance report',
                'PNG Verification Certificate & standardized Dublin Core JSON metadata',
              ],
            },
          ],
        },
        {
          id: 'ux-hardware',
          label: 'Copilot UX & Hardware Portability',
          badge: 'Zero Lock-In',
          summary: 'Streamlined role-based interfaces paired with an integrated GSD-DocAi Copilot for instant semantic clause and record retrieval.',
          columns: [
            {
              title: 'Role-Specific Experience',
              items: [
                'Streamlined views tailored for Finance AP, Procurement, Legal & Executive Approvers',
                'Integrated GSD-DocAi Copilot Assistant for instant semantic search across archives',
                'Split-screen OCR verification highlights low-confidence fields for 1-click sign-off',
              ],
            },
            {
              title: 'Universal Hardware & ERP Sync',
              items: [
                'Works out of the box with HP, Canon, Brother, Epson & mobile devices (zero plugins)',
                'Direct auto-sync with existing ERP & CRM systems with duplicate-invoice flagging',
                'On-premise or private cloud deployment ensuring full enterprise data sovereignty',
              ],
            },
          ],
        },
        {
          id: 'dept-impact',
          label: 'Departmental ROI Impact',
          badge: 'Sub-6-Month Payback',
          summary: 'Deliver measurable financial savings from Month 1 without replacing your core ERP or financial software.',
          columns: [
            {
              title: 'Finance, AP & Procurement',
              items: [
                '65% reduction in document processing costs & 80% faster 3-way invoice matching',
                '98%+ bilingual Arabic & English extraction accuracy eliminates duplicate payments',
                'Automates purchase order validation & delivery-note reconciliation across warehouses',
              ],
            },
            {
              title: 'Legal, Compliance & Operations',
              items: [
                'Instant visibility over contract renewal dates, obligations & missing annexes',
                'Reclaims 30%+ of staff time previously lost to manual data entry & folder hunting',
                'Audit-ready record retrieval in seconds instead of days',
              ],
            },
          ],
        },
      ],
    },
    comparisonTable: {
      eyebrow: 'Financial ROI Comparison',
      heading: 'Legacy Manual Processing vs. GSD-DocAi Automated',
      columns: ['Operational Metric', 'Legacy Manual Processing', 'GSD-DocAi Automated'],
      rows: [
        {metric: 'Turnaround & Cost', legacy: '5–7 business days · High recurring labor overhead', modern: '85% faster turnaround · 65% lower processing cost'},
        {metric: 'Extraction Accuracy', legacy: '12–15% manual typo & misread error rate', modern: '98%+ Arabic & English neural OCR + split-screen QA'},
        {metric: 'Compliance & Retention', legacy: 'Manual 5–25 yr tracking · High audit exposure', modern: '100% ISO 15489 & 21 CFR Part 11 · Zero lost records'},
        {metric: 'ERP Integration & Payback', legacy: 'Manual re-keying · Sunk operational expense', modern: 'Direct ERP/CRM auto-sync · Sub-6-month ROI payback'},
      ],
    },
    rolloutSection: {
      eyebrow: '4-Week Enterprise Implementation Roadmap',
      heading: 'Structured four-week path from kickoff to full production cutover',
      steps: [
        {step: 'Week 01', title: 'Department Setup', detail: 'Define document taxonomy, statutory retention rules, and 7-dimensional ABAC role permissions.'},
        {step: 'Week 02', title: 'Hardware & OCR Integration', detail: 'Connect zero-client scanners (HP/Canon/Brother/Epson), mobile capture & bilingual OCR templates.'},
        {step: 'Week 03', title: 'Workflows & SLAs', detail: 'Configure multi-stage approval routes, 12h/24h/48h SLA clocks, and ERP/CRM sync bridges.'},
        {step: 'Week 04', title: 'Enterprise Cutover', detail: 'Complete UAT, train department leads on GSD-DocAi Copilot, and launch full live production.'},
      ],
    },
  },

  // =========================================================================
  // 07. GSD AI ATTENDANCE — SMART EMPLOYEE ATTENDANCE & HR INSIGHTS
  // =========================================================================
  {
    id: 'eco-gsd-ai-attendance',
    serviceId: 'gsd-ai-attendance',
    slug: '/ecosystem/gsd-ai-attendance',
    index: '07',
    eyebrow: 'GSD Technologies · AI Enterprise Solutions Provider · Smart Workplace HR',
    shortName: 'Smart AI Attendance',
    category: 'Smart Workplace & HR AI',
    h1: 'Smart Employee Attendance & HR Insights — 100% In-House on Existing Cameras',
    subtitle: 'Replace fingerprint punch machines with photo-verified attendance across every branch—zero monthly software fees, lifetime ownership.',
    lead: 'Eliminate buddy punching, end hours of manual payroll disputes, and monitor live branch staffing across every showroom or office on one screen. Runs 100% privately on your own company servers using existing security cameras with 60-second live auto-sync.',
    heroImage: {
      src: '/src/assets/images/about_cairo_engineering_1794852240968.jpg',
      alt: 'Smart employee attendance and multi-branch HR insights center running on existing security cameras',
    },
    demoPreselect: 'Smart Employee Attendance & HR Reporting — Smart Workplace & HR AI',
    kpis: [
      {value: '100%', label: 'Real Attendance Proof', context: 'Stops buddy punching & colleague sign-ins completely'},
      {value: '80%', label: 'Less Paperwork Time', context: 'Automatic daily work-hour totals & payroll sheets'},
      {value: '$0', label: 'Monthly Software Fees', context: 'One-time purchase · Lifetime unlimited branch use'},
      {value: '60s', label: 'Live Auto-Sync', context: 'All branches & camera health on one HR screen'},
    ],
    challengesSection: {
      eyebrow: 'Replacing Legacy Fingerprint Machines',
      heading: 'Solving the three daily attendance headaches hurting HR and payroll',
      items: [
        {
          index: '01',
          challenge: 'Colleague sign-ins (buddy punching) & biometric fingerprint failures',
          resolution: 'Automatic face-matched entry/exit logging backed by instant snapshot proof completely eliminates proxy punching.',
        },
        {
          index: '02',
          challenge: 'Hours wasted every month checking manual timesheets and split shifts',
          resolution: 'Visual Gantt timelines sum split shifts automatically (e.g., 20m + 30m = 50m) and handle late shifts past midnight (8:00 AM–2:00 AM).',
        },
        {
          index: '03',
          challenge: 'Zero real-time visibility into remote branches and rush-hour coverage',
          resolution: 'Single live HR command screen shows Dokki, Port Said, Mall of Arabia & all branches with active headcount vs. raw camera walk-bys.',
        },
        {
          index: '04',
          challenge: 'Escalating per-employee cloud fees and external storage of staff photos',
          resolution: '100% in-house deployment on private company servers—one-time purchase with $0 monthly fees and full labor-inspection compliance.',
        },
      ],
    },
    architectureSection: {
      eyebrow: 'Core Control Center Capabilities',
      heading: 'Built specifically for real multi-branch HR, payroll, and showroom operations',
      items: [
        {
          index: '01',
          tag: 'Unified Visibility',
          title: 'All Branches on One Screen',
          detail: 'Track attendance across every branch simultaneously with 60-second live refresh and proactive camera health alerts.',
          bullets: [
            'Live multi-branch view (e.g., Dokki, Port Said, Mall of Arabia)',
            'Instant offline or obstructed camera health alerts',
            'Branch-scoped permissions so managers see only their own teams',
          ],
        },
        {
          index: '02',
          tag: 'Smart Shift Math',
          title: 'Visual Daily Work Timeline (Gantt)',
          detail: 'Accurate net working-hour calculation even when staff step out briefly or work late retail hours.',
          bullets: [
            'Auto-sums split periods seamlessly (e.g., 20m + 30m = 50m)',
            'Native support for late showroom shifts past midnight (08:00 AM–02:00 AM)',
            'Filters out random door walk-by duplicates automatically',
          ],
        },
        {
          index: '03',
          tag: 'Coverage Intelligence',
          title: 'Busiest Store Hours & Rush Coverage',
          detail: 'Align shift rosters with true floor demand by separating raw foot traffic from active on-duty headcount.',
          bullets: [
            'Hourly busy-hour curves spotlighting peak surges (e.g., 3:00 PM rush)',
            'Separates passing walk-bys from actual active floor staffing',
            'Flags understaffed windows before service quality drops',
          ],
        },
        {
          index: '04',
          tag: 'Payroll & Audit Ready',
          title: 'Staff Profiles & 5 Payroll Formats',
          detail: 'Cut monthly payroll prep by 80% with one-click exports, individual history timelines, and visual photo verification.',
          bullets: [
            'Exact In/Out timestamps, auto shift completion & 1-click full history',
            '5 ready-to-use one-click payroll export formats',
            'Quick photo check & immutable protected records for labor inspections',
          ],
        },
      ],
    },
    interactiveTabsSection: {
      eyebrow: 'Inside the HR & Operations Experience',
      heading: 'How HR teams, branch managers, and IT leaders use the platform daily',
      tabs: [
        {
          id: 'hr-daily',
          label: 'Daily HR & Payroll Tools',
          badge: '80% Less Paperwork',
          summary: 'Automate every step from morning check-in verification to end-of-month payroll export with zero manual spreadsheet cleanup.',
          columns: [
            {
              title: 'Automated Shift & Export Engine',
              items: [
                '5 one-click payroll export formats ready for accounting & ERP import',
                'Late-shift past-midnight calculation tailored for retail, hospitality & clinics',
                'Individual Staff Profiles showing complete attendance history in one click',
              ],
            },
            {
              title: 'Dispute-Free Verification',
              items: [
                'Quick Photo Check lets HR confirm any punch entry visually in seconds',
                'Automatic split-shift summation prevents missing-punch payroll deductions',
                'Branch-scoped manager roles keep sensitive salary/HR views segregated',
              ],
            },
          ],
        },
        {
          id: 'privacy-infra',
          label: 'Privacy, Security & Infrastructure',
          badge: '100% In-House & Private',
          summary: 'Keep biometric employee records strictly inside your company firewall with zero external cloud upload or brand-locked hardware.',
          columns: [
            {
              title: 'Data Sovereignty & Compliance',
              items: [
                '100% company-owned data stored exclusively on your private servers',
                'Unchangeable, tamper-protected time records ready for labor inspections',
                'Granular role-based access controls across HR, auditors & branch supervisors',
              ],
            },
            {
              title: 'Zero Hardware Lock-In',
              items: [
                'Runs on existing standard security cameras and standard company PCs/servers',
                'Add new branches effortlessly without per-location monthly SaaS surcharges',
                'Eliminates costly fingerprint terminal maintenance and hygiene concerns',
              ],
            },
          ],
        },
      ],
    },
    comparisonTable: {
      eyebrow: 'Ownership & Privacy Comparison',
      heading: 'Our In-House System vs. Standard Cloud Subscriptions',
      columns: ['Comparison Point', 'Standard Cloud Subscriptions', 'GSD In-House AI Attendance'],
      rows: [
        {metric: 'Payment Model', legacy: 'Recurring monthly fee per employee', modern: 'One-time lifetime purchase ($0 monthly fees)'},
        {metric: 'Employee Photos & Data', legacy: 'Uploaded to external third-party cloud', modern: '100% private inside your own company servers'},
        {metric: 'Adding New Branches', legacy: 'Extra recurring fee per new location', modern: 'Included easily without per-branch license creep'},
        {metric: 'Equipment Needed', legacy: 'Expensive brand-locked biometric hardware', modern: 'Uses existing standard security cameras & PCs'},
      ],
    },
    rolloutSection: {
      eyebrow: '4-Step Zero-Disruption Rollout',
      heading: 'Live across your branches without interrupting daily operations',
      steps: [
        {step: '01', title: 'Camera Check', detail: 'Audit existing entrance and showroom camera angles with zero store downtime.'},
        {step: '02', title: 'Add Staff List', detail: 'Import employee names, branches, shift rules & reference photos onto your private server.'},
        {step: '03', title: 'Live Testing', detail: 'Verify face-match precision, split-shift summation, and 60-second multi-branch sync.'},
        {step: '04', title: 'Auto Reports', detail: 'Enable automated daily timelines and 5 one-click payroll export formats for HR.'},
      ],
    },
  },

  // =========================================================================
  // 08. RETAIL COMMAND & VIRTUAL MANAGER
  // =========================================================================
  {
    id: 'eco-retail-command',
    serviceId: 'retail-command',
    slug: '/ecosystem/retail-command',
    index: '08',
    eyebrow: 'GSD Technologies · AI Enterprise Solutions Provider · Multi-Branch Retail AI',
    shortName: 'Retail Command',
    category: 'Retail Video Analytics & Virtual Manager',
    h1: 'Retail Command & Virtual Manager — Real-Time Visibility, True Conversion & AI Oversight',
    subtitle: 'Computer vision meets live POS synchronization to purify shopper footfall and command 10 to 50+ retail branches in real time.',
    lead: 'Managing 10 to 50+ retail stores without purified footfall leaves leadership relying on distorted traffic counts and lagging sales reports. Deployed in production (including Malameh), Retail Command subtracts on-duty staff algorithmically and fuses clean shopper traffic directly with Point of Sale receipts.',
    heroImage: {
      src: '/src/assets/images/vertical_ai_retail_store_1796421340812.jpg',
      alt: 'Contemporary smart retail boutique interior with shoppers, modern POS checkout counter, and ceiling-mounted AI footfall analytics dome cameras',
    },
    demoPreselect: 'Retail Command & Virtual Manager — Retail Video Analytics & Virtual Manager',
    kpis: [
      {value: 'True CR', label: 'Staff-Purified Conversion', context: 'Invoices ÷ (Total Footfall − On-Duty Staff)'},
      {value: '10–50+', label: 'Multi-Branch Scale', context: 'Consolidated live executive retail command'},
      {value: 'AOV & UPT', label: 'Live POS Sync Layer', context: 'Invoices, units sold, avg price & basket metrics'},
      {value: '24/7 AI', label: 'Virtual Manager Alerts', context: 'Anomaly detection & daily prescriptive actions'},
    ],
    formulaBanner: {
      eyebrow: 'The True Conversion Metric · Verified Baseline for Store Performance',
      title: 'Removing operational noise by subtracting on-duty staff entries from raw footfall',
      formula: 'True Conversion Rate  =  Total Invoices Issued  ÷  (Total Footfall − On-Duty Staff Entries)',
      note: 'Because employees entering, exiting, and re-entering during shifts are automatically filtered out, leadership finally measures true store-by-store shopper conversion.',
    },
    challengesSection: {
      eyebrow: '3 Blind Spots in Multi-Branch Retail',
      heading: 'Eliminating distorted traffic counts and delayed store diagnostics',
      items: [
        {
          index: '01',
          challenge: 'Footfall Contamination — staff movement distorting raw traffic counters',
          resolution: 'Dual entrance/exit cameras track active staff continuously and subtract every employee entry/exit from customer footfall.',
        },
        {
          index: '02',
          challenge: 'Demographic Disconnect — zero link between shopper profiles and POS receipts',
          resolution: 'Correlates purified unique visitors, gender split, age bands, and repeat visits directly against live POS checkout receipts.',
        },
        {
          index: '03',
          challenge: 'Conversion Blindness — inability to evaluate shifts or marketing campaigns live',
          resolution: 'Computes real-time store-level True Conversion Rate, AOV, and UPT so underperforming shifts and campaign uplift are visible immediately.',
        },
      ],
    },
    architectureSection: {
      eyebrow: '3-Layer Integrated Solution Architecture',
      heading: 'Computer vision meets real-time Point of Sale synchronization',
      items: [
        {
          index: '01',
          tag: 'Dedicated Entrance & Exit Dual Cameras',
          title: 'Dual-Camera HR & In-Store Attendance',
          detail: 'Captures accurate employee check-ins while maintaining a continuous live headcount of on-duty staff inside every store.',
          bullets: [
            'Real-time employee detection & automated attendance logging',
            'Eliminates time fraud and proxy punching across branches',
            'Continuous active staff-to-shopper ratio monitoring',
          ],
        },
        {
          index: '02',
          tag: 'Algorithmic Subtraction Engine',
          title: 'True Customer Footfall Extraction',
          detail: 'Automatically removes on-duty employees from ingress/egress streams to isolate genuine buying traffic.',
          bullets: [
            'Clean unique visitor counts free from staff noise',
            'Live gender split, age demographics & repeat-visit tracking',
            'Hourly traffic surge curves per branch and region',
          ],
        },
        {
          index: '03',
          tag: 'Direct Synchronization Layer',
          title: 'Real-Time POS System Integration',
          detail: 'Ingests live checkout feeds to calculate verified commercial efficiency across every shift and promotion.',
          bullets: [
            'Live tracking of invoices issued & total units sold',
            'Average item price, Average Order Value (AOV) & Units Per Transaction (UPT)',
            'Instant campaign & window-display conversion attribution',
          ],
        },
      ],
    },
    interactiveTabsSection: {
      eyebrow: 'The Virtual Manager & Commercial ROI',
      heading: 'Executive command, prescriptive intelligence, and four bottom-line ROI pillars',
      tabs: [
        {
          id: 'virtual-manager',
          label: 'Virtual Manager Command',
          badge: 'All Branches Unified',
          summary: 'Give COOs, CFOs, and regional managers a single AI command center that spots anomalies and prescribes daily store actions.',
          columns: [
            {
              title: '01 · Consolidated Multi-Store Dashboard',
              items: [
                'Centralized real-time view of gross revenue, purified foot traffic & active staff ratios',
                'Immediate visibility into store-level operational bottlenecks across 10–50+ locations',
                'Cross-branch benchmarking of conversion efficiency, basket metrics & shift productivity',
              ],
            },
            {
              title: '02 · Intelligent Insights & Recommendations',
              items: [
                'Automated anomaly alerts for high traffic with low conversion or peak-hour staff shortages',
                'Daily prescriptive actions tailored for store managers and regional supervisors',
                'Identical operating-window comparisons revealing top-performing sales playbooks',
              ],
            },
          ],
        },
        {
          id: 'roi-pillars',
          label: '4 Business Impact & ROI Pillars',
          badge: 'Revenue & Discipline',
          summary: 'Turn purified store analytics into measurable conversion lift, leaner rosters, and larger customer baskets.',
          columns: [
            {
              title: 'Conversion & Workforce Optimization',
              items: [
                '01 Conversion Optimization: identifies underperforming shifts for targeted training & better floor coverage',
                '02 Workforce Optimization: stops proxy punching and aligns rosters to historical & predicted traffic surges',
              ],
            },
            {
              title: 'Basket Size & Bottom-Line Yield',
              items: [
                '03 Basket Size Expansion: cross-references live promotions against visitor demographics to lift AOV',
                '04 Bottom-Line Value Creation: delivers immediate ROI by cutting labor wastage and raising net conversion yield',
              ],
            },
          ],
        },
        {
          id: 'decision-makers',
          label: 'Target Leaders & Rollout',
          badge: '10 to 50+ Store Chains',
          summary: 'Built for enterprise retail chains, fashion brands, and multi-branch commercial operators scaling operational discipline.',
          columns: [
            {
              title: 'Built for Retail Executive Teams',
              items: [
                'COO / Operations Director — real-time branch discipline & staffing alignment',
                'CFO / Commercial Director — verified conversion yield, AOV & labor ROI',
                'Retail & Regional Operations Managers — daily prescriptive floor actions',
              ],
            },
            {
              title: 'Rapid Commercial Engagement',
              items: [
                '15-minute executive brief on purifying footfall & unlocking True Conversion',
                'Live demonstration of the dual HR/POS integration layer & Virtual Manager command center',
                'Proven in production across multi-branch Egyptian fashion retail (Malameh)',
              ],
            },
          ],
        },
      ],
    },
    rolloutSection: {
      eyebrow: 'Multi-Branch Deployment Path',
      heading: 'Four steps to live True Conversion across every retail branch',
      steps: [
        {step: '01', title: '15-Min Executive Brief', detail: 'Benchmark your branch count, entrance camera layout, and POS data connectors.'},
        {step: '02', title: 'Dual-Camera & POS Sync', detail: 'Deploy entrance/exit staff subtraction alongside direct real-time POS receipt integration.'},
        {step: '03', title: 'Virtual Manager Activation', detail: 'Configure anomaly rules for high-traffic/low-conversion alerts and peak staffing ratios.'},
        {step: '04', title: 'Chain-Wide Benchmarking', detail: 'Roll out across 10–50+ locations with daily prescriptive actions for every branch supervisor.'},
      ],
    },
    referencesStrip: {
      eyebrow: 'Production Retail Proof',
      heading: 'Engineered for high-traffic fashion and multi-branch retail chains',
      items: [
        {name: 'Malameh Retail Analytics', detail: 'Production deployment uniting staff-subtracted customer counting, attendance & Virtual Manager insights'},
        {name: 'Fashion & Lifestyle Chains', detail: 'Designed for 10 to 50+ multi-branch operations seeking verified store-level conversion'},
        {name: 'Direct POS Sync Layer', detail: 'Correlates purified shopper demographics directly with invoices, AOV, and UPT'},
        {name: 'Zero Hardware Lock-In', detail: 'Integrates cleanly with branch IP cameras and standard commercial POS platforms'},
      ],
    },
  },
];
