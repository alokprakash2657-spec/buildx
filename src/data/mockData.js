/* ==========================================================================
   BUILDX Domain Data — Construction Portfolio, Tasks, Budgets & Field Ops
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

window.BUILDX.DATA = {
  brand: {
    name: 'BUILDX',
    tagline: 'Build Your Dream. We Manage The Rest.',
    heroImage: 'https://images.unsplash.com/photo-1565621758117-7d6d460476f7?w=1600&q=80&auto=format&fit=crop',
    heroFallback: 'assets/images/hero-fallback.svg'
  },

  team: [
    { id: 'tm-1', name: 'Marcus Vance', initials: 'MV', role: 'Principal Director', specialty: 'Commercial High-Rise', color: '#0B2545', status: 'On Site', phone: '+1 (415) 890-2311', email: 'm.vance@buildx.io', projects: 4 },
    { id: 'tm-2', name: 'Elena Rostova', initials: 'ER', role: 'Lead Structural Engineer', specialty: 'Post-Tension & Steel', color: '#F97316', status: 'Active', phone: '+1 (415) 890-4412', email: 'e.rostova@buildx.io', projects: 5 },
    { id: 'tm-3', name: 'Devon Brooks', initials: 'DB', role: 'Senior Site Superintendent', specialty: 'Field Logistics & Safety', color: '#10B981', status: 'On Site', phone: '+1 (415) 890-7820', email: 'd.brooks@buildx.io', projects: 3 },
    { id: 'tm-4', name: 'Priya Nair', initials: 'PN', role: 'MEP Systems Architect', specialty: 'Smart HVAC & Grid', color: '#3B82F6', status: 'Active', phone: '+1 (415) 890-6104', email: 'p.nair@buildx.io', projects: 4 },
    { id: 'tm-5', name: 'Liam O’Connor', initials: 'LO', role: 'Cost & Procurement Lead', specialty: 'Subcontractor Contracts', color: '#8B5CF6', status: 'In Review', phone: '+1 (415) 890-9930', email: 'l.oconnor@buildx.io', projects: 6 },
    { id: 'tm-6', name: 'Sofia Alvarez', initials: 'SA', role: 'QA / Safety Compliance', specialty: 'OSHA & Structural QA', color: '#EC4899', status: 'On Site', phone: '+1 (415) 890-5508', email: 's.alvarez@buildx.io', projects: 5 }
  ],

  projects: [
    {
      id: 'PRJ-101',
      name: 'Apex Skyline Commercial Tower',
      client: 'Meridian Holdings Group',
      category: 'Commercial',
      location: 'Downtown Austin, TX',
      status: 'On Track',
      progress: 78,
      budget: 18500000,
      spent: 13920000,
      dueDate: 'Nov 18, 2027',
      phase: 'Curtain Wall & MEP Rough-In',
      image: 'https://images.unsplash.com/photo-1759383984112-0aa685194087?w=1200&q=80&auto=format&fit=crop',
      fallback: 'assets/images/project-fallback.svg',
      teamIds: ['tm-1', 'tm-2', 'tm-4', 'tm-6'],
      safetyScore: '99.6%',
      openRfis: 2,
      milestones: [
        { name: 'Foundation & Caissons', pct: 100 },
        { name: 'Steel Superstructure (34F)', pct: 100 },
        { name: 'Unitized Glass Facade', pct: 74 },
        { name: 'MEP & Smart Elevators', pct: 52 }
      ]
    },
    {
      id: 'PRJ-102',
      name: 'Harborview Residences Phase II',
      client: 'Solstice Urban Living',
      category: 'Residential',
      location: 'Seattle Waterfront, WA',
      status: 'Ahead',
      progress: 89,
      budget: 12400000,
      spent: 10650000,
      dueDate: 'Jun 30, 2027',
      phase: 'Interior Fit-Out & Glazing',
      image: 'https://images.unsplash.com/photo-1787506361403-d38c3d72ba05?w=1200&q=80&auto=format&fit=crop',
      fallback: 'assets/images/project-fallback.svg',
      teamIds: ['tm-1', 'tm-3', 'tm-5'],
      safetyScore: '99.8%',
      openRfis: 1,
      milestones: [
        { name: 'Substructure & Podium', pct: 100 },
        { name: 'Mass Timber & Concrete Frame', pct: 100 },
        { name: 'Exterior Envelope', pct: 95 },
        { name: 'Luxury Interior Finishes', pct: 68 }
      ]
    },
    {
      id: 'PRJ-103',
      name: 'Metro River Cable-Stayed Span',
      client: 'Pacific Transit Authority',
      category: 'Infrastructure',
      location: 'Portland, OR',
      status: 'At Risk',
      progress: 54,
      budget: 24800000,
      spent: 14950000,
      dueDate: 'Mar 12, 2028',
      phase: 'Main Pylon Cable Tensioning',
      image: 'https://images.unsplash.com/photo-1772205209970-3d8b678ff77b?w=1200&q=80&auto=format&fit=crop',
      fallback: 'assets/images/project-fallback.svg',
      teamIds: ['tm-2', 'tm-3', 'tm-5', 'tm-6'],
      safetyScore: '98.9%',
      openRfis: 5,
      milestones: [
        { name: 'Marine Cofferdams', pct: 100 },
        { name: 'North & South Towers', pct: 86 },
        { name: 'Stay Cable Installation', pct: 42 },
        { name: 'Deck Paving & Lighting', pct: 12 }
      ]
    },
    {
      id: 'PRJ-104',
      name: 'Vanguard Solar Logistics Hub',
      client: 'Helios Industrial REIT',
      category: 'Industrial',
      location: 'Phoenix East Valley, AZ',
      status: 'On Track',
      progress: 66,
      budget: 9200000,
      spent: 5890000,
      dueDate: 'Sep 05, 2027',
      phase: 'Tilt-Up Panels & Solar Roof',
      image: 'https://images.unsplash.com/photo-1761429484079-a260d4a0f358?w=1200&q=80&auto=format&fit=crop',
      fallback: 'assets/images/project-fallback.svg',
      teamIds: ['tm-3', 'tm-4', 'tm-5'],
      safetyScore: '99.5%',
      openRfis: 1,
      milestones: [
        { name: 'Site Grading & Slab Pour', pct: 100 },
        { name: 'Structural Steel & Bays', pct: 90 },
        { name: '2.4MW Rooftop Solar Array', pct: 48 },
        { name: 'Automated Dock Commissioning', pct: 24 }
      ]
    },
    {
      id: 'PRJ-105',
      name: 'Crestline Medical Innovation Pavilion',
      client: 'Northstar Healthcare',
      category: 'Commercial',
      location: 'Denver, CO',
      status: 'On Track',
      progress: 42,
      budget: 15600000,
      spent: 6240000,
      dueDate: 'Jan 22, 2028',
      phase: 'Core & Steel Topping Out',
      image: 'https://images.unsplash.com/photo-1565621758117-7d6d460476f7?w=1200&q=80&auto=format&fit=crop',
      fallback: 'assets/images/project-fallback.svg',
      teamIds: ['tm-1', 'tm-2', 'tm-4'],
      safetyScore: '99.4%',
      openRfis: 3,
      milestones: [
        { name: 'Excavation & Shoring', pct: 100 },
        { name: 'Concrete Core', pct: 78 },
        { name: 'Cleanroom MEP Routing', pct: 18 },
        { name: 'Medical Equipment Fit-Out', pct: 0 }
      ]
    },
    {
      id: 'PRJ-106',
      name: 'The Veridian Courtyard Estates',
      client: 'Veridian Partners',
      category: 'Residential',
      location: 'Scottsdale, AZ',
      status: 'Planning',
      progress: 18,
      budget: 7800000,
      spent: 1320000,
      dueDate: 'May 15, 2028',
      phase: 'Utility Trenching & Permits',
      image: 'https://images.unsplash.com/photo-1787506361403-d38c3d72ba05?w=1200&q=80&auto=format&fit=crop',
      fallback: 'assets/images/project-fallback.svg',
      teamIds: ['tm-1', 'tm-5', 'tm-6'],
      safetyScore: '100%',
      openRfis: 0,
      milestones: [
        { name: 'Architectural Permitting', pct: 100 },
        { name: 'Site Utilities & Grading', pct: 45 },
        { name: 'Foundation Slabs', pct: 0 },
        { name: 'Vertical Framing', pct: 0 }
      ]
    }
  ],

  tasks: [
    { id: 'TSK-401', title: 'Approve Level 28–32 curtain wall wind-load shop drawings', projectId: 'PRJ-101', status: 'In Progress', priority: 'High', assigneeId: 'tm-2', due: 'Dec 14' },
    { id: 'TSK-402', title: 'Crane #2 hydraulic safety certification & load test', projectId: 'PRJ-101', status: 'Site Inspection', priority: 'Critical', assigneeId: 'tm-6', due: 'Dec 12' },
    { id: 'TSK-403', title: 'Finalize penthouse white-oak millwork delivery schedule', projectId: 'PRJ-102', status: 'In Progress', priority: 'Medium', assigneeId: 'tm-3', due: 'Dec 16' },
    { id: 'TSK-404', title: 'Resolve RFI #88: South pylon anchor bolt torque variance', projectId: 'PRJ-103', status: 'Backlog', priority: 'Critical', assigneeId: 'tm-2', due: 'Dec 13' },
    { id: 'TSK-405', title: 'Inspect switchgear room fire-suppression pressure valves', projectId: 'PRJ-104', status: 'Site Inspection', priority: 'High', assigneeId: 'tm-4', due: 'Dec 15' },
    { id: 'TSK-406', title: 'Reconcile Q4 structural steel escalation draw request', projectId: 'PRJ-103', status: 'Backlog', priority: 'High', assigneeId: 'tm-5', due: 'Dec 18' },
    { id: 'TSK-407', title: 'Complete concrete cylinder 28-day break test report', projectId: 'PRJ-105', status: 'Completed', priority: 'Medium', assigneeId: 'tm-6', due: 'Dec 09' },
    { id: 'TSK-408', title: 'Commission rainwater harvesting pumps — West Courtyard', projectId: 'PRJ-102', status: 'Completed', priority: 'Low', assigneeId: 'tm-4', due: 'Dec 08' },
    { id: 'TSK-409', title: 'Submit municipal stormwater tie-in permit package', projectId: 'PRJ-106', status: 'In Progress', priority: 'Medium', assigneeId: 'tm-1', due: 'Dec 19' }
  ],

  budgetMonthly6M: [
    { label: 'Jul', planned: 4.2, actual: 3.9 },
    { label: 'Aug', planned: 4.8, actual: 4.7 },
    { label: 'Sep', planned: 5.4, actual: 5.6 },
    { label: 'Oct', planned: 6.1, actual: 5.8 },
    { label: 'Nov', planned: 6.5, actual: 6.2 },
    { label: 'Dec', planned: 5.9, actual: 5.4 }
  ],

  budgetMonthly1Y: [
    { label: 'Jan', planned: 2.8, actual: 2.6 },
    { label: 'Mar', planned: 3.4, actual: 3.5 },
    { label: 'May', planned: 3.9, actual: 3.7 },
    { label: 'Jul', planned: 4.2, actual: 3.9 },
    { label: 'Sep', planned: 5.4, actual: 5.6 },
    { label: 'Nov', planned: 6.5, actual: 6.2 }
  ],

  phaseDistribution: [
    { label: 'Structural & Concrete', value: 36, color: '#0B2545', darkColor: '#3B82F6' },
    { label: 'MEP & Smart Systems', value: 27, color: '#F97316', darkColor: '#F97316' },
    { label: 'Facade & Envelope', value: 22, color: '#10B981', darkColor: '#10B981' },
    { label: 'Interior & Commissioning', value: 15, color: '#64748B', darkColor: '#94A3B8' }
  ],

  invoices: [
    { id: 'INV-9042', vendor: 'Apex Structural Steel Co.', projectId: 'PRJ-101', category: 'Structural Steel', amount: 1420000, date: 'Dec 08, 2026', status: 'Paid' },
    { id: 'INV-9043', vendor: 'VitroGlass Facade Systems', projectId: 'PRJ-101', category: 'Curtain Wall', amount: 865000, date: 'Dec 09, 2026', status: 'Pending' },
    { id: 'INV-9044', vendor: 'Pacific Cable & Rigging Ltd.', projectId: 'PRJ-103', category: 'Bridge Cables', amount: 1180000, date: 'Dec 07, 2026', status: 'Approved' },
    { id: 'INV-9045', vendor: 'VoltGrid MEP Engineering', projectId: 'PRJ-104', category: 'Solar & Switchgear', amount: 540000, date: 'Dec 05, 2026', status: 'Paid' },
    { id: 'INV-9046', vendor: 'Cascade Timber & Millwork', projectId: 'PRJ-102', category: 'Interior Finishes', amount: 392000, date: 'Dec 10, 2026', status: 'Pending' }
  ],

  activities: [
    { id: 'act-1', type: 'inspection', title: 'Structural Steel Weld Inspection Passed', detail: 'Apex Skyline Tower • Level 32 East Core', time: '18 mins ago', badge: 'Passed' },
    { id: 'act-2', type: 'delivery', title: 'Unitized Curtain Wall Shipment #14 Arrived', detail: '48 tempered glass panels staged at Bay B', time: '1 hr ago', badge: 'Logistics' },
    { id: 'act-3', type: 'rfi', title: 'RFI #88 Flagged for Structural Review', detail: 'Metro River Span • Anchor torque tolerance check', time: '3 hrs ago', badge: 'Urgent' },
    { id: 'act-4', type: 'budget', title: 'Draw Request #19 Approved ($1.18M)', detail: 'Pacific Cable & Rigging • Milestone verified', time: '5 hrs ago', badge: 'Finance' }
  ],

  notifications: [
    { id: 'n-1', title: 'Crane #2 Safety Inspection Due Today', time: '10m ago', unread: true },
    { id: 'n-2', title: 'VitroGlass submitted Draw Request ($865K)', time: '42m ago', unread: true },
    { id: 'n-3', title: 'Harborview Phase II reached 89% completion', time: '2h ago', unread: false }
  ],

  gallery: [
    { id: 'gal-1', title: 'Apex Skyline — Twilight Curtain Wall Progress', project: 'Apex Skyline Commercial Tower', phase: 'Level 30 Glazing', date: 'Dec 09, 2026', image: 'https://images.unsplash.com/photo-1565621758117-7d6d460476f7?w=1200&q=80&auto=format&fit=crop', fallback: 'assets/images/hero-fallback.svg' },
    { id: 'gal-2', title: 'Downtown Tower — Dual Crane Steel Erection', project: 'Apex Skyline Commercial Tower', phase: 'Superstructure', date: 'Dec 06, 2026', image: 'https://images.unsplash.com/photo-1759383984112-0aa685194087?w=1200&q=80&auto=format&fit=crop', fallback: 'assets/images/project-fallback.svg' },
    { id: 'gal-3', title: 'Waterfront Promenade & Podium Elevation', project: 'Harborview Residences Phase II', phase: 'Exterior Envelope', date: 'Dec 04, 2026', image: 'https://images.unsplash.com/photo-1787506361403-d38c3d72ba05?w=1200&q=80&auto=format&fit=crop', fallback: 'assets/images/project-fallback.svg' },
    { id: 'gal-4', title: 'Main Pylon Structural Geometry Survey', project: 'Metro River Cable-Stayed Span', phase: 'Cable Tensioning', date: 'Dec 02, 2026', image: 'https://images.unsplash.com/photo-1772205209970-3d8b678ff77b?w=1200&q=80&auto=format&fit=crop', fallback: 'assets/images/project-fallback.svg' },
    { id: 'gal-5', title: 'Night Shift Pour & Crane Lighting Operations', project: 'Vanguard Solar Logistics Hub', phase: 'Steel & Roof Deck', date: 'Nov 29, 2026', image: 'https://images.unsplash.com/photo-1761429484079-a260d4a0f358?w=1200&q=80&auto=format&fit=crop', fallback: 'assets/images/project-fallback.svg' },
    { id: 'gal-6', title: 'Crestline Core Concrete Slipform Milestone', project: 'Crestline Medical Pavilion', phase: 'Core & Steel', date: 'Nov 25, 2026', image: 'https://images.unsplash.com/photo-1565621758117-7d6d460476f7?w=1200&q=80&auto=format&fit=crop', fallback: 'assets/images/project-fallback.svg' }
  ]
};
