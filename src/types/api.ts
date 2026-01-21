import type { SiteSettings, HeroSlide, GalleryImage, SocialLink, ContactSubmission } from './index'

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
}

export type SettingsResponse = ApiResponse<SiteSettings>
export type SlidesResponse = ApiResponse<HeroSlide[]>
export type GalleryResponse = ApiResponse<GalleryImage[]>
export type SocialLinksResponse = ApiResponse<SocialLink[]>
export type LeadsResponse = ApiResponse<ContactSubmission[]>
export type LoginResponse = ApiResponse<null> & { success: boolean; message?: string }
