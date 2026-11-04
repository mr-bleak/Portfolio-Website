export type TechCategory = 
  | 'All Stack'
  | 'Frontend & UI'
  | 'Backend & APIs'
  | 'Database & Cloud'
  | 'Languages & Core';

export interface TechnologyItem {
  id: string;
  name: string;
  category: TechCategory;
  badge: string;
  isFeatured?: boolean;
  status: string;
  description: string;
  tags: string[];
}

export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  domain: string;
  badge: string;
  description: string;
  highlights: string[];
}

export interface ArsenalHighlight {
  title: string;
  description: string;
}

export interface ContactInfo {
  fullName: string;
  heroDisplay: string;
  role: string;
  canonicalUrl: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  linkedIn: string;
  whatsAppNumber: string;
  whatsAppPreFill: string;
}

