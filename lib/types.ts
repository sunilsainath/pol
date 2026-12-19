export type Section = 'events' | 'kids';
export interface Service {
  id: string; name: string; slug: string; description: string | null;
  parent_section: Section | 'general'; display_order: number; is_active: boolean;
  cover_image?: string | null;
}
export interface CarouselSlide {
  id: string; title: string | null; subtitle: string | null; image_path: string;
  cta_label: string | null; cta_url: string | null; display_order: number; is_active: boolean;
}
export interface GalleryImage {
  id: string; title: string | null; description: string | null; image_path: string;
  thumbnail_path: string | null; section: Section; service_id: string | null;
  is_featured: boolean; display_order: number; is_published: boolean; created_at: string;
  client_name?: string | null;
  client_testimonial?: string | null;
  service?: Service | null;
}
export interface Testimonial {
  id: string; client_name: string; feedback: string; client_image: string | null;
  rating: number | null; service_id: string | null; display_order: number; is_published: boolean;
}
export interface Enquiry {
  id: string; full_name: string; phone: string; email: string; service_id: string | null;
  event_date: string | null; location: string | null; estimated_budget: string | null;
  message: string | null; status: 'new'|'contacted'|'follow-up'|'confirmed'|'closed';
  created_at: string; service?: Service | null;
}
export interface FeaturedCollection {
  id: string; title: string; slug: string; description: string | null;
  cover_image: string | null; display_order: number; is_active: boolean; created_at?: string;
}
export interface FeaturedCollectionImage {
  id: string; collection_id: string; image_path: string; title: string | null;
  display_order: number; created_at?: string;
}
export type Role = 'super_admin' | 'gallery_manager' | 'enquiry_manager' | 'content_editor';
export interface Profile { id: string; full_name: string; email: string; role: Role; is_active: boolean; }
