(function () {
  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useMemo = React.useMemo;

  /* Exact Lucide SVG Geometry */
  var ICONS = {
    Building2: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    Menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    X: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    ArrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    CheckCircle2: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    Compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    Layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    FolderKanban: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',
    Users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    Heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    BedDouble: '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
    Bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" x2="8" y1="5" y2="7"/><line x1="2" x2="22" y1="12" y2="12"/>',
    Maximize2: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
    MapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    Star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    Award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
    UploadCloud: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m16 16-4-4-4 4"/>',
    Calculator: '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
    Hammer: '<path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/>',
    Activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    LayoutGrid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    FlaskConical: '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    HardHat: '<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><path d="M14 6a6 6 0 0 1 6 6v3"/>',
    ClipboardCheck: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    Gavel: '<path d="m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
    ShieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    Camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    Bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
    Sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
    MessageCircle: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    MessageSquare: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    Send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    BadgeDollarSign: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>',
    LineChart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    Search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    SlidersHorizontal: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/>',
    Check: '<path d="M20 6 9 17l-5-5"/>',
    Linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    Twitter: '<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>',
    Instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    Facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'
  };

  function Icon(props) {
    return h('svg', {
      className: props.className || 'h-5 w-5',
      viewBox: '0 0 24 24',
      fill: props.fill || 'none',
      stroke: 'currentColor',
      strokeWidth: 1.9,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
      dangerouslySetInnerHTML: { __html: ICONS[props.name] || ICONS.Building2 }
    });
  }

  /* Marketplace Demo Data */
  var HERO_MEDIA = {
    residentialHero: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85&auto=format&fit=crop',
    constructionSite: 'https://images.unsplash.com/photo-1565621758117-7d6d460476f7?w=1400&q=80&auto=format&fit=crop',
    fallbackHero: 'assets/images/home-fallback.svg',
    fallbackSite: 'assets/images/hero-fallback.svg'
  };

  var STATS = [
    { label: 'Construction Companies', value: '150+', detail: 'Verified builders across regions', icon: 'Building2' },
    { label: 'Building Designs', value: '1000+', detail: 'Architectural blueprints ready to customize', icon: 'Layers' },
    { label: 'Projects', value: '500+', detail: 'Tracked from excavation to handover', icon: 'FolderKanban' },
    { label: 'Users', value: '5000+', detail: 'Homeowners, engineers & site supervisors', icon: 'Users' }
  ];

  var DESIGNS = [
    {
      id: 'DES-201',
      name: 'The Horizon Glass Courtyard Villa',
      companyName: 'Apex BuildCorp',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80&auto=format&fit=crop',
      fallbackImage: 'assets/images/home-fallback.svg',
      bedrooms: 4, bathrooms: 4, floors: 2, areaSqFt: 2850, estimatedPrice: '$385,000', style: 'Modern Contemporary',
      summary: 'Open-plan double-height living pavilion with passive solar glazing, courtyard deck, and smart MEP routing.',
      highlights: ['Seismic Zone-IV compliant RCC frame', 'Rainwater harvesting & solar-ready roof', 'Floor-to-ceiling thermal aluminum glazing']
    },
    {
      id: 'DES-202',
      name: 'Nordic Timber & Stone Residence',
      companyName: 'Crestline Architects & Builders',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80&auto=format&fit=crop',
      fallbackImage: 'assets/images/home-fallback.svg',
      bedrooms: 3, bathrooms: 3, floors: 2, areaSqFt: 2150, estimatedPrice: '$295,000', style: 'Minimalist Warm',
      summary: 'Balanced 2-story family home featuring cantilevered balconies, natural stone cladding, and modular kitchen core.',
      highlights: ['Pre-engineered steel & brick composite', 'Low-maintenance facade finishes', 'Dedicated home office & patio']
    },
    {
      id: 'DES-203',
      name: 'Solstice Poolside Smart Home',
      companyName: 'Vanguard Civil Works',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&auto=format&fit=crop',
      fallbackImage: 'assets/images/home-fallback.svg',
      bedrooms: 5, bathrooms: 5, floors: 2, areaSqFt: 3600, estimatedPrice: '$510,000', style: 'Luxury Resort',
      summary: 'Expansive indoor-outdoor residence engineered for spacious plots with perimeter lap pool and shaded pergola.',
      highlights: ['Post-tensioned wide-span living hall', 'Integrated smart HVAC zoning', 'Double covered EV-ready garage']
    },
    {
      id: 'DES-204',
      name: 'Urban Haven Compact Duplex',
      companyName: 'UrbanEdge Structures',
      image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=80&auto=format&fit=crop',
      fallbackImage: 'assets/images/home-fallback.svg',
      bedrooms: 3, bathrooms: 2, floors: 2, areaSqFt: 1550, estimatedPrice: '$210,000', style: 'Compact Urban',
      summary: 'High-efficiency footprint tailored for urban plots, maximizing natural cross-ventilation and daylight.',
      highlights: ['Optimized steel & cement BOQ', 'Terrace garden structural slab', '9-month turnkey build timeline']
    },
    {
      id: 'DES-205',
      name: 'Veridian Eco-Courtyard Bungalow',
      companyName: 'Apex BuildCorp',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop',
      fallbackImage: 'assets/images/home-fallback.svg',
      bedrooms: 3, bathrooms: 3, floors: 1, areaSqFt: 1850, estimatedPrice: '$245,000', style: 'Single-Story Modern',
      summary: 'Barrier-free single-level residence wrapped around a sunlit central atrium with high clerestory ceilings.',
      highlights: ['Zero-step accessible layout', 'High thermal-mass insulated walls', '6-month rapid delivery cycle']
    },
    {
      id: 'DES-206',
      name: 'Skycrest Tri-Level Executive Home',
      companyName: 'Crestline Architects & Builders',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80&auto=format&fit=crop',
      fallbackImage: 'assets/images/home-fallback.svg',
      bedrooms: 4, bathrooms: 4, floors: 3, areaSqFt: 3120, estimatedPrice: '$435,000', style: 'Vertical Contemporary',
      summary: 'Three-level architectural masterpiece built for metropolitan lots with panoramic roof lounge.',
      highlights: ['Reinforced deep-pile foundation ready', 'Private elevator shaft provision', 'Acoustic triple-pane windows']
    }
  ];

  var COMPANIES = [
    {
      id: 'CMP-01', name: 'Apex BuildCorp', initials: 'AB', badgeColor: '#142B46',
      location: 'Austin & Dallas, TX', experienceYears: 18, completedProjects: 142, rating: 4.9, reviewsCount: 96,
      description: 'Full-stack residential engineering firm specializing in high-precision RCC structures, solar-ready builds, and transparent milestone billing.'
    },
    {
      id: 'CMP-02', name: 'Crestline Architects & Builders', initials: 'CA', badgeColor: '#F59E0B',
      location: 'Seattle & Bellevue, WA', experienceYears: 14, completedProjects: 118, rating: 4.8, reviewsCount: 84,
      description: 'Design-build collective delivering minimalist modern homes with BIM cost precision and zero hidden variation orders.'
    },
    {
      id: 'CMP-03', name: 'Vanguard Civil Works', initials: 'VC', badgeColor: '#0F766E',
      location: 'Denver & Boulder, CO', experienceYears: 22, completedProjects: 195, rating: 4.9, reviewsCount: 131,
      description: 'Heavy residential and hillside foundation specialists trusted for soil-calibrated engineering and fast-track site execution.'
    },
    {
      id: 'CMP-04', name: 'UrbanEdge Structures', initials: 'UE', badgeColor: '#1D4ED8',
      location: 'Phoenix & Scottsdale, AZ', experienceYears: 11, completedProjects: 89, rating: 4.7, reviewsCount: 62,
      description: 'High-value residential contractor focused on fast, budget-locked urban duplexes and sustainable concrete builds.'
    }
  ];

  var WORKFLOW_STEPS = [
    { stepNumber: 1, title: 'Browse Designs', description: 'Explore building designs from all construction companies.', icon: 'Compass' },
    { stepNumber: 2, title: 'Upload Site Details', description: 'Submit your site location, photographs and site-related issues.', icon: 'UploadCloud' },
    { stepNumber: 3, title: 'Get Estimation', description: 'Receive construction quotations and budget estimates.', icon: 'Calculator' },
    { stepNumber: 4, title: 'Start Construction', description: 'Select a company and begin your project.', icon: 'Hammer' },
    { stepNumber: 5, title: 'Track Progress', description: 'Monitor construction progress, expenses, materials and documents.', icon: 'Activity' }
  ];

  var SERVICES = [
    { id: 'srv-1', title: 'Building Design Marketplace', description: 'Compare curated residential blueprints from 150+ verified construction companies in one centralized catalog.', icon: 'LayoutGrid' },
    { id: 'srv-2', title: 'Construction Cost Estimation', description: 'Transparent itemized BOQ breakdowns covering steel, cement, finishes, and labor before breaking ground.', icon: 'Calculator' },
    { id: 'srv-3', title: 'Soil Testing Services', description: 'Certified geotechnical bearing-capacity tests performed by shared platform soil testing specialists managed by Super Admin.', icon: 'FlaskConical', badge: 'Shared Platform Pro' },
    { id: 'srv-4', title: 'Site Operator Services', description: 'Independent, Super Admin-dispatched site operators assigned across projects for daily QA checks and field verification.', icon: 'HardHat', badge: 'Shared Platform Pro' },
    { id: 'srv-5', title: 'Project Management', description: 'Live milestone timelines, material logs, photo updates, and document vaults keeping owners and builders aligned.', icon: 'ClipboardCheck' },
    { id: 'srv-6', title: 'Tender Auction', description: 'Publish your site brief and invite competing vetted construction companies to bid transparently for your build.', icon: 'Gavel' }
  ];

  var WHY_ITEMS = [
    { title: 'Multiple Companies in One Platform', description: 'No fragmented broker calls. Compare architectural designs, ratings, and live company portfolios side-by-side.', icon: 'Building2' },
    { title: 'Transparent Cost Estimation', description: 'Eliminate surprise material markups with standardized quotations, milestone-linked payments, and AI cost checks.', icon: 'BadgeDollarSign' },
    { title: 'Easy Construction Tracking', description: 'Track daily progress photos, expenses, material deliveries, and blueprints from any desktop or phone.', icon: 'LineChart' },
    { title: 'Shared Professional Services', description: 'Soil Testing Workers and Site Operators are centrally managed by Super Admin for impartial quality across all projects.', icon: 'Users' }
  ];

  var TESTIMONIALS = [
    {
      name: 'Aarav Mehta', location: 'Austin, TX', projectType: '2,400 sq ft Modern Villa', rating: 5,
      avatar: 'assets/images/avatar-1.svg',
      review: 'Comparing four builders in one place saved us weeks. Uploading our sloped plot photos got us an immediate soil test and three transparent quotations.'
    },
    {
      name: 'Claire Thornton', location: 'Bellevue, WA', projectType: '2,150 sq ft Timber Residence', rating: 5,
      avatar: 'assets/images/avatar-2.svg',
      review: 'Having an independent BUILDX site operator verify slab curing and steel reinforcement gave us total peace of mind while working full-time.'
    },
    {
      name: 'Daniel & Priya Kapoor', location: 'Denver, CO', projectType: '1,650 sq ft Urban Duplex', rating: 5,
      avatar: 'assets/images/avatar-3.svg',
      review: 'The AI budget assistant helped us estimate cement and finishing costs upfront, and we tracked every single milestone inside BUILDX.'
    }
  ];

  var AI_QUESTIONS = [
    'What is the cost of a 1500 sq ft house?',
    'Which building design suits my land?',
    'How much cement is required?',
    'How can I manage my construction budget?'
  ];

  function getAiReply(q) {
    var s = (q || '').toLowerCase();
    if (s.indexOf('1500') !== -1 || s.indexOf('cost') !== -1) {
      return 'For a 1,500 sq ft modern 2-floor home, indicative turnkey construction typically ranges between $195,000–$235,000. Roughly 28% goes to foundation & RCC structure, 24% to finishes, 18% to MEP & plumbing, and 30% to labor & supervision.';
    }
    if (s.indexOf('land') !== -1 || s.indexOf('suit') !== -1 || s.indexOf('plot') !== -1) {
      return 'Matching your land starts with plot width, orientation, and soil bearing capacity. Upload your site location and photos in BUILDX—our shared Soil Testing team can assess slope and drainage and match suitable designs.';
    }
    if (s.indexOf('cement') !== -1) {
      return 'As a thumb rule, RCC residential construction requires ~0.40 to 0.45 bags of cement per sq ft of built-up area. A 1,500 sq ft house typically uses ~600–675 bags (50 kg each) across foundation, columns, beams, slabs, and plastering.';
    }
    if (s.indexOf('budget') !== -1 || s.indexOf('manage') !== -1) {
      return 'Lock a stage-wise Bill of Quantities (BOQ) before starting, keep an 8–10% contingency reserve, tie contractor payments to verified milestones, and use BUILDX Site Operators to audit material deliveries weekly.';
    }
    return 'On BUILDX you can browse 1,000+ designs, upload your plot photos for soil testing and quotations, and monitor stage-wise costs. Try asking about 1500 sq ft house costs, cement quantities, or land suitability!';
  }

  /* 1. Navigation Bar */
  function Navbar(props) {
    var _open = useState(false), mobileOpen = _open[0], setMobileOpen = _open[1];
    var links = [
      { label: 'Home', route: '/' },
      { label: 'Companies', route: '/companies' },
      { label: 'Building Designs', route: '/designs' },
      { label: 'Services', route: '/services' },
      { label: 'About Us', route: '/about' },
      { label: 'Contact', route: '/contact' }
    ];

    function go(r) {
      setMobileOpen(false);
      props.navigate(r);
    }

    return h('header', { className: 'sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md' },
      h('div', { className: 'mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8' },
        h('a', {
          href: '#/',
          onClick: function (e) { e.preventDefault(); go('/'); },
          className: 'flex items-center gap-2.5 group'
        },
          h('div', { className: 'flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B46] text-[#F59E0B] shadow-md transition-transform group-hover:scale-105' },
            h(Icon, { name: 'Building2', className: 'h-5 w-5' })
          ),
          h('div', { className: 'flex flex-col' },
            h('span', { className: 'text-xl font-bold tracking-wider text-[#142B46] leading-none' }, 'BUILDX'),
            h('span', { className: 'text-[10px] font-medium text-slate-500 tracking-wide' }, 'Build Your Dream.')
          )
        ),
        h('nav', { className: 'hidden lg:flex items-center gap-7', 'aria-label': 'Main navigation' },
          links.map(function (it) {
            var active = props.route === it.route;
            return h('a', {
              key: it.route,
              href: '#' + it.route,
              onClick: function (e) { e.preventDefault(); go(it.route); },
              className: 'text-sm font-medium transition-colors ' + (active ? 'text-[#F59E0B] font-semibold' : 'text-slate-600 hover:text-[#142B46]')
            }, it.label);
          })
        ),
        h('div', { className: 'hidden lg:flex items-center gap-3' },
          h('button', {
            type: 'button',
            onClick: function () { go('/login'); },
            className: 'rounded-xl px-4 py-2 text-sm font-semibold text-[#142B46] hover:bg-slate-100 transition-colors'
          }, 'Login'),
          h('button', {
            type: 'button',
            onClick: function () { go('/register'); },
            className: 'rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#142B46] shadow-sm hover:bg-[#D97706] hover:text-white transition-all'
          }, 'Register')
        ),
        h('button', {
          type: 'button',
          onClick: function () { setMobileOpen(!mobileOpen); },
          className: 'inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#142B46] hover:bg-slate-100',
          'aria-label': 'Toggle menu',
          'aria-expanded': mobileOpen
        }, h(Icon, { name: mobileOpen ? 'X' : 'Menu', className: 'h-5 w-5' }))
      ),
      mobileOpen && h('div', { className: 'lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg' },
        h('div', { className: 'flex flex-col gap-2' },
          links.map(function (it) {
            var active = props.route === it.route;
            return h('a', {
              key: it.route,
              href: '#' + it.route,
              onClick: function (e) { e.preventDefault(); go(it.route); },
              className: 'rounded-xl px-3 py-2.5 text-sm font-medium ' + (active ? 'bg-amber-50 text-[#F59E0B] font-semibold' : 'text-slate-700 hover:bg-slate-50')
            }, it.label);
          }),
          h('div', { className: 'mt-2 grid grid-cols-2 gap-3 pt-2 border-t border-slate-100' },
            h('button', { type: 'button', onClick: function () { go('/login'); }, className: 'rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-[#142B46]' }, 'Login'),
            h('button', { type: 'button', onClick: function () { go('/register'); }, className: 'rounded-xl bg-[#F59E0B] py-2.5 text-sm font-semibold text-[#142B46]' }, 'Register')
          )
        )
      )
    );
  }

  /* Reusable Design Card */
  function DesignCard(props) {
    var d = props.design;
    return h('article', { className: 'group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated' },
      h('div', { className: 'relative h-52 overflow-hidden bg-slate-200' },
        h('img', {
          src: d.image, alt: d.name,
          onError: function (e) { e.target.onerror = null; e.target.src = d.fallbackImage; },
          className: 'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
        }),
        h('span', { className: 'absolute top-3 left-3 rounded-full bg-[#142B46]/85 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm' }, d.style),
        h('button', {
          type: 'button',
          onClick: function () { props.onToggleFav(d.id); },
          'aria-label': 'Favorite ' + d.name,
          'aria-pressed': props.isFav,
          className: 'absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all ' +
            (props.isFav ? 'bg-[#F59E0B] text-white shadow-md' : 'bg-white/90 text-slate-600 hover:text-rose-500')
        }, h(Icon, { name: 'Heart', className: 'h-4 w-4', fill: props.isFav ? 'currentColor' : 'none' }))
      ),
      h('div', { className: 'flex flex-1 flex-col p-5' },
        h('div', { className: 'flex items-center gap-1.5 text-xs font-medium text-[#F59E0B]' },
          h(Icon, { name: 'Building2', className: 'h-3.5 w-3.5' }),
          h('span', null, d.companyName)
        ),
        h('h3', { className: 'mt-1 text-base font-bold text-[#142B46]' }, d.name),
        h('div', { className: 'mt-4 grid grid-cols-2 gap-y-2 gap-x-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600' },
          h('div', { className: 'flex items-center gap-1.5' }, h(Icon, { name: 'BedDouble', className: 'h-3.5 w-3.5 text-[#142B46]' }), h('span', null, d.bedrooms + ' Bedrooms')),
          h('div', { className: 'flex items-center gap-1.5' }, h(Icon, { name: 'Bath', className: 'h-3.5 w-3.5 text-[#142B46]' }), h('span', null, d.bathrooms + ' Bathrooms')),
          h('div', { className: 'flex items-center gap-1.5' }, h(Icon, { name: 'Layers', className: 'h-3.5 w-3.5 text-[#142B46]' }), h('span', null, d.floors + (d.floors === 1 ? ' Floor' : ' Floors'))),
          h('div', { className: 'flex items-center gap-1.5' }, h(Icon, { name: 'Maximize2', className: 'h-3.5 w-3.5 text-[#142B46]' }), h('span', null, d.areaSqFt.toLocaleString() + ' sq ft'))
        ),
        h('div', { className: 'mt-auto flex items-center justify-between pt-4' },
          h('div', null,
            h('div', { className: 'text-[11px] font-medium text-slate-500' }, 'Indicative Est. Price'),
            h('div', { className: 'text-lg font-bold text-[#142B46]' }, d.estimatedPrice)
          ),
          h('button', {
            type: 'button',
            onClick: function () { props.onViewDetails(d); },
            className: 'rounded-xl bg-[#142B46] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F59E0B] hover:text-[#142B46] transition-colors'
          }, 'View Details')
        )
      )
    );
  }

  /* Reusable Company Card */
  function CompanyCard(props) {
    var c = props.company;
    return h('article', { className: 'flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated' },
      h('div', { className: 'flex items-start justify-between gap-4' },
        h('div', { className: 'flex items-center gap-3.5' },
          h('div', { className: 'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white shadow-md', style: { backgroundColor: c.badgeColor } }, c.initials),
          h('div', null,
            h('div', { className: 'flex items-center gap-1.5' },
              h('h3', { className: 'text-base font-bold text-[#142B46]' }, c.name),
              h(Icon, { name: 'CheckCircle2', className: 'h-4 w-4 text-emerald-500 shrink-0' })
            ),
            h('div', { className: 'mt-1 flex items-center gap-1 text-xs text-slate-500' },
              h(Icon, { name: 'MapPin', className: 'h-3.5 w-3.5 text-[#F59E0B]' }),
              h('span', null, c.location)
            )
          )
        ),
        h('div', { className: 'flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-[#142B46]' },
          h(Icon, { name: 'Star', className: 'h-3.5 w-3.5 text-[#F59E0B]', fill: '#F59E0B' }),
          h('span', null, c.rating.toFixed(1))
        )
      ),
      h('p', { className: 'mt-4 text-xs leading-relaxed text-slate-600' }, c.description),
      h('div', { className: 'mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5' },
        h('div', null,
          h('div', { className: 'text-[11px] text-slate-500' }, 'Experience'),
          h('div', { className: 'mt-0.5 flex items-center gap-1.5 text-sm font-bold text-[#142B46]' },
            h(Icon, { name: 'Award', className: 'h-4 w-4 text-[#F59E0B]' }),
            h('span', null, c.experienceYears + ' Years')
          )
        ),
        h('div', null,
          h('div', { className: 'text-[11px] text-slate-500' }, 'Completed Projects'),
          h('div', { className: 'mt-0.5 text-sm font-bold text-[#142B46]' }, c.completedProjects + '+ Homes')
        )
      ),
      h('button', {
        type: 'button',
        onClick: function () { props.onViewProfile(c); },
        className: 'mt-5 w-full rounded-xl border border-[#142B46]/15 bg-white py-2.5 text-sm font-semibold text-[#142B46] hover:bg-[#142B46] hover:text-white transition-colors'
      }, 'View Profile')
    );
  }

  /* PAGE 1: HOME PAGE (Sections 2 through 12 in exact order) */
  function HomePage(props) {
    var _d = useState(null), selDesign = _d[0], setSelDesign = _d[1];
    var _c = useState(null), selCompany = _c[0], setSelCompany = _c[1];

    return h('main', { className: 'bg-slate-50' },
      /* 2. Hero Section */
      h('section', { className: 'relative overflow-hidden bg-[#142B46] text-white' },
        h('img', {
          src: HERO_MEDIA.residentialHero, alt: 'Modern residential building',
          onError: function (e) { e.target.onerror = null; e.target.src = HERO_MEDIA.fallbackHero; },
          className: 'absolute inset-0 h-full w-full object-cover opacity-40'
        }),
        h('div', { className: 'absolute inset-0 bg-gradient-to-r from-[#142B46] via-[#142B46]/90 to-[#142B46]/55' }),
        h('div', { className: 'relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8' },
          h('div', { className: 'grid grid-cols-1 items-center gap-12 lg:grid-cols-12' },
            h('div', { className: 'lg:col-span-7 space-y-6 animate-fade-in-up' },
              h('div', { className: 'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-amber-300 backdrop-blur-md' },
                h(Icon, { name: 'CheckCircle2', className: 'h-3.5 w-3.5 text-[#F59E0B]' }),
                h('span', null, 'Everything You Need to Build Smarter.')
              ),
              h('h1', { className: 'text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.2rem] lg:leading-[1.15]' },
                'Build Your Dream Home With Trusted Construction Companies'
              ),
              h('p', { className: 'max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg' },
                'Explore stunning building designs, compare construction companies, calculate your construction budget and manage your entire building journey in one platform.'
              ),
              h('div', { className: 'flex flex-wrap items-center gap-4 pt-2' },
                h('button', {
                  type: 'button',
                  onClick: function () { props.navigate('/designs'); },
                  className: 'inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#142B46] shadow-lg hover:bg-[#D97706] hover:text-white transition-all'
                }, h(Icon, { name: 'Compass', className: 'h-4 w-4' }), h('span', null, 'Explore Designs'), h(Icon, { name: 'ArrowRight', className: 'h-4 w-4' })),
                h('button', {
                  type: 'button',
                  onClick: function () { props.navigate('/companies'); },
                  className: 'inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all'
                }, h(Icon, { name: 'Building2', className: 'h-4 w-4 text-[#F59E0B]' }), h('span', null, 'Find Companies'))
              )
            ),
            h('div', { className: 'lg:col-span-5 hidden lg:block' },
              h('div', { className: 'overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-3 backdrop-blur-md shadow-2xl' },
                h('div', { className: 'relative h-72 overflow-hidden rounded-2xl' },
                  h('img', {
                    src: HERO_MEDIA.residentialHero, alt: 'Modern villa showcase',
                    onError: function (e) { e.target.onerror = null; e.target.src = HERO_MEDIA.fallbackHero; },
                    className: 'h-full w-full object-cover'
                  }),
                  h('div', { className: 'absolute bottom-3 left-3 right-3 rounded-xl bg-[#142B46]/90 p-3.5 backdrop-blur-md border border-white/15' },
                    h('div', { className: 'flex items-center justify-between text-xs text-amber-300 font-semibold' },
                      h('span', null, 'Centralized Marketplace'),
                      h('span', null, '150+ Builders')
                    ),
                    h('p', { className: 'mt-1 text-sm font-semibold text-white' }, 'Build Your Dream. We Manage The Rest.')
                  )
                )
              )
            )
          )
        )
      ),

      /* 3. Statistics Section */
      h('section', { className: 'relative z-10 -mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8' },
        h('div', { className: 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4' },
          STATS.map(function (st) {
            return h('div', { key: st.label, className: 'flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-transform hover:-translate-y-1' },
              h('div', { className: 'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#F59E0B]' },
                h(Icon, { name: st.icon, className: 'h-6 w-6' })
              ),
              h('div', null,
                h('div', { className: 'text-2xl font-bold text-[#142B46]' }, st.value),
                h('div', { className: 'text-sm font-semibold text-slate-800' }, st.label),
                h('div', { className: 'text-xs text-slate-500 mt-0.5' }, st.detail)
              )
            );
          })
        )
      ),

      /* 4. Featured Building Designs */
      h('section', { className: 'mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8' },
        h('div', { className: 'flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10' },
          h('div', null,
            h('span', { className: 'text-xs font-semibold uppercase tracking-widest text-[#F59E0B]' }, 'Centralized Design Marketplace'),
            h('h2', { className: 'mt-2 text-3xl font-bold text-[#142B46]' }, 'Discover Your Dream Home'),
            h('p', { className: 'mt-2 max-w-2xl text-sm text-slate-600' }, 'Explore building designs from multiple construction companies, all in one place.')
          ),
          h('button', {
            type: 'button',
            onClick: function () { props.navigate('/designs'); },
            className: 'inline-flex items-center gap-2 self-start md:self-auto rounded-xl bg-[#142B46] px-5 py-3 text-sm font-semibold text-white hover:bg-[#F59E0B] hover:text-[#142B46] transition-colors'
          }, h('span', null, 'View All Designs'), h(Icon, { name: 'ArrowRight', className: 'h-4 w-4' }))
        ),
        h('div', { className: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4' },
          DESIGNS.slice(0, 4).map(function (d) {
            return h(DesignCard, {
              key: d.id, design: d,
              isFav: props.favorites.indexOf(d.id) !== -1,
              onToggleFav: props.onToggleFav,
              onViewDetails: setSelDesign
            });
          })
        )
      ),

      /* 5. Construction Companies */
      h('section', { className: 'bg-white border-y border-slate-200/70 py-20' },
        h('div', { className: 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8' },
          h('div', { className: 'flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10' },
            h('div', null,
              h('span', { className: 'text-xs font-semibold uppercase tracking-widest text-[#F59E0B]' }, 'Verified Builders'),
              h('h2', { className: 'mt-2 text-3xl font-bold text-[#142B46]' }, 'Find the Right Construction Partner'),
              h('p', { className: 'mt-2 text-sm text-slate-600' }, 'Compare verified experience, completed homes, and homeowner ratings across approved companies.')
            ),
            h('button', {
              type: 'button',
              onClick: function () { props.navigate('/companies'); },
              className: 'inline-flex items-center gap-2 self-start md:self-auto rounded-xl border border-[#142B46]/20 px-5 py-3 text-sm font-semibold text-[#142B46] hover:bg-[#142B46] hover:text-white transition-colors'
            }, h('span', null, 'Explore All Companies'), h(Icon, { name: 'ArrowRight', className: 'h-4 w-4' }))
          ),
          h('div', { className: 'grid grid-cols-1 gap-6 md:grid-cols-3' },
            COMPANIES.slice(0, 3).map(function (c) {
              return h(CompanyCard, { key: c.id, company: c, onViewProfile: setSelCompany });
            })
          )
        )
      ),

      /* 6. How BUILDX Works */
      h('section', { className: 'mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8' },
        h('div', { className: 'text-center max-w-2xl mx-auto mb-14' },
          h('span', { className: 'text-xs font-semibold uppercase tracking-widest text-[#F59E0B]' }, 'Simple 5-Step Journey'),
          h('h2', { className: 'mt-2 text-3xl font-bold text-[#142B46]' }, 'How BUILDX Works'),
          h('p', { className: 'mt-2 text-sm text-slate-600' }, 'From exploring multi-company architectural designs to tracking every milestone and expense on site.')
        ),
        h('div', { className: 'relative grid grid-cols-1 gap-6 md:grid-cols-5' },
          h('div', { className: 'hidden md:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-slate-200', 'aria-hidden': 'true' }),
          WORKFLOW_STEPS.map(function (st) {
            return h('div', { key: st.stepNumber, className: 'relative flex flex-col items-center text-center rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft hover:-translate-y-1 transition-transform' },
              h('div', { className: 'relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#142B46] text-[#F59E0B] shadow-md' },
                h(Icon, { name: st.icon, className: 'h-6 w-6' }),
                h('span', { className: 'absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#F59E0B] text-xs font-bold text-[#142B46]' }, st.stepNumber)
              ),
              h('h3', { className: 'mt-4 text-sm font-bold text-[#142B46]' }, 'Step ' + st.stepNumber + ': ' + st.title),
              h('p', { className: 'mt-2 text-xs leading-relaxed text-slate-600' }, st.description)
            );
          })
        )
      ),

      /* 7. Our Services */
      h('section', { className: 'bg-white border-y border-slate-200/70 py-20' },
        h('div', { className: 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8' },
          h('div', { className: 'flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10' },
            h('div', null,
              h('span', { className: 'text-xs font-semibold uppercase tracking-widest text-[#F59E0B]' }, 'End-to-End Platform Capabilities'),
              h('h2', { className: 'mt-2 text-3xl font-bold text-[#142B46]' }, 'Our Services'),
              h('p', { className: 'mt-2 max-w-2xl text-sm text-slate-600' }, 'Everything homeowners and builders need—from design selection and tender auctions to shared engineering professionals.')
            ),
            h('div', { className: 'inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-[#142B46]' },
              h(Icon, { name: 'ShieldCheck', className: 'h-4 w-4 text-[#F59E0B] shrink-0' }),
              h('span', null, 'Soil Testing & Site Operators are shared pros centrally managed by Super Admin.')
            )
          ),
          h('div', { className: 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3' },
            SERVICES.map(function (srv) {
              return h('article', { key: srv.id, className: 'flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-soft transition-all hover:-translate-y-1 hover:bg-white hover:shadow-elevated' },
                h('div', { className: 'flex items-start justify-between gap-3' },
                  h('div', { className: 'flex h-12 w-12 items-center justify-center rounded-xl bg-[#142B46] text-[#F59E0B]' },
                    h(Icon, { name: srv.icon, className: 'h-6 w-6' })
                  ),
                  srv.badge && h('span', { className: 'rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-[#142B46]' }, srv.badge)
                ),
                h('h3', { className: 'mt-5 text-lg font-bold text-[#142B46]' }, srv.title),
                h('p', { className: 'mt-2 flex-1 text-sm leading-relaxed text-slate-600' }, srv.description),
                h('button', {
                  type: 'button',
                  onClick: function () { props.navigate('/services'); },
                  className: 'mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F59E0B] hover:text-[#142B46] transition-colors'
                }, h('span', null, 'Learn More'), h(Icon, { name: 'ArrowRight', className: 'h-4 w-4' }))
              );
            })
          )
        )
      ),

      /* 8. Upload Your Site Section */
      h('section', { className: 'mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8' },
        h('div', { className: 'overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-elevated' },
          h('div', { className: 'grid grid-cols-1 lg:grid-cols-12' },
            h('div', { className: 'relative min-h-[280px] lg:col-span-6 bg-[#142B46]' },
              h('img', {
                src: HERO_MEDIA.constructionSite, alt: 'Construction site',
                onError: function (e) { e.target.onerror = null; e.target.src = HERO_MEDIA.fallbackSite; },
                className: 'h-full w-full object-cover'
              }),
              h('div', { className: 'absolute bottom-4 left-4 right-4 flex flex-wrap gap-2' },
                h('span', { className: 'inline-flex items-center gap-1.5 rounded-full bg-[#142B46]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md' },
                  h(Icon, { name: 'MapPin', className: 'h-3.5 w-3.5 text-[#F59E0B]' }), ' GPS Plot Pinning'
                ),
                h('span', { className: 'inline-flex items-center gap-1.5 rounded-full bg-[#142B46]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md' },
                  h(Icon, { name: 'Camera', className: 'h-3.5 w-3.5 text-[#F59E0B]' }), ' Site Photo & Issue Upload'
                )
              )
            ),
            h('div', { className: 'flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 space-y-5' },
              h('span', { className: 'text-xs font-semibold uppercase tracking-widest text-[#F59E0B]' }, 'Site Submission & Quotations'),
              h('h2', { className: 'text-3xl font-bold text-[#142B46] leading-tight' }, "Your Land. Your Dream. Let's Build It."),
              h('p', { className: 'text-sm sm:text-base leading-relaxed text-slate-600' },
                'Share your construction site location, upload photographs and report land-related problems. Connect with suitable construction companies.'
              ),
              h('div', { className: 'pt-2' },
                h('button', {
                  type: 'button',
                  onClick: function () { props.navigate('/upload-site'); },
                  className: 'inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#142B46] shadow-md hover:bg-[#D97706] hover:text-white transition-all'
                }, h(Icon, { name: 'UploadCloud', className: 'h-4 w-4' }), h('span', null, 'Upload Your Site'))
              )
            )
          )
        )
      ),

      /* 9. AI Assistant Section */
      h('section', { className: 'bg-slate-100/80 border-y border-slate-200/70 py-20' },
        h('div', { className: 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8' },
          h('div', { className: 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12' },
            h('div', { className: 'lg:col-span-6 space-y-5' },
              h('div', { className: 'inline-flex items-center gap-2 rounded-full bg-[#142B46] px-3.5 py-1.5 text-xs font-semibold text-[#F59E0B]' },
                h(Icon, { name: 'Sparkles', className: 'h-3.5 w-3.5' }),
                h('span', null, 'AI Construction Advisor')
              ),
              h('h2', { className: 'text-3xl font-bold text-[#142B46]' }, 'Your Smart Construction Assistant'),
              h('p', { className: 'text-sm sm:text-base leading-relaxed text-slate-600' },
                'Get instant guidance about building designs, construction costs, materials, budgeting and construction processes.'
              ),
              h('button', {
                type: 'button',
                onClick: function () { props.navigate('/ai-assistant'); },
                className: 'inline-flex items-center gap-2 rounded-xl bg-[#142B46] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#F59E0B] hover:text-[#142B46] transition-all'
              }, h(Icon, { name: 'Bot', className: 'h-4 w-4' }), h('span', null, 'Chat With AI'))
            ),
            h('div', { className: 'lg:col-span-6' },
              h('div', { className: 'rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-soft space-y-3' },
                h('div', { className: 'text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2' }, 'Try asking BUILDX AI'),
                AI_QUESTIONS.map(function (q) {
                  return h('button', {
                    key: q,
                    type: 'button',
                    onClick: function () { props.navigate('/ai-assistant', q); },
                    className: 'flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-sm font-medium text-[#142B46] hover:border-[#F59E0B] hover:bg-amber-50/70 transition-all'
                  }, h('span', null, q), h(Icon, { name: 'MessageCircle', className: 'h-4 w-4 shrink-0 text-[#F59E0B]' }));
                })
              )
            )
          )
        )
      ),

      /* 10. Why Choose BUILDX */
      h('section', { className: 'mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8' },
        h('div', { className: 'text-center max-w-2xl mx-auto mb-12' },
          h('span', { className: 'text-xs font-semibold uppercase tracking-widest text-[#F59E0B]' }, 'Built For Modern Homebuilding'),
          h('h2', { className: 'mt-2 text-3xl font-bold text-[#142B46]' }, 'Why Choose BUILDX')
        ),
        h('div', { className: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4' },
          WHY_ITEMS.map(function (item) {
            return h('article', { key: item.title, className: 'rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft hover:-translate-y-1 transition-all' },
              h('div', { className: 'flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-[#F59E0B]' },
                h(Icon, { name: item.icon, className: 'h-6 w-6' })
              ),
              h('h3', { className: 'mt-4 text-base font-bold text-[#142B46]' }, item.title),
              h('p', { className: 'mt-2 text-xs leading-relaxed text-slate-600' }, item.description)
            );
          })
        )
      ),

      /* 11. Customer Testimonials */
      h('section', { className: 'bg-white border-t border-slate-200/70 py-20' },
        h('div', { className: 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8' },
          h('div', { className: 'text-center max-w-2xl mx-auto mb-12' },
            h('span', { className: 'text-xs font-semibold uppercase tracking-widest text-[#F59E0B]' }, 'Homeowner Stories'),
            h('h2', { className: 'mt-2 text-3xl font-bold text-[#142B46]' }, 'Trusted by Families & Builders')
          ),
          h('div', { className: 'grid grid-cols-1 gap-6 md:grid-cols-3' },
            TESTIMONIALS.map(function (t) {
              return h('article', { key: t.name, className: 'flex flex-col rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-soft' },
                h('div', { className: 'flex items-center gap-1 text-[#F59E0B]' },
                  [1, 2, 3, 4, 5].map(function (n) { return h(Icon, { key: n, name: 'Star', className: 'h-4 w-4', fill: '#F59E0B' }); })
                ),
                h('p', { className: 'mt-4 flex-1 text-sm leading-relaxed text-slate-700' }, '“' + t.review + '”'),
                h('div', { className: 'mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-4' },
                  h('img', {
                    src: t.avatar, alt: t.name,
                    onError: function (e) { e.target.onerror = null; e.target.src = HERO_MEDIA.fallbackHero; },
                    className: 'h-11 w-11 rounded-full object-cover border border-slate-200'
                  }),
                  h('div', null,
                    h('div', { className: 'text-sm font-bold text-[#142B46]' }, t.name),
                    h('div', { className: 'text-xs text-slate-500' }, t.projectType + ' • ' + t.location)
                  )
                )
              );
            })
          )
        )
      ),

      /* 12. Final Call To Action */
      h('section', { className: 'w-full bg-[#142B46] py-20 text-white' },
        h('div', { className: 'mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8 space-y-6' },
          h('h2', { className: 'text-3xl font-bold sm:text-4xl' }, 'Ready to Build Your Dream Home?'),
          h('p', { className: 'mx-auto max-w-2xl text-base text-slate-300' }, 'Join BUILDX and experience a smarter way to plan, manage and build.'),
          h('div', { className: 'flex flex-wrap items-center justify-center gap-4 pt-2' },
            h('button', {
              type: 'button',
              onClick: function () { props.navigate('/register'); },
              className: 'inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-[#142B46] shadow-lg hover:bg-[#D97706] hover:text-white transition-all'
            }, h('span', null, 'Get Started'), h(Icon, { name: 'ArrowRight', className: 'h-4 w-4' })),
            h('button', {
              type: 'button',
              onClick: function () { props.navigate('/designs'); },
              className: 'inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-all'
            }, h(Icon, { name: 'Compass', className: 'h-4 w-4 text-[#F59E0B]' }), h('span', null, 'Browse Designs'))
          )
        )
      ),

      /* Modals */
      selDesign && h('div', { className: 'fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm', onClick: function () { setSelDesign(null); } },
        h('div', { role: 'dialog', 'aria-modal': 'true', 'aria-label': selDesign.name, className: 'w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-fade-in-up', onClick: function (e) { e.stopPropagation(); } },
          h('div', { className: 'relative h-64 bg-slate-200' },
            h('img', { src: selDesign.image, alt: selDesign.name, className: 'h-full w-full object-cover' }),
            h('button', { type: 'button', 'aria-label': 'Close design modal', onClick: function () { setSelDesign(null); }, className: 'absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#142B46] shadow-md' }, h(Icon, { name: 'X', className: 'h-5 w-5' }))
          ),
          h('div', { className: 'p-6 sm:p-8 space-y-5' },
            h('div', null,
              h('div', { className: 'text-xs font-semibold text-[#F59E0B] flex items-center gap-1.5' }, h(Icon, { name: 'Building2', className: 'h-4 w-4' }), h('span', null, 'Designed by ' + selDesign.companyName)),
              h('h3', { className: 'mt-1 text-2xl font-bold text-[#142B46]' }, selDesign.name),
              h('p', { className: 'mt-2 text-sm text-slate-600' }, selDesign.summary)
            ),
            h('div', { className: 'flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-5' },
              h('div', null, h('div', { className: 'text-xs text-slate-500' }, 'Indicative Estimated Build Cost'), h('div', { className: 'text-2xl font-bold text-[#142B46]' }, selDesign.estimatedPrice)),
              h('button', { type: 'button', onClick: function () { setSelDesign(null); props.navigate('/upload-site'); }, className: 'rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#142B46]' }, 'Request Quotation for My Site')
            )
          )
        )
      ),

      selCompany && h('div', { className: 'fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm', onClick: function () { setSelCompany(null); } },
        h('div', { role: 'dialog', 'aria-modal': 'true', 'aria-label': selCompany.name, className: 'w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl animate-fade-in-up', onClick: function (e) { e.stopPropagation(); } },
          h('div', { className: 'flex items-start justify-between' },
            h('div', { className: 'flex items-center gap-4' },
              h('div', { className: 'flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-md', style: { backgroundColor: selCompany.badgeColor } }, selCompany.initials),
              h('div', null, h('h3', { className: 'text-xl font-bold text-[#142B46]' }, selCompany.name), h('p', { className: 'text-xs text-slate-500 mt-1' }, selCompany.location))
            ),
            h('button', { type: 'button', 'aria-label': 'Close company modal', onClick: function () { setSelCompany(null); }, className: 'rounded-lg p-1.5 text-slate-400 hover:bg-slate-100' }, h(Icon, { name: 'X', className: 'h-5 w-5' }))
          ),
          h('p', { className: 'mt-5 text-sm leading-relaxed text-slate-600' }, selCompany.description),
          h('div', { className: 'mt-6 flex justify-end gap-3' },
            h('button', { type: 'button', onClick: function () { setSelCompany(null); props.navigate('/designs'); }, className: 'rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#142B46]' }, 'Browse Designs'),
            h('button', { type: 'button', onClick: function () { setSelCompany(null); props.navigate('/upload-site'); }, className: 'rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#142B46]' }, 'Request Quote')
          )
        )
      )
    );
  }

  /* Secondary Functional Routes */
  function DesignsPage(props) {
    var _q = useState(''), query = _q[0], setQuery = _q[1];
    var _f = useState('all'), floors = _f[0], setFloors = _f[1];
    var _s = useState(null), selDesign = _s[0], setSelDesign = _s[1];
    var filtered = useMemo(function () {
      var q = query.toLowerCase().trim();
      return DESIGNS.filter(function (d) {
        var matchQ = !q || d.name.toLowerCase().indexOf(q) !== -1 || d.companyName.toLowerCase().indexOf(q) !== -1;
        var matchF = floors === 'all' || String(d.floors) === floors;
        return matchQ && matchF;
      });
    }, [query, floors]);

    return h('main', { className: 'mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 min-h-[75vh]' },
      h('h1', { className: 'text-3xl font-bold text-[#142B46]' }, 'Building Designs Marketplace'),
      h('p', { className: 'mt-2 text-sm text-slate-600 mb-6' }, 'Browse approved architectural designs from all construction companies in one centralized marketplace.'),
      h('div', { className: 'mb-8 flex flex-col sm:flex-row gap-4 justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-soft' },
        h('input', { type: 'search', value: query, onChange: function (e) { setQuery(e.target.value); }, placeholder: 'Search design or company...', className: 'flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]' }),
        h('div', { className: 'flex gap-2' },
          ['all', '1', '2', '3'].map(function (fl) {
            return h('button', {
              key: fl, type: 'button', onClick: function () { setFloors(fl); },
              className: 'rounded-xl px-3.5 py-2 text-xs font-semibold ' + (floors === fl ? 'bg-[#142B46] text-white' : 'bg-slate-100 text-slate-600')
            }, fl === 'all' ? 'All Floors' : fl + ' Floor(s)');
          })
        )
      ),
      h('div', { className: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3' },
        filtered.map(function (d) {
          return h(DesignCard, { key: d.id, design: d, isFav: props.favorites.indexOf(d.id) !== -1, onToggleFav: props.onToggleFav, onViewDetails: setSelDesign });
        })
      ),
      selDesign && h('div', { className: 'fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4', onClick: function () { setSelDesign(null); } },
        h('div', { className: 'w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl', onClick: function (e) { e.stopPropagation(); } },
          h('h3', { className: 'text-xl font-bold text-[#142B46]' }, selDesign.name),
          h('p', { className: 'mt-2 text-sm text-slate-600' }, selDesign.summary),
          h('div', { className: 'mt-4 flex justify-end gap-3' },
            h('button', { type: 'button', onClick: function () { setSelDesign(null); }, className: 'rounded-xl border px-4 py-2 text-sm' }, 'Close'),
            h('button', { type: 'button', onClick: function () { setSelDesign(null); props.navigate('/upload-site'); }, className: 'rounded-xl bg-[#F59E0B] px-4 py-2 text-sm font-semibold text-[#142B46]' }, 'Request Quote')
          )
        )
      )
    );
  }

  function CompaniesPage(props) {
    var _q = useState(''), query = _q[0], setQuery = _q[1];
    var filtered = COMPANIES.filter(function (c) {
      var q = query.toLowerCase().trim();
      return !q || c.name.toLowerCase().indexOf(q) !== -1 || c.location.toLowerCase().indexOf(q) !== -1;
    });
    return h('main', { className: 'mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 min-h-[75vh]' },
      h('div', { className: 'flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8' },
        h('div', null,
          h('h1', { className: 'text-3xl font-bold text-[#142B46]' }, 'Approved Construction Companies'),
          h('p', { className: 'mt-2 text-sm text-slate-600' }, 'Verified builders ready to quote and construct your project.')
        ),
        h('input', { type: 'search', value: query, onChange: function (e) { setQuery(e.target.value); }, placeholder: 'Search builder or city...', className: 'w-full md:w-72 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]' })
      ),
      h('div', { className: 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3' },
        filtered.map(function (c) {
          return h(CompanyCard, { key: c.id, company: c, onViewProfile: function () { props.navigate('/upload-site'); } });
        })
      )
    );
  }

  function UploadSitePage() {
    var _sub = useState(false), submitted = _sub[0], setSubmitted = _sub[1];
    var _loc = useState(''), location = _loc[0], setLocation = _loc[1];
    return h('main', { className: 'mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 min-h-[75vh]' },
      h('h1', { className: 'text-3xl font-bold text-[#142B46]' }, 'Upload Your Construction Site'),
      h('p', { className: 'mt-2 text-sm text-slate-600 mb-6' }, 'Share plot location, photos, and site issues to receive quotations and Super Admin soil testing support.'),
      submitted
        ? h('div', { className: 'rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-soft space-y-3' },
            h(Icon, { name: 'CheckCircle2', className: 'mx-auto h-12 w-12 text-emerald-500' }),
            h('h2', { className: 'text-xl font-bold text-[#142B46]' }, 'Site Details Submitted!'),
            h('p', { className: 'text-sm text-slate-600' }, 'Matching BUILDX builders in ' + (location || 'your area') + ' will respond with quotations.'),
            h('button', { type: 'button', onClick: function () { setSubmitted(false); }, className: 'rounded-xl bg-[#142B46] px-5 py-2.5 text-sm font-semibold text-white' }, 'Submit Another')
          )
        : h('form', { onSubmit: function (e) { e.preventDefault(); setSubmitted(true); }, className: 'rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-soft space-y-4' },
            h('input', { required: true, value: location, onChange: function (e) { setLocation(e.target.value); }, placeholder: 'Site Location / City (e.g., Austin, TX)', className: 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]' }),
            h('input', { required: true, type: 'number', defaultValue: '2400', placeholder: 'Plot Area (sq ft)', className: 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]' }),
            h('textarea', { rows: 3, placeholder: 'Describe land slope, drainage, road access, or soil testing needs...', className: 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]' }),
            h('button', { type: 'submit', className: 'w-full rounded-xl bg-[#F59E0B] py-3 text-sm font-semibold text-[#142B46]' }, 'Submit Site & Request Quotations')
          )
    );
  }

  function AiAssistantPage(props) {
    var _msgs = useState(function () {
      var list = [{ id: '1', sender: 'bot', text: 'Hello! Welcome to BUILDX. How can I help you with your construction project?' }];
      if (props.initialQuestion) {
        list.push({ id: '2', sender: 'user', text: props.initialQuestion }, { id: '3', sender: 'bot', text: getAiReply(props.initialQuestion) });
      }
      return list;
    }), msgs = _msgs[0], setMsgs = _msgs[1];
    var _inp = useState(''), inp = _inp[0], setInp = _inp[1];

    function ask(q) {
      var t = (q || '').trim();
      if (!t) return;
      setMsgs(function (prev) {
        return prev.concat([{ id: 'u-' + Date.now(), sender: 'user', text: t }, { id: 'b-' + (Date.now() + 1), sender: 'bot', text: getAiReply(t) }]);
      });
      setInp('');
    }

    return h('main', { className: 'mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 min-h-[75vh]' },
      h('h1', { className: 'text-3xl font-bold text-[#142B46] mb-2' }, 'Your Smart Construction Assistant'),
      h('p', { className: 'text-sm text-slate-600 mb-6' }, 'Get instant guidance about building designs, construction costs, materials, and budgeting.'),
      h('div', { className: 'flex flex-wrap gap-2 mb-4' },
        AI_QUESTIONS.map(function (q) {
          return h('button', { key: q, type: 'button', onClick: function () { ask(q); }, className: 'rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-medium text-[#142B46] hover:bg-[#F59E0B] hover:text-white' }, q);
        })
      ),
      h('div', { className: 'rounded-3xl border border-slate-200 bg-white shadow-soft overflow-hidden' },
        h('div', { className: 'h-80 overflow-y-auto bg-slate-50 p-5 space-y-3' },
          msgs.map(function (m) {
            return h('div', { key: m.id, className: 'flex ' + (m.sender === 'user' ? 'justify-end' : 'justify-start') },
              h('div', { className: 'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ' + (m.sender === 'user' ? 'bg-[#142B46] text-white' : 'bg-white border border-slate-200 text-slate-700') }, m.text)
            );
          })
        ),
        h('form', { onSubmit: function (e) { e.preventDefault(); ask(inp); }, className: 'flex gap-2 border-t border-slate-200 p-4' },
          h('input', { value: inp, onChange: function (e) { setInp(e.target.value); }, placeholder: 'Ask your construction question...', className: 'flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#F59E0B]' }),
          h('button', { type: 'submit', className: 'rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#142B46]' }, 'Send')
        )
      )
    );
  }

  function AuthPage(props) {
    var _done = useState(false), done = _done[0], setDone = _done[1];
    return h('main', { className: 'mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12' },
      h('div', { className: 'w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-elevated' },
        h('h1', { className: 'text-2xl font-bold text-[#142B46]' }, props.mode === 'login' ? 'Welcome back to BUILDX' : 'Create Your BUILDX Account'),
        h('p', { className: 'mt-1 text-xs text-slate-500 mb-6' }, 'Build Your Dream. We Manage The Rest.'),
        done
          ? h('div', { className: 'text-center space-y-4' },
              h(Icon, { name: 'CheckCircle2', className: 'mx-auto h-12 w-12 text-emerald-500' }),
              h('p', { className: 'text-sm font-semibold' }, props.mode === 'login' ? 'Signed in (Demo Mode)' : 'Account registered (Demo Mode)'),
              h('button', { type: 'button', onClick: function () { props.navigate('/'); }, className: 'w-full rounded-xl bg-[#F59E0B] py-3 text-sm font-semibold text-[#142B46]' }, 'Go to Home')
            )
          : h('form', { onSubmit: function (e) { e.preventDefault(); setDone(true); }, className: 'space-y-4' },
              props.mode === 'register' && h('input', { required: true, placeholder: 'Full Name / Company Name', className: 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm' }),
              h('input', { required: true, type: 'email', placeholder: 'Email Address', className: 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm' }),
              h('input', { required: true, type: 'password', placeholder: 'Password', className: 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm' }),
              h('button', { type: 'submit', className: 'w-full rounded-xl bg-[#F59E0B] py-3 text-sm font-semibold text-[#142B46]' }, props.mode === 'login' ? 'Login' : 'Register')
            )
      )
    );
  }

  function PlaceholderPage(props) {
    return h('main', { className: 'mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 min-h-[70vh] space-y-4' },
      h('span', { className: 'text-xs font-semibold uppercase tracking-widest text-[#F59E0B]' }, 'BUILDX Platform'),
      h('h1', { className: 'text-3xl font-bold text-[#142B46]' }, props.title),
      h('p', { className: 'text-sm leading-relaxed text-slate-600' }, props.body)
    );
  }

  /* 13. Footer */
  function Footer(props) {
    return h('footer', { className: 'bg-[#0D1E33] text-slate-300 border-t border-white/10' },
      h('div', { className: 'mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8' },
        h('div', { className: 'grid grid-cols-1 gap-10 md:grid-cols-4' },
          h('div', { className: 'space-y-4' },
            h('div', { className: 'flex items-center gap-2.5' },
              h('div', { className: 'flex h-10 w-10 items-center justify-center rounded-xl bg-[#F59E0B] text-[#142B46]' }, h(Icon, { name: 'Building2', className: 'h-5 w-5' })),
              h('span', { className: 'text-xl font-bold tracking-wider text-white' }, 'BUILDX')
            ),
            h('p', { className: 'text-sm font-medium text-amber-400' }, 'Build Your Dream. We Manage The Rest.'),
            h('div', { className: 'flex items-center gap-3 pt-1' },
              ['Linkedin', 'Twitter', 'Instagram', 'Facebook'].map(function (s) {
                return h('a', { key: s, href: '#/', onClick: function (e) { e.preventDefault(); }, 'aria-label': s, className: 'flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-[#F59E0B] hover:text-[#142B46] transition-colors' },
                  h(Icon, { name: s, className: 'h-4 w-4' })
                );
              })
            )
          ),
          h('div', null,
            h('h4', { className: 'text-sm font-semibold uppercase tracking-wider text-white mb-4' }, 'Quick Links'),
            h('ul', { className: 'space-y-2.5 text-sm' },
              [['Home', '/'], ['Companies', '/companies'], ['Building Designs', '/designs'], ['Services', '/services']].map(function (l) {
                return h('li', { key: l[1] }, h('a', { href: '#' + l[1], onClick: function (e) { e.preventDefault(); props.navigate(l[1]); }, className: 'hover:text-[#F59E0B]' }, l[0]));
              })
            )
          ),
          h('div', null,
            h('h4', { className: 'text-sm font-semibold uppercase tracking-wider text-white mb-4' }, 'Platform'),
            h('ul', { className: 'space-y-2.5 text-sm' },
              [['About Us', '/about'], ['Contact', '/contact'], ['Upload Your Site', '/upload-site'], ['Chat With AI', '/ai-assistant']].map(function (l) {
                return h('li', { key: l[1] }, h('a', { href: '#' + l[1], onClick: function (e) { e.preventDefault(); props.navigate(l[1]); }, className: 'hover:text-[#F59E0B]' }, l[0]));
              })
            )
          ),
          h('div', null,
            h('h4', { className: 'text-sm font-semibold uppercase tracking-wider text-white mb-4' }, 'Legal'),
            h('ul', { className: 'space-y-2.5 text-sm' },
              h('li', null, h('a', { href: '#/privacy', onClick: function (e) { e.preventDefault(); props.navigate('/privacy'); }, className: 'hover:text-[#F59E0B]' }, 'Privacy Policy')),
              h('li', null, h('a', { href: '#/terms', onClick: function (e) { e.preventDefault(); props.navigate('/terms'); }, className: 'hover:text-[#F59E0B]' }, 'Terms and Conditions')),
              h('li', null, h('a', { href: 'dashboard.html', className: 'hover:text-[#F59E0B]' }, 'Project Tracker Portal'))
            )
          )
        ),
        h('div', { className: 'mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400' },
          h('p', null, '© 2026 BUILDX. All Rights Reserved.'),
          h('p', null, 'Centralized Design Marketplace • Verified Builders • Super Admin Managed Field Pros')
        )
      )
    );
  }

  /* 14. Floating AI Chatbot */
  function FloatingChatbot() {
    var _open = useState(false), isOpen = _open[0], setIsOpen = _open[1];
    var _inp = useState(''), input = _inp[0], setInput = _inp[1];
    var _msgs = useState([
      { id: 'w-1', sender: 'bot', text: 'Hello! Welcome to BUILDX. How can I help you with your construction project?' }
    ]), messages = _msgs[0], setMessages = _msgs[1];

    function send(q) {
      var trimmed = (q || '').trim();
      if (!trimmed) return;
      setMessages(function (prev) {
        return prev.concat([
          { id: 'u-' + Date.now(), sender: 'user', text: trimmed },
          { id: 'b-' + (Date.now() + 1), sender: 'bot', text: getAiReply(trimmed) }
        ]);
      });
      setInput('');
    }

    return h('div', { className: 'fixed bottom-5 right-5 z-50' },
      isOpen && h('div', { className: 'mb-3 w-[350px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-fade-in-up', role: 'dialog', 'aria-label': 'BUILDX AI Assistant Chat' },
        h('div', { className: 'flex items-center justify-between bg-[#142B46] px-4 py-3.5 text-white' },
          h('div', { className: 'flex items-center gap-2.5' },
            h('div', { className: 'flex h-8 w-8 items-center justify-center rounded-lg bg-[#F59E0B] text-[#142B46]' }, h(Icon, { name: 'Bot', className: 'h-4 w-4' })),
            h('div', null, h('div', { className: 'text-sm font-semibold leading-tight' }, 'BUILDX Smart Assistant'), h('div', { className: 'text-[11px] text-amber-300' }, 'Instant Construction Guidance'))
          ),
          h('button', { type: 'button', onClick: function () { setIsOpen(false); }, 'aria-label': 'Close chat panel', className: 'rounded-lg p-1.5 text-slate-300 hover:bg-white/10' }, h(Icon, { name: 'X', className: 'h-4 w-4' }))
        ),
        h('div', { className: 'max-h-72 space-y-3 overflow-y-auto bg-slate-50 p-4' },
          messages.map(function (m) {
            return h('div', { key: m.id, className: 'flex ' + (m.sender === 'user' ? 'justify-end' : 'justify-start') },
              h('div', { className: 'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ' + (m.sender === 'user' ? 'bg-[#142B46] text-white' : 'bg-white text-slate-700 border border-slate-200') }, m.text)
            );
          }),
          h('div', { className: 'pt-1' },
            h('p', { className: 'mb-1.5 text-[11px] font-medium text-slate-500' }, 'Suggested questions:'),
            h('div', { className: 'flex flex-wrap gap-1.5' },
              AI_QUESTIONS.slice(0, 3).map(function (q) {
                return h('button', { key: q, type: 'button', onClick: function () { send(q); }, className: 'rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-[#142B46] hover:bg-[#F59E0B] hover:text-white text-left' }, q);
              })
            )
          )
        ),
        h('form', { onSubmit: function (e) { e.preventDefault(); send(input); }, className: 'flex items-center gap-2 border-t border-slate-200 bg-white p-3' },
          h('input', { type: 'text', value: input, onChange: function (e) { setInput(e.target.value); }, placeholder: 'Ask about costs, cement, or designs...', className: 'flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-[#142B46] outline-none focus:border-[#F59E0B]' }),
          h('button', { type: 'submit', 'aria-label': 'Send message', className: 'flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-[#142B46]' }, h(Icon, { name: 'Send', className: 'h-4 w-4' }))
        )
      ),
      h('button', {
        type: 'button',
        onClick: function () { setIsOpen(!isOpen); },
        'aria-label': 'Open BUILDX AI Chatbot',
        className: 'flex h-14 w-14 items-center justify-center rounded-full bg-[#F59E0B] text-[#142B46] shadow-xl ring-4 ring-amber-500/20 hover:bg-[#D97706] hover:text-white hover:scale-105 transition-all'
      }, h(Icon, { name: isOpen ? 'X' : 'MessageSquare', className: 'h-6 w-6' }))
    );
  }

  function App() {
    var _route = useState(function () { return window.location.hash.replace(/^#/, '') || '/'; }), route = _route[0], setRoute = _route[1];
    var _aiQ = useState(null), aiInitialQ = _aiQ[0], setAiInitialQ = _aiQ[1];
    var _favs = useState(['DES-201']), favorites = _favs[0], setFavorites = _favs[1];

    useEffect(function () {
      function onHash() {
        setRoute(window.location.hash.replace(/^#/, '') || '/');
      }
      window.addEventListener('hashchange', onHash);
      return function () { window.removeEventListener('hashchange', onHash); };
    }, []);

    function navigate(nextRoute, query) {
      setAiInitialQ(query || null);
      window.location.hash = '#' + nextRoute;
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleFav(id) {
      setFavorites(function (prev) {
        return prev.indexOf(id) !== -1 ? prev.filter(function (x) { return x !== id; }) : prev.concat([id]);
      });
    }

    var page;
    if (route === '/designs') page = h(DesignsPage, { favorites: favorites, onToggleFav: toggleFav, navigate: navigate });
    else if (route === '/companies') page = h(CompaniesPage, { navigate: navigate });
    else if (route === '/services') page = h(PlaceholderPage, { title: 'BUILDX Services & Shared Professionals', body: 'Soil Testing Workers and Site Operators are shared professionals centrally managed by Super Admin and assigned across user and company requests alongside Building Design Marketplace, Cost Estimation, Project Management, and Tender Auctions.' });
    else if (route === '/about') page = h(PlaceholderPage, { title: 'About BUILDX', body: 'BUILDX connects homeowners with verified construction companies, centralized building designs, transparent quotations, and live construction tracking.' });
    else if (route === '/contact') page = h(PlaceholderPage, { title: 'Contact BUILDX', body: 'Reach our support and onboarding team at support@buildx.io for homeowner consultations or builder verification.' });
    else if (route === '/upload-site') page = h(UploadSitePage);
    else if (route === '/ai-assistant') page = h(AiAssistantPage, { initialQuestion: aiInitialQ });
    else if (route === '/login') page = h(AuthPage, { mode: 'login', navigate: navigate });
    else if (route === '/register') page = h(AuthPage, { mode: 'register', navigate: navigate });
    else if (route === '/privacy') page = h(PlaceholderPage, { title: 'Privacy Policy', body: 'BUILDX safeguards customer site photographs, location details, and quotation records with strict access control.' });
    else if (route === '/terms') page = h(PlaceholderPage, { title: 'Terms and Conditions', body: 'Standard marketplace terms governing verified construction companies, tender auctions, and Super Admin-managed shared services.' });
    else page = h(HomePage, { favorites: favorites, onToggleFav: toggleFav, navigate: navigate });

    return h('div', { className: 'flex min-h-screen flex-col bg-slate-50 text-[#142B46]' },
      h(Navbar, { route: route, navigate: navigate }),
      h('div', { className: 'flex-1' }, page),
      h(Footer, { navigate: navigate }),
      h(FloatingChatbot)
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
