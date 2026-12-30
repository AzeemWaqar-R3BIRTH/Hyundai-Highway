const BASE = import.meta.env.BASE_URL;

export const MEDIA_ASSETS = {
  hyundaiLogo: `${BASE}assets/hyundai-highway-white.png`,
  hyundaiLogoNavy: `${BASE}assets/hyundai-highway-navy.png`,
  rexLogo: `${BASE}assets/rex-media-ivory.png`,
  rexLogoDark: `${BASE}assets/rex-media-dark.png`,
  sonataCutout: `${BASE}assets/sonata-n-line-cutout.png`,
  sonataWheelRim: `${BASE}assets/sonata-wheel-rim.png`,
} as const;

export const AGENCY_INFO = {
  name: 'Rex Media',
  established: '2022',
  website: 'https://www.rexmedia.ae',
  websiteLabel: 'www.rexmedia.ae',
  email: 'contact@rexmedia.ae',
  phone: '+923102908090',
  phoneDisplay: '+92 310 2908090',
  whatsapp: 'https://wa.me/923102908090',
  phoneHref: 'tel:+923102908090',
  instagram: '@rexmedia.ae',
  instagramUrl: 'https://www.instagram.com/rexmedia.ae/',
  positioning: "We're not entering the market to learn. We're entering the market to execute.",
  tagline: 'STRATEGY. CREATIVITY. DIGITAL GROWTH.',
} as const;

export const CLIENT_INFO = {
  name: 'Hyundai Highway',
  type: 'Authorized Mega 3S Dealership',
  location: 'Plot Z 2, Sector 2B, Gulzar e Hijri, Scheme 33, Main Super Highway (M9), Karachi',
  shortLocation: 'Main Super Highway (M9), Karachi',
  instagram: '@hyundai.highway',
  instagramUrl: 'https://www.instagram.com/hyundai.highway/',
  website: 'https://hyundaihighway.com/',
  websiteLabel: 'hyundaihighway.com',
  email: 'info@hyundaihighway.com',
  phoneDisplay: '+92 304 111 4468',
  vehiclePortfolio: [
    'Tucson Hybrid',
    'Santa Fe Hybrid',
    'Palisade Hybrid',
    'Elantra',
    'Sonata / N Line',
    'IONIQ 5',
    'IONIQ 6',
    'Porter H100',
  ],
} as const;

export interface SectionMeta {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  chapterGroup: 'Context' | 'Production' | 'Verticals & Growth' | 'Investment';
  theme: 'dark' | 'light';
}

export const SECTIONS: SectionMeta[] = [
  { id: 'cover', number: '01', shortTitle: 'Cover', title: 'Hyundai Highway × Rex Media', chapterGroup: 'Context', theme: 'dark' },
  { id: 'understanding', number: '02', shortTitle: 'Dealership Model', title: 'Understanding Hyundai Highway', chapterGroup: 'Context', theme: 'light' },
  { id: 'audit', number: '03', shortTitle: 'Digital Audit', title: 'Existing Digital Presence', chapterGroup: 'Context', theme: 'light' },
  { id: 'opportunity', number: '04', shortTitle: 'The Opportunity', title: 'From Publishing to Brand Building', chapterGroup: 'Context', theme: 'dark' },
  { id: 'vision', number: '05', shortTitle: 'Growth Ecosystem', title: 'Digital Growth Ecosystem', chapterGroup: 'Context', theme: 'light' },
  { id: 'production', number: '06', shortTitle: '12 Monthly Reels', title: 'Professional Content Production', chapterGroup: 'Production', theme: 'dark' },
  { id: 'social-management', number: '07', shortTitle: 'Social Workflow', title: 'Complete Social Media Management', chapterGroup: 'Production', theme: 'light' },
  { id: 'performance', number: '08', shortTitle: 'Meta Ads Funnel', title: 'Performance Marketing', chapterGroup: 'Production', theme: 'dark' },
  { id: 'verticals', number: '09', shortTitle: 'Three Verticals', title: 'Sales, Service & Spare Parts', chapterGroup: 'Verticals & Growth', theme: 'light' },
  { id: 'human-centric', number: '10', shortTitle: 'Human Branding', title: 'People Connect With People', chapterGroup: 'Verticals & Growth', theme: 'light' },
  { id: 'roadmap', number: '11', shortTitle: '24 Month Roadmap', title: '24 Month Growth Roadmap', chapterGroup: 'Verticals & Growth', theme: 'dark' },
  { id: 'audience-ambition', number: '12', shortTitle: 'Audience Ambition', title: 'Audience Growth Ambition', chapterGroup: 'Verticals & Growth', theme: 'light' },
  { id: 'why-rex', number: '13', shortTitle: 'Why Rex Media', title: 'Why Rex Media', chapterGroup: 'Investment', theme: 'dark' },
  { id: 'scope', number: '14', shortTitle: 'Retainer & Scope', title: 'Monthly Retainer & Scope', chapterGroup: 'Investment', theme: 'light' },
  { id: 'partnership', number: '15', shortTitle: 'The Partnership', title: "Let's Move Beyond Posting", chapterGroup: 'Investment', theme: 'dark' },
];

export interface TransformationRow {
  dimension: string;
  from: string;
  to: string;
  businessImpact: string;
}

export const TRANSFORMATION_ROWS: TransformationRow[] = [
  {
    dimension: 'Video Production',
    from: 'Inconsistent lighting, framing, and mobile led video pacing across uploads.',
    to: 'Consistent automotive cinematography shot on mirrorless rigs with controlled lighting and grading.',
    businessImpact: 'Raises perceived dealership authority to match Hyundai’s global product positioning.',
  },
  {
    dimension: 'Brand Messaging',
    from: 'Repetitive promotional announcements centered solely on price or availability.',
    to: 'Structured content pillars balancing desirability, education, proof, and conversion.',
    businessImpact: 'Builds preference before a prospect ever compares dealer quotes.',
  },
  {
    dimension: 'Publishing Rhythm',
    from: 'Ad hoc uploads tied to immediate floor activity without an overarching narrative arc.',
    to: 'Monthly calendar mapped to inventory priorities, service intervals, and seasonal moments.',
    businessImpact: 'Compounds recall and signals operational reliability to buyers.',
  },
  {
    dimension: 'Storytelling Approach',
    from: 'Product only visuals detached from ownership experience or dealership people.',
    to: 'Lifestyle led stories featuring customers, delivery moments, consultants, and service experts.',
    businessImpact: 'Lowers purchase friction by humanizing the dealership before the visit.',
  },
  {
    dimension: 'Campaign Execution',
    from: 'Isolated posts with minimal continuity between organic content and paid promotion.',
    to: 'Integrated monthly campaigns linking hero Reels, retargeting sequences, and lead forms.',
    businessImpact: 'Converts passive social views into trackable showroom and workshop inquiries.',
  },
  {
    dimension: 'Measurement Discipline',
    from: 'Activity judged by volume of posts published rather than business outcomes.',
    to: 'Monthly reporting across reach, watch depth, qualified leads, test drives, and service intent.',
    businessImpact: 'Enables management to allocate budget toward proven commercial drivers.',
  },
];

export interface ReelCategory {
  id: number;
  title: string;
  pillar: 'Sales & Showcase' | 'Trust & People' | 'Service & Parts' | 'Lifestyle & Reach';
  objective: string;
  format: string;
  cta: string;
}

export const REEL_CATEGORIES: ReelCategory[] = [
  {
    id: 1,
    title: 'Cinematic Vehicle Showcases',
    pillar: 'Sales & Showcase',
    objective: 'Elevate exterior design, stance, and road presence to build immediate desirability.',
    format: 'Low angle rolling shots, twilight showroom lighting, sound designed reveals.',
    cta: 'Book a private showroom viewing on Main Super Highway.',
  },
  {
    id: 2,
    title: 'Feature Based Reels',
    pillar: 'Sales & Showcase',
    objective: 'Translate trim specs and practical cabin features into real world buyer benefits.',
    format: 'Macro detail cuts highlighting seating space, cargo flexibility, and driver controls.',
    cta: 'Message on WhatsApp for full variant comparison sheet.',
  },
  {
    id: 3,
    title: 'Technology and Innovation',
    pillar: 'Sales & Showcase',
    objective: 'Position Hyundai hybrid, EV, and safety systems clearly for modern Pakistani drivers.',
    format: 'Curved display walkthroughs, ADAS visual explainers, hybrid efficiency framing.',
    cta: 'Schedule a hands on technology test drive.',
  },
  {
    id: 4,
    title: 'Human Centric Content',
    pillar: 'Trust & People',
    objective: 'Replace anonymous dealership feeds with approachable, recognizable staff faces.',
    format: 'Candid day in the life glimpses and quick showroom team introductions.',
    cta: 'Visit the Hyundai Highway team this week.',
  },
  {
    id: 5,
    title: 'Customer Delivery Experiences',
    pillar: 'Trust & People',
    objective: 'Capture genuine joy at key handover to reinforce social proof and buyer confidence.',
    format: 'Silk drape reveal sequences, family reactions, crisp handover portraits.',
    cta: 'Start your own Hyundai Highway delivery story.',
  },
  {
    id: 6,
    title: 'Customer Testimonials',
    pillar: 'Trust & People',
    objective: 'Address real hesitation points through unscripted owner reflections.',
    format: 'Short documentary style owner interviews focused on purchase and service ease.',
    cta: 'Speak directly with an advisor about ownership terms.',
  },
  {
    id: 7,
    title: 'Sales Consultant Content',
    pillar: 'Trust & People',
    objective: 'Answer frequently asked booking, variant, and delivery questions directly on camera.',
    format: 'Walk and talk showroom explainers led by Hyundai Highway consultants.',
    cta: 'Connect with our featured consultant via WhatsApp.',
  },
  {
    id: 8,
    title: 'After Sales & Service Education',
    pillar: 'Service & Parts',
    objective: 'Keep existing owners returning to the authorized 3S workshop for scheduled care.',
    format: 'Bay inspections, periodic maintenance checklists, technician walkthroughs.',
    cta: 'Book your next scheduled service slot online.',
  },
  {
    id: 9,
    title: 'Genuine Spare Parts Education',
    pillar: 'Service & Parts',
    objective: 'Protect warranty integrity by clearly explaining genuine vs. counterfeit components.',
    format: 'Side by side studio macro comparisons of brake, filter, and suspension parts.',
    cta: 'Verify genuine part availability with our Parts Desk.',
  },
  {
    id: 10,
    title: 'Lifestyle Storytelling',
    pillar: 'Lifestyle & Reach',
    objective: 'Connect models with everyday Karachi aspirations, including commutes, family trips, and coastal drives.',
    format: 'Golden hour and blue hour narrative edits built for saves and shares.',
    cta: 'Explore which model fits your weekly drive.',
  },
  {
    id: 11,
    title: 'Promotional Campaign Reels',
    pillar: 'Sales & Showcase',
    objective: 'Drive timely conversion around financing options, seasonal offers, or launch windows.',
    format: 'Clean typographic motion graphics paired with bold hero vehicle shots.',
    cta: 'Submit inquiry form before the campaign window closes.',
  },
  {
    id: 12,
    title: 'Trend Based Automotive Content',
    pillar: 'Lifestyle & Reach',
    objective: 'Capture organic discovery momentum while protecting Hyundai’s refined brand tone.',
    format: 'Disciplined audio synced transitions and sound design clips tailored to Reels.',
    cta: 'Follow @hyundai.highway for weekly automotive stories.',
  },
];

export const PRODUCTION_STANDARDS = [
  'Professional mirrorless camera rigs & cinema lenses',
  'Controlled showroom LED & key lighting setups',
  'Automotive tracking & low angle rolling shots',
  'Stabilized gimbal and slider camera choreography',
  'Aerial drone cinematography where suitable & permitted',
  'Custom sound design (engine cues, cabin ambience, transitions)',
  'Curated music licensing & mood matched pacing',
  'Consistent Hyundai inspired color grading pipeline',
  'Clean motion graphics & kinetic typographic overlays',
  'Multi ratio mastering (9:16 Reels, 4:5 feeds, ad placements)',
];

export const SMM_WORKFLOW_STEPS = [
  { step: '01', label: 'Monthly content strategy & objective alignment' },
  { step: '02', label: 'Structured monthly content calendar development' },
  { step: '03', label: 'Creative direction & campaign concept scripting' },
  { step: '04', label: 'Pre shoot planning, vehicle prep & talent coordination' },
  { step: '05', label: 'On location professional photo & video production' },
  { step: '06', label: 'Post production video editing, grading & sound design' },
  { step: '07', label: 'Graphic design & visual layout consistency' },
  { step: '08', label: 'Persuasive captions, hooks & hashtag copywriting' },
  { step: '09', label: 'Client approval workflow prior to release' },
  { step: '10', label: 'Scheduled publishing across agreed platforms' },
  { step: '11', label: 'Active platform & community management' },
  { step: '12', label: 'Paid & organic campaign coordination' },
  { step: '13', label: 'Monthly KPI analytics & insight review' },
  { step: '14', label: 'Next month creative & budget optimization plan' },
];

export interface FunnelStage {
  id: string;
  stage: string;
  title: string;
  goal: string;
  shareLabel: string;
  tactics: string[];
  audiences: string[];
  formats: string[];
  outcomeFocus: string;
}

export const FUNNEL_STAGES: FunnelStage[] = [
  {
    id: 'awareness',
    stage: 'Stage 1',
    title: 'Awareness',
    goal: 'Introduce Hyundai Highway and its full 3S offering to high relevance Karachi audiences.',
    shareLabel: 'Broad Discovery',
    tactics: [
      'Brand awareness & local reach campaigns across Karachi corridors',
      'Video view campaigns amplifying hero cinematic Reels',
      'New vehicle introduction & seasonal announcement pushes',
      'Geo targeted awareness near Scheme 33, DHA, Clifton, Gulshan & PECHS',
    ],
    audiences: ['Auto enthusiasts', 'Commuters & families', 'Local radius audiences'],
    formats: ['Cinematic 9:16 Reels', '15s hero cutdowns', 'Story reach sequences'],
    outcomeFocus: 'Maximize qualified local impressions and build warm video viewer pools.',
  },
  {
    id: 'consideration',
    stage: 'Stage 2',
    title: 'Consideration',
    goal: 'Deepen model preference, explain financing & features, and prompt active research.',
    shareLabel: 'Active Evaluation',
    tactics: [
      'Model specific feature & safety explanation campaigns',
      'Financing & installment clarity promotions (when active)',
      'Test drive invitation campaigns tied to showroom availability',
      'Product comparison content & retargeting engaged video viewers',
    ],
    audiences: ['25%+ Reel viewers', 'Instagram engagers', 'Model specific lookalikes'],
    formats: ['Feature walkthroughs', 'Carousel comparisons', 'Advisor explainer clips'],
    outcomeFocus: 'Lift dwell time, saves, profile visits, and test drive consideration.',
  },
  {
    id: 'conversion',
    stage: 'Stage 3',
    title: 'Conversion',
    goal: 'Capture direct, structured inquiries ready for sales, service, or parts follow up.',
    shareLabel: 'Direct Inquiry',
    tactics: [
      'WhatsApp click to message inquiry campaigns with quick prompts',
      'Meta instant lead forms segmented by vehicle model or service need',
      'Test drive booking & showroom appointment campaigns',
      'Landing page conversion traffic where tracking setup permits',
    ],
    audiences: ['High intent retargeting pools', 'In market SUV/sedan buyers', 'Hyundai owners'],
    formats: ['Lead gen video ads', 'Direct offer statics', 'Click to WhatsApp cards'],
    outcomeFocus: 'Generate qualified inquiries while tracking lead quality with dealership sales teams.',
  },
  {
    id: 'retargeting',
    stage: 'Stage 4',
    title: 'Retargeting',
    goal: 'Reengage undecided prospects and reactivate owners to maximize ad efficiency.',
    shareLabel: 'Loop Optimization',
    tactics: [
      'Sequential reminders for video viewers who did not inquire',
      'Instagram profile & post engager nurture sequences',
      'Website visitor retargeting where pixel consent & setup permit',
      'Service & genuine parts reminders for previous inquiries where appropriate',
    ],
    audiences: ['Warm video engagers', 'Unconverted form openers', 'Returning owner segments'],
    formats: ['Delivery proof Reels', 'Owner testimonials', 'Service reminder cards'],
    outcomeFocus: 'Reduce wasted spend and close the loop between attention and showroom visits.',
  },
];

export interface VerticalDetail {
  id: 'sales' | 'service' | 'parts';
  label: string;
  code: string;
  title: string;
  audienceNote: string;
  objective: string;
  tactics: string[];
  primaryFunnel: string;
}

export const BUSINESS_VERTICALS: VerticalDetail[] = [
  {
    id: 'sales',
    label: 'Vehicle Sales',
    code: 'Vertical A',
    title: 'New Vehicle Sales Marketing',
    audienceNote: 'Targets prospective household, executive, and commercial buyers researching new Hyundai vehicles in Karachi.',
    objective: 'Generate relevant vehicle inquiries, test drive requests, and showroom visits.',
    tactics: [
      'Individual model showcases (Tucson, Santa Fe, Palisade, Elantra, Sonata, IONIQ 5/6)',
      'Vehicle feature, comfort, and safety highlights',
      'Financing and installment campaign communication (as approved)',
      'Dedicated test drive booking campaigns',
      'Promotional & seasonal showroom offers',
      'New model launch sequences & countdown storytelling',
      'Customer delivery experiences & vehicle comparison content',
    ],
    primaryFunnel: 'Awareness → Model Consideration → WhatsApp / Test Drive Lead Form',
  },
  {
    id: 'service',
    label: 'After Sales & Service',
    code: 'Vertical B',
    title: 'After Sales & Service Marketing',
    audienceNote: 'Targets existing Hyundai owners, a distinct retention audience focused on reliability, warranty care, and transparent turnaround.',
    objective: 'Increase service awareness, workshop inquiries, and repeat customer visits.',
    tactics: [
      'Periodic vehicle maintenance & seasonal checkup education',
      'Spotless workshop walkthroughs & diagnostic transparency',
      'Service advisor introductions to build pre visit trust',
      'Genuine authorized service procedure demonstrations',
      'Scheduled mileage & warranty care reminders',
      'Verified customer service testimonials & turnaround stories',
    ],
    primaryFunnel: 'Owner Education → Workshop Trust → Service Slot Inquiry',
  },
  {
    id: 'parts',
    label: 'Genuine Spare Parts',
    code: 'Vertical C',
    title: 'Genuine Spare Parts Marketing',
    audienceNote: 'Targets both retail Hyundai owners and fleet/workshop decision makers concerned with part authenticity and longevity.',
    objective: 'Build technical trust, increase genuine parts awareness, and generate parts inquiries.',
    tactics: [
      'Genuine vs. non genuine parts education (safety & wear impact)',
      'Clean studio product showcases for key wear components',
      'How to identify authentic parts and packaging markers',
      'Stock availability announcements for high demand items',
      'Preventative replacement & maintenance education',
      'Warranty protection & authorized Parts Desk awareness',
    ],
    primaryFunnel: 'Authenticity Education → Parts Identification → Direct Parts Desk Inquiry',
  },
];

export const HUMAN_CENTRIC_FORMATS = [
  {
    title: 'Sales Consultants',
    description: 'Walk prospective buyers through variant differences, booking clarity, and financing steps on camera.',
  },
  {
    title: 'Service Advisors',
    description: 'Answer everyday maintenance, warranty, and mileage interval questions with approachable authority.',
  },
  {
    title: 'Dealership Management',
    description: 'Share transparent updates, service milestones, and commitment to customer care.',
  },
  {
    title: 'Customer Delivery Stories',
    description: 'Document key handovers as human milestones rather than posed static photos.',
  },
  {
    title: 'Behind the Scenes Showroom',
    description: 'Show vehicle preparation, bay cleanliness, and team standards buyers rarely see online.',
  },
  {
    title: 'Frequently Asked Questions',
    description: 'Convert repetitive DM and phone queries into short, high utility video answers.',
  },
  {
    title: 'Verified Owner Testimonials',
    description: 'Feature real owners discussing post purchase service ease and vehicle dependability.',
  },
];

export interface RoadmapPhase {
  phase: string;
  title: string;
  timeline: string;
  summary: string;
  milestones: string[];
  deliverableFocus: string;
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 01',
    title: 'Foundation',
    timeline: 'Months 1 to 3',
    summary: 'Establish visual authority, disciplined production cadence, and accurate tracking baselines.',
    milestones: [
      'Initial digital & creative audit finalization',
      'Hyundai aligned visual identity refinement across feeds',
      'Launch 12 Reel monthly production workflow',
      'Structured content calendar & approval pipeline',
      'Meta advertising infrastructure & conversion tracking setup',
      'Baseline analytics benchmark capture',
    ],
    deliverableFocus: 'Brand consistency & tracking readiness',
  },
  {
    phase: 'Phase 02',
    title: 'Visibility',
    timeline: 'Months 4 to 6',
    summary: 'Amplify winning formats across Karachi and activate recurring thematic campaigns.',
    milestones: [
      'Scale top performing Reel structures & hooks',
      'Introduce recurring monthly creative campaigns',
      'Expand local Karachi audience reach via paid campaigns',
      'Deepen active community engagement & DM response flow',
    ],
    deliverableFocus: 'Reach expansion & format validation',
  },
  {
    phase: 'Phase 03',
    title: 'Expansion',
    timeline: 'Months 7 to 12',
    summary: 'Build dedicated conversion funnels across Sales, After Sales Service, and Genuine Parts.',
    milestones: [
      'Scale efficient paid ad sets based on real inquiry quality',
      'Deploy vehicle specific lead & test drive funnels',
      'Strengthen dedicated after sales & genuine parts marketing',
      'Build segmented video viewer & engager retargeting pools',
      'Iterative creative testing to optimize lead generation',
    ],
    deliverableFocus: 'Segmented 3S inquiry generation',
  },
  {
    phase: 'Phase 04',
    title: 'Brand Development',
    timeline: 'Months 13 to 24',
    summary: 'Cement Hyundai Highway as a benchmark automotive digital presence in Karachi.',
    milestones: [
      'Execute larger integrated seasonal & model brand campaigns',
      'Scale proven evergreen organic & paid creative libraries',
      'Strengthen owner advocacy, testimonials & delivery series',
      'Expand recurring community touchpoints & retention drives',
      'Continuously refine the complete 3S digital marketing funnel',
    ],
    deliverableFocus: 'Long term brand equity & retention',
  },
];

export const REX_STRENGTHS = [
  {
    number: '01',
    title: 'Full Service Digital Marketing',
    desc: 'Strategy, production, management, and paid acquisition integrated under one accountable team.',
  },
  {
    number: '02',
    title: 'Professional Content Production',
    desc: 'Cinema grade cameras, controlled lighting, sound design, and color grading tailored for social feeds.',
  },
  {
    number: '03',
    title: 'Creative Strategy First',
    desc: 'Every shoot starts with a defined audience, objective, opening hook, and conversion path.',
  },
  {
    number: '04',
    title: 'Automotive Focused Storytelling',
    desc: 'Visual pacing built around silhouette, motion, engineering detail, and real ownership moments.',
  },
  {
    number: '05',
    title: 'Performance Marketing',
    desc: 'Structured Meta advertising funnels across awareness, consideration, conversion, and retargeting.',
  },
  {
    number: '06',
    title: 'Integrated Campaign Management',
    desc: 'Coordinated monthly themes aligning showroom priorities, seasonal windows, and product launches.',
  },
  {
    number: '07',
    title: 'Data Driven Optimization',
    desc: 'Transparent monthly reviews evaluating creative fatigue, lead quality, and budget efficiency.',
  },
  {
    number: '08',
    title: 'Complete Content Workflow',
    desc: 'End to end execution from calendar approval to publishing, never just raw videos handed off.',
  },
];

export const MONTHLY_RETAINER = {
  amount: 'PKR 800,000',
  period: 'per month',
} as const;

export interface IncludedService {
  deliverable: string;
  scope: string;
  note: string;
}

export const MONTHLY_SCOPE_ROWS: IncludedService[] = [
  { deliverable: 'Professional Reels Production', scope: '12 Reels / month', note: 'Balanced across Sales, Service & Genuine Parts' },
  { deliverable: 'On Location Shoot Day', scope: '1 shoot day / month', note: 'Pre scheduled showroom & location capture' },
  { deliverable: 'Content Strategy & Direction', scope: 'Included', note: 'Monthly planning aligned with inventory & offers' },
  { deliverable: 'Video Editing & Post Production', scope: '12 master edits', note: 'Color grading, sound design, graphics & exports' },
  { deliverable: 'Captions & Copywriting', scope: 'Included', note: 'On brand copy, hooks & calls to action' },
  { deliverable: 'Monthly Content Calendar', scope: 'Included', note: 'Submitted for management approval prior to release' },
  { deliverable: 'Publishing & Scheduling', scope: 'Included', note: 'Consistent cadence across agreed platforms' },
  { deliverable: 'Social Media Management', scope: 'Included', note: 'Community coordination & feed curation' },
  { deliverable: 'Meta Advertising Management', scope: 'Included', note: 'Funnel setup, creative testing & optimization' },
  { deliverable: 'Monthly Performance Review', scope: 'Included', note: 'Executive review & next month direction' },
];
