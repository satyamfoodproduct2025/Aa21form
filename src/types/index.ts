export interface SiteSettings {
  site_name: string;
  site_tagline: string;
  logo_url: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  map_embed_url: string;
  footer_text: string;
  about_text: string;
}

export interface HeroSlide {
  id: number;
  image_url: string;
  title: string;
  subtitle: string;
  sort_order: number;
  is_active: number;
}

export interface GalleryImage {
  id: number;
  image_url: string;
  title: string;
  sort_order: number;
  is_active: number;
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
  icon_class: string;
  is_active: number;
  sort_order: number;
}

export interface ContactSubmission {
  id?: number;
  name: string;
  mobile: string;
  shift: string;
  message?: string;
  created_at?: string;
}

export interface AdminUser {
  id: number;
  username: string;
  password: string;
}
