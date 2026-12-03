export interface SiteSettings {
  businessName: string;
  tagline: string;
  logoUrl: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
  announcementItems: string[];
  serviceAreas: string[];
  aboutStory: string;
  aboutMission: string;
  aboutVision: string;
  aboutValues: string[];
  privacyPolicy: string;
  termsConditions: string;
  maintenanceMode: boolean;
  bookingEnabled: boolean;
  availableTimeSlots: string[];
}

export interface HeroSlide {
  id: number;
  eyebrow: string;
  headline: string;
  highlightWord: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageUrl: string;
  sortOrder: number;
  published: boolean;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  imageUrl: string;
  features: string[];
  benefits: string[];
  processSteps: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  priceNote: string;
  published: boolean;
  sortOrder: number;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  vehicleMake: string;
  summary: string;
  scope: string;
  imageUrl: string;
  gallery: string[];
  beforeImageUrl: string;
  afterImageUrl: string;
  servicesInvolved: string[];
  completedDate: string;
  published: boolean;
  sortOrder: number;
}

export interface TestimonialItem {
  id: number;
  customerName: string;
  vehicle: string;
  rating: number;
  reviewText: string;
  imageUrl: string;
  serviceSlug: string;
  published: boolean;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
  published: boolean;
}

export type InquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Quoted'
  | 'Approved'
  | 'Completed'
  | 'Rejected';

export interface InquiryItem {
  id: number;
  referenceCode: string;
  type: 'quote' | 'contact';
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  serviceSlug: string;
  serviceTitle: string;
  preferredDate: string;
  location: string;
  budgetRange: string;
  message: string;
  attachmentName: string;
  attachmentDataUrl: string;
  status: InquiryStatus;
  internalNotes: string;
  createdAt: string;
}

export type AppointmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Completed'
  | 'Cancelled'
  | 'Rescheduled';

export interface AppointmentItem {
  id: number;
  bookingCode: string;
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  serviceSlug: string;
  serviceTitle: string;
  appointmentDate: string;
  appointmentTime: string;
  location: string;
  notes: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: number;
  email: string;
  createdAt: string;
}

export interface PublicBootstrapData {
  settings: SiteSettings;
  heroSlides: HeroSlide[];
  services: ServiceItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
}
