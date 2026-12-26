export interface SiteSettings {
  brand_name: string;
  footer_wordmark: string;
  copyright_text: string;
  footer_tagline: string;
  hero_credentials: string;
  hero_title: string;
  hero_subtitle: string;
  hero_year_top: string;
  hero_year_bottom: string;
  hero_description: string;
  hero_cta_text: string;
  hero_video_url: string;
  hero_mobile_video_url: string;
  hero_poster_url: string;
  ticker_items: string[];
  stats_rating: string;
  stats_label: string;
  featured_quote: string;
  featured_author: string;
  featured_meta: string;
  featured_avatar_url: string;
  coach_section_title: string;
  coach_name: string;
  coach_credentials: string;
  coach_headline: string;
  coach_bio_1: string;
  coach_bio_2: string;
  coach_bio_3: string;
  coach_image_url: string;
  programs_title: string;
  benefits_title: string;
  process_title: string;
  process_subtitle: string;
  process_cta_text: string;
  results_title: string;
  results_page_subtitle: string;
  results_cta_title: string;
  results_cta_subtitle: string;
  faq_title: string;
  faq_cta_title: string;
  faq_cta_label: string;
  insights_title: string;
  insights_subtitle: string;
  contact_title: string;
  contact_subtitle: string;
  contact_note: string;
  contact_email: string;
  contact_phone: string;
  contact_cal_url: string;
  contact_cal_label: string;
  contact_address: string;
  contact_maps_url: string;
  contact_bg_url: string;
  goal_options: string[];
  social_links: { label: string; url: string }[];
}

export interface ProgramItem {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  level: string;
  duration: string;
  tags: string;
  image_url: string;
  overview: string;
  availability_note: string;
  included_items: string[];
  included_heading: string;
  cta_button_text: string;
  results_heading: string;
  result_quote: string;
  result_author: string;
  result_meta: string;
  ready_heading: string;
  ready_subtitle: string;
  other_programs_heading: string;
  sort_order: number;
}

export interface BenefitItem {
  id: number;
  title: string;
  description: string;
  variant: "default" | "inverted";
  image_url: string;
  sort_order: number;
}

export interface ProcessStep {
  id: number;
  step_number: number;
  tab_label: string;
  title: string;
  description: string;
  sort_order: number;
}

export interface ResultItem {
  id: number;
  quote: string;
  author_name: string;
  author_meta: string;
  before_image_url: string;
  after_image_url: string;
  before_position?: number;
  after_position?: number;
  sort_order: number;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  sort_order: number;
}

export interface InsightItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  published_date: string;
  read_time: string;
  author_name: string;
  excerpt: string;
  content: string;
  cover_image_url: string;
  sort_order: number;
}

export interface LegalPage {
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  last_updated: string;
}

export const EMPTY_SITE_SETTINGS: SiteSettings = {
  brand_name: "",
  footer_wordmark: "",
  copyright_text: "",
  footer_tagline: "",
  hero_credentials: "",
  hero_title: "",
  hero_subtitle: "",
  hero_year_top: "",
  hero_year_bottom: "",
  hero_description: "",
  hero_cta_text: "",
  hero_video_url: "",
  hero_mobile_video_url: "",
  hero_poster_url: "",
  ticker_items: [],
  stats_rating: "",
  stats_label: "",
  featured_quote: "",
  featured_author: "",
  featured_meta: "",
  featured_avatar_url: "",
  coach_section_title: "",
  coach_name: "",
  coach_credentials: "",
  coach_headline: "",
  coach_bio_1: "",
  coach_bio_2: "",
  coach_bio_3: "",
  coach_image_url: "",
  programs_title: "",
  benefits_title: "",
  process_title: "",
  process_subtitle: "",
  process_cta_text: "",
  results_title: "",
  results_page_subtitle: "",
  results_cta_title: "",
  results_cta_subtitle: "",
  faq_title: "",
  faq_cta_title: "",
  faq_cta_label: "",
  insights_title: "",
  insights_subtitle: "",
  contact_title: "",
  contact_subtitle: "",
  contact_note: "",
  contact_email: "",
  contact_phone: "",
  contact_cal_url: "",
  contact_cal_label: "",
  contact_address: "",
  contact_maps_url: "",
  contact_bg_url: "",
  goal_options: [],
  social_links: [],
};

