export interface BuildingDesign {
  id: string;
  name: string;
  companyName: string;
  companyId: string;
  image: string;
  fallbackImage: string;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  areaSqFt: number;
  estimatedPrice: string;
  estimatedPriceNumeric: number;
  style: string;
  summary: string;
  highlights: string[];
}

export interface ConstructionCompany {
  id: string;
  name: string;
  initials: string;
  badgeColor: string;
  location: string;
  experienceYears: number;
  completedProjects: number;
  rating: number;
  reviewsCount: number;
  specialty: string;
  description: string;
  verifiedSince: string;
}

export interface WorkflowStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: 'Compass' | 'UploadCloud' | 'Calculator' | 'Hammer' | 'Activity';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'LayoutGrid' | 'Calculator' | 'FlaskConical' | 'HardHat' | 'ClipboardCheck' | 'Gavel';
  badge?: string;
  sharedPlatform?: boolean;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Building2' | 'BadgeDollarSign' | 'LineChart' | 'Users';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  projectType: string;
  rating: number;
  avatar: string;
  fallbackAvatar: string;
  review: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
}
