export interface ServiceOffering {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export interface AuditPromotion {
  eyebrow: string;
  title: string;
  description: string;
  deliverables: string[];
  ctaWhatsAppText: string;
}

export interface ContactInfo {
  fullName: string;
  role: string;
  canonicalUrl: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  linkedIn: string;
  whatsAppNumber: string;
  whatsAppPreFill: string;
}
