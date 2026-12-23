// Core data models for COOforRent website

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  order: number;
}

export interface NavigationLink {
  id: string;
  label: string;
  href: string;
  order: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  timestamp?: Date;
}

export interface HeroContent {
  title: string;
  tagline?: string;
  subtitle: string;
  ctaText: string;
  imageUrl?: string;
}

export interface AboutContent {
  heading: string;
  content: string[];
  imageUrl?: string;
}

export interface ServicesContent {
  heading: string;
  services: Service[];
}

export interface ContactContent {
  heading: string;
  linkedInUrl?: string;
  knexUrl?: string;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  order: number;
}

export interface ProblemsContent {
  heading: string;
  problems: Problem[];
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  order: number;
}

export interface FaqContent {
  heading: string;
  faqs: Faq[];
}

export interface PricingTier {
  id: string;
  name: string;
  description: string[];
  price: string;
  priceLabel?: string;
  featured?: boolean;
  includedHeading: string;
  included: string[];
  ctaLabel?: string;
  subscribeUrl: string;
  order: number;
}

export interface PricingContent {
  hero: {
    title: string;
    description: string[];
    benefits: string[];
  };
  tiers: PricingTier[];
  faqs: Faq[];
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  relationship: string;
  quote: string[];
  imageUrl?: string;
  linkedInUrl?: string;
  featured?: boolean;
  order: number;
}

export interface TestimonialsContent {
  heading: string;
  subheading?: string;
  testimonials: Testimonial[];
}

export interface Video {
  id: string;
  title: string;
  driveFileId: string;
  order: number;
}

export interface VideosContent {
  heading: string;
  subheading?: string;
  videos: Video[];
}
