export type Skill = { id?: number; title: string; percent: number; order?: number };

export type Feature = {
  id?: number;
  title: string;
  description: string;
  image?: string;
  order?: number;
};
export type Service = {
  id?: number;
  title: string;
  description: string;
  image?: string;
  order?: number;
};
export type Pricing = {
  id?: number;
  title: string;
  price: string;
  period: string;
  disk_space: string;
  support: string;
  domains: string;
  license: string;
  order?: number;
};
export type Testimonial = {
  id?: number;
  name: string;
  position: string;
  comment: string;
  avatar?: string;
  order?: number;
};

export type HomePageData = {
  header_title: string;
  header_subtitle: string;
  header_video_link: string | null;
  header_image?: string | null;
  about_title: string;
  about_subtitle: string;
  about_text: string;
  about_image?: string | null;
  // Features section
  features_title: string;
  features_subtitle: string;
  features_text: string;
  // Services section
  services_title: string;
  services_text: string;
  // Offers section
  offers_badge: string;
  offers_title: string;
  offers_toggle_left: string;
  offers_toggle_right: string;
  // Testimonials section
  testimonials_title: string;
  testimonials_text: string;
  footer_title: string;
  footer_text: string;
  skills: Skill[];
  features: Feature[];
  services: Service[];
  pricing: Pricing[];
  testimonials: Testimonial[];
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export const buildAbsoluteUrl = (path: string) => `${API_BASE_URL}${path}`;

export async function fetchHomePage(): Promise<HomePageData> {
  const res = await fetch(`${API_BASE_URL}/api/homepage/`);
  if (!res.ok) {
    throw new Error(`Failed to load homepage: ${res.status}`);
  }
  return res.json();
}
