import type {
  BuildingDesign,
  ConstructionCompany,
  ServiceItem,
  Testimonial,
  WhyChooseItem,
  WorkflowStep
} from '../types/buildx';

export const HERO_MEDIA = {
  residentialHero:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85&auto=format&fit=crop',
  constructionSite:
    'https://images.unsplash.com/photo-1565621758117-7d6d460476f7?w=1400&q=80&auto=format&fit=crop',
  fallbackHero: 'assets/images/home-fallback.svg',
  fallbackSite: 'assets/images/hero-fallback.svg'
};

export const PLATFORM_STATS = [
  { label: 'Construction Companies', value: '150+', detail: 'Verified builders across regions' },
  { label: 'Building Designs', value: '1000+', detail: 'Architectural blueprints ready to customize' },
  { label: 'Projects', value: '500+', detail: 'Tracked from excavation to handover' },
  { label: 'Users', value: '5000+', detail: 'Homeowners, engineers & site supervisors' }
];

export const FEATURED_DESIGNS: BuildingDesign[] = [
  {
    id: 'DES-201',
    name: 'The Horizon Glass Courtyard Villa',
    companyName: 'Apex BuildCorp',
    companyId: 'CMP-01',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80&auto=format&fit=crop',
    fallbackImage: 'assets/images/home-fallback.svg',
    bedrooms: 4,
    bathrooms: 4,
    floors: 2,
    areaSqFt: 2850,
    estimatedPrice: '$385,000',
    estimatedPriceNumeric: 385000,
    style: 'Modern Contemporary',
    summary: 'Open-plan double-height living pavilion with passive solar glazing, courtyard deck, and smart MEP routing.',
    highlights: ['Seismic Zone-IV compliant RCC frame', 'Rainwater harvesting & solar-ready roof', 'Floor-to-ceiling thermal aluminum glazing']
  },
  {
    id: 'DES-202',
    name: 'Nordic Timber & Stone Residence',
    companyName: 'Crestline Architects & Builders',
    companyId: 'CMP-02',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80&auto=format&fit=crop',
    fallbackImage: 'assets/images/home-fallback.svg',
    bedrooms: 3,
    bathrooms: 3,
    floors: 2,
    areaSqFt: 2150,
    estimatedPrice: '$295,000',
    estimatedPriceNumeric: 295000,
    style: 'Minimalist Warm',
    summary: 'Balanced 2-story family home featuring cantilevered balconies, natural stone cladding, and modular kitchen core.',
    highlights: ['Pre-engineered steel & brick composite', 'Low-maintenance facade finishes', 'Dedicated home office & patio']
  },
  {
    id: 'DES-203',
    name: 'Solstice Poolside Smart Home',
    companyName: 'Vanguard Civil Works',
    companyId: 'CMP-03',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&auto=format&fit=crop',
    fallbackImage: 'assets/images/home-fallback.svg',
    bedrooms: 5,
    bathrooms: 5,
    floors: 2,
    areaSqFt: 3600,
    estimatedPrice: '$510,000',
    estimatedPriceNumeric: 510000,
    style: 'Luxury Resort',
    summary: 'Expansive indoor-outdoor residence engineered for spacious plots with perimeter lap pool and shaded pergola.',
    highlights: ['Post-tensioned wide-span living hall', 'Integrated smart HVAC zoning', 'Double covered EV-ready garage']
  },
  {
    id: 'DES-204',
    name: 'Urban Haven Compact Duplex',
    companyName: 'UrbanEdge Structures',
    companyId: 'CMP-04',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=80&auto=format&fit=crop',
    fallbackImage: 'assets/images/home-fallback.svg',
    bedrooms: 3,
    bathrooms: 2,
    floors: 2,
    areaSqFt: 1550,
    estimatedPrice: '$210,000',
    estimatedPriceNumeric: 210000,
    style: 'Compact Urban',
    summary: 'High-efficiency footprint tailored for urban 30x50 plots, maximizing natural cross-ventilation and daylight.',
    highlights: ['Optimized steel & cement BOQ', 'Terrace garden structural slab', '9-month turnkey build timeline']
  },
  {
    id: 'DES-205',
    name: 'Veridian Eco-Courtyard Bungalow',
    companyName: 'Apex BuildCorp',
    companyId: 'CMP-01',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop',
    fallbackImage: 'assets/images/home-fallback.svg',
    bedrooms: 3,
    bathrooms: 3,
    floors: 1,
    areaSqFt: 1850,
    estimatedPrice: '$245,000',
    estimatedPriceNumeric: 245000,
    style: 'Single-Story Modern',
    summary: 'Barrier-free single-level residence wrapped around a sunlit central atrium with high clerestory ceilings.',
    highlights: ['Zero-step accessible layout', 'High thermal-mass insulated walls', '6-month rapid delivery cycle']
  },
  {
    id: 'DES-206',
    name: 'Skycrest Tri-Level Executive Home',
    companyName: 'Crestline Architects & Builders',
    companyId: 'CMP-02',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80&auto=format&fit=crop',
    fallbackImage: 'assets/images/home-fallback.svg',
    bedrooms: 4,
    bathrooms: 4,
    floors: 3,
    areaSqFt: 3120,
    estimatedPrice: '$435,000',
    estimatedPriceNumeric: 435000,
    style: 'Vertical Contemporary',
    summary: 'Three-level architectural masterpiece built for narrow hillside or metropolitan lots with panoramic roof lounge.',
    highlights: ['Reinforced deep-pile foundation ready', 'Private elevator shaft provision', 'Acoustic triple-pane windows']
  }
];

export const CONSTRUCTION_COMPANIES: ConstructionCompany[] = [
  {
    id: 'CMP-01',
    name: 'Apex BuildCorp',
    initials: 'AB',
    badgeColor: '#142B46',
    location: 'Austin & Dallas, TX',
    experienceYears: 18,
    completedProjects: 142,
    rating: 4.9,
    reviewsCount: 96,
    specialty: 'Turnkey Luxury & Smart Villas',
    description: 'Full-stack residential engineering firm specializing in high-precision RCC structures, solar-ready builds, and transparent milestone billing.',
    verifiedSince: '2021'
  },
  {
    id: 'CMP-02',
    name: 'Crestline Architects & Builders',
    initials: 'CA',
    badgeColor: '#F59E0B',
    location: 'Seattle & Bellevue, WA',
    experienceYears: 14,
    completedProjects: 118,
    rating: 4.8,
    reviewsCount: 84,
    specialty: 'Architectural Timber & Modern Homes',
    description: 'Design-build collective delivering minimalist modern homes with BIM cost precision and zero hidden variation orders.',
    verifiedSince: '2022'
  },
  {
    id: 'CMP-03',
    name: 'Vanguard Civil Works',
    initials: 'VC',
    badgeColor: '#0F766E',
    location: 'Denver & Boulder, CO',
    experienceYears: 22,
    completedProjects: 195,
    rating: 4.9,
    reviewsCount: 131,
    specialty: 'Custom Estates & Complex Terrain',
    description: 'Heavy residential and hillside foundation specialists trusted for soil-calibrated engineering and fast-track site execution.',
    verifiedSince: '2020'
  },
  {
    id: 'CMP-04',
    name: 'UrbanEdge Structures',
    initials: 'UE',
    badgeColor: '#1D4ED8',
    location: 'Phoenix & Scottsdale, AZ',
    experienceYears: 11,
    completedProjects: 89,
    rating: 4.7,
    reviewsCount: 62,
    specialty: 'Compact Urban & Duplex Homes',
    description: 'High-value residential contractor focused on fast, budget-locked urban duplexes and sustainable concrete builds.',
    verifiedSince: '2023'
  }
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: 1,
    title: 'Browse Designs',
    description: 'Explore building designs from all construction companies.',
    iconName: 'Compass'
  },
  {
    stepNumber: 2,
    title: 'Upload Site Details',
    description: 'Submit your site location, photographs and site-related issues.',
    iconName: 'UploadCloud'
  },
  {
    stepNumber: 3,
    title: 'Get Estimation',
    description: 'Receive construction quotations and budget estimates.',
    iconName: 'Calculator'
  },
  {
    stepNumber: 4,
    title: 'Start Construction',
    description: 'Select a company and begin your project.',
    iconName: 'Hammer'
  },
  {
    stepNumber: 5,
    title: 'Track Progress',
    description: 'Monitor construction progress, expenses, materials and documents.',
    iconName: 'Activity'
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-marketplace',
    title: 'Building Design Marketplace',
    description: 'Compare curated residential blueprints from 150+ verified construction companies in one centralized catalog.',
    iconName: 'LayoutGrid'
  },
  {
    id: 'srv-estimation',
    title: 'Construction Cost Estimation',
    description: 'Transparent itemized BOQ breakdowns covering steel, cement, finishes, and labor before breaking ground.',
    iconName: 'Calculator'
  },
  {
    id: 'srv-soil',
    title: 'Soil Testing Services',
    description: 'Certified geotechnical bearing-capacity tests performed by shared platform soil testing specialists managed by Super Admin.',
    iconName: 'FlaskConical',
    badge: 'Shared Platform Pro',
    sharedPlatform: true
  },
  {
    id: 'srv-operator',
    title: 'Site Operator Services',
    description: 'Independent, Super Admin-dispatched site operators assigned across projects for daily QA checks and field verification.',
    iconName: 'HardHat',
    badge: 'Shared Platform Pro',
    sharedPlatform: true
  },
  {
    id: 'srv-pm',
    title: 'Project Management',
    description: 'Live milestone timelines, material logs, photo updates, and document vaults keeping owners and builders aligned.',
    iconName: 'ClipboardCheck'
  },
  {
    id: 'srv-tender',
    title: 'Tender Auction',
    description: 'Publish your site brief and invite competing vetted construction companies to bid transparently for your build.',
    iconName: 'Gavel'
  }
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'why-1',
    title: 'Multiple Companies in One Platform',
    description: 'No fragmented broker calls. Compare architectural designs, ratings, and live company portfolios side-by-side.',
    iconName: 'Building2'
  },
  {
    id: 'why-2',
    title: 'Transparent Cost Estimation',
    description: 'Eliminate surprise material markups with standardized quotations, milestone-linked payments, and AI cost checks.',
    iconName: 'BadgeDollarSign'
  },
  {
    id: 'why-3',
    title: 'Easy Construction Tracking',
    description: 'Track daily progress photos, expenses, material deliveries, and blueprints from any desktop or phone.',
    iconName: 'LineChart'
  },
  {
    id: 'why-4',
    title: 'Shared Professional Services',
    description: 'Soil Testing Workers and Site Operators are centrally managed by Super Admin for impartial quality across all projects.',
    iconName: 'Users'
  }
];

export const CUSTOMER_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Aarav Mehta',
    location: 'Austin, TX',
    projectType: '2,400 sq ft Modern Villa',
    rating: 5,
    avatar: 'assets/images/avatar-1.svg',
    fallbackAvatar: 'assets/images/home-fallback.svg',
    review:
      'Comparing four builders in one place saved us weeks. Uploading our sloped plot photos got us an immediate soil test and three transparent quotations.'
  },
  {
    id: 'test-2',
    name: 'Claire Thornton',
    location: 'Bellevue, WA',
    projectType: '2,150 sq ft Timber Residence',
    rating: 5,
    avatar: 'assets/images/avatar-2.svg',
    fallbackAvatar: 'assets/images/home-fallback.svg',
    review:
      'Having an independent BUILDX site operator verify slab curing and steel reinforcement gave us total peace of mind while working full-time.'
  },
  {
    id: 'test-3',
    name: 'Daniel & Priya Kapoor',
    location: 'Denver, CO',
    projectType: '1,650 sq ft Urban Duplex',
    rating: 5,
    avatar: 'assets/images/avatar-3.svg',
    fallbackAvatar: 'assets/images/home-fallback.svg',
    review:
      'The AI budget assistant helped us estimate cement and finishing costs upfront, and we tracked every single rupee and milestone inside BUILDX.'
  }
];

export const AI_EXAMPLE_QUESTIONS = [
  'What is the cost of a 1500 sq ft house?',
  'Which building design suits my land?',
  'How much cement is required?',
  'How can I manage my construction budget?'
];

export function getDemoAiResponse(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('1500') || q.includes('cost')) {
    return 'For a 1,500 sq ft modern 2-floor home, indicative turnkey construction typically ranges between $195,000–$235,000 (standard to premium finishes). Roughly 28% goes to foundation & RCC structure, 24% to finishes, 18% to MEP & plumbing, and 30% to labor & supervision.';
  }
  if (q.includes('land') || q.includes('suit') || q.includes('plot')) {
    return 'Matching your land starts with plot width, orientation, and soil bearing capacity. Upload your site location and photos in BUILDX—our shared Soil Testing team can assess slope/drainage and recommend 2-story compact or courtyard designs tailored to your setback rules.';
  }
  if (q.includes('cement')) {
    return 'As a thumb rule, RCC residential construction requires ~0.40 to 0.45 bags of cement per sq ft of built-up area. A 1,500 sq ft house typically uses ~600–675 bags (50 kg each) across foundation, columns, beams, slabs, and plastering.';
  }
  if (q.includes('budget') || q.includes('manage')) {
    return 'Lock a stage-wise Bill of Quantities (BOQ) before starting, keep an 8–10% contingency reserve, tie contractor payments strictly to verified milestones, and use BUILDX Site Operators to audit material deliveries and progress photos weekly.';
  }
  return 'Great question! On BUILDX you can browse 1,000+ designs, upload your plot photos for soil testing and quotations, and monitor stage-wise costs. Try asking about 1500 sq ft house costs, cement quantities, or land suitability!';
}
