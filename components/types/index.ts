import data from '../data/data.json';

export interface LinkType {
  name: string;
  href: string;
}

export interface HeaderData {
  logo_text: string;
  logo_subtext: string;
  logo: string;
  links: LinkType[];
  button_text: string;
  button_href: string;
  phone: string;
  phone_href: string;
}

export interface FooterData {
  logo_text: string;
  logo_subtext: string;
  logo: string;
  bg_image?: string;
  description: string;
  quick_links_title: string;
  quick_links: LinkType[];
  solutions_title: string;
  solutions_links: LinkType[];
  contact_info_title: string;
  location: string;
  phone: string;
  email: string;
  copyright: string;
  socials?: LinkType[];
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroSectionData {
  id: string;
  badge: string;
  title_part1: string;
  title_part2: string;
  title_highlight: string;
  title_part3: string;
  description: string;
  button_text: string;
  button_href: string;
  image: string;
}

export interface AboutFeature {
  title: string;
  icon: string;
}

export interface AboutSectionData {
  id: string;
  bg_color?: string;
  eyebrow: string;
  title_start: string;
  title_highlight: string;
  title_end: string;
  description: string;
  rotating_text?: string;
  features: AboutFeature[];
  image_team: string;
  image_analyst: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  is_featured: boolean;
}

export interface ServicesSectionData {
  id: string;
  bg_color?: string;
  eyebrow: string;
  title_start: string;
  title_mid: string;
  title_highlight: string;
  items: ServiceItem[];
}

export interface WhyChooseUsSectionData {
  id: string;
  bg_color?: string;
  eyebrow: string;
  title_start: string;
  title_mid: string;
  title_highlight: string;
  description: string;
  metric_value: string;
  metric_label: string;
  features: string[];
  image?: string;
  image_front?: string;
  image_back?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role?: string;
  date?: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface TestimonialsSectionData {
  id: string;
  bg_color?: string;
  eyebrow: string;
  title_start: string;
  title_highlight: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
  is_default_open?: boolean;
}

export interface FaqSectionData {
  id: string;
  bg_color?: string;
  badge: string;
  title_start: string;
  title_highlight: string;
  description: string;
  items: FaqItem[];
}

export const siteJson = data;
export const common = data.common;
export const template = data.categories.CyberSecurity.templateComponents['template-1'];
export const pages = template.pages;
export const sections = template.sections;
