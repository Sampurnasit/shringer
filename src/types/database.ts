export type ServicePriceType = 'fixed' | 'starting_at' | 'consultation_based' | 'package';
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'rejected';
export type OfferType = 'seasonal' | 'bridal' | 'festival' | 'membership' | 'package';
export type ProductBrand = 'Aroma Wonder' | 'Upahar';
export type GalleryCategory =
  | 'Bridal Makeup'
  | 'Hair Transformations'
  | 'Hair Styling'
  | 'Skin Treatments'
  | 'Nail Art'
  | 'Salon Interior'
  | 'Events and Celebrations';

export interface WebsiteSettings {
  id: string;
  salon_name: string;
  tagline: string;
  established_year: number;
  founder_name: string;
  address_line1: string;
  address_line2: string;
  locality: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  primary_phone: string;
  secondary_phone: string;
  alternate_phone: string;
  whatsapp_number: string;
  email: string;
  opening_time: string;
  closing_time: string;
  days_open: string;
  google_maps_embed_url: string;
  hero_headline: string;
  hero_subheadline: string;
  announcement_banner?: string;
  announcement_active?: boolean;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon_name?: string;
  cover_image?: string;
  display_order: number;
  is_active: boolean;
}

export interface Service {
  id: string;
  category_id: string;
  category_name?: string;
  slug: string;
  name: string;
  short_description: string;
  full_description: string;
  price_type: ServicePriceType;
  price: number | null;
  price_display: string;
  duration_minutes: number;
  is_featured: boolean;
  is_bridal_special: boolean;
  is_wellness: boolean;
  image_url: string;
  benefits: string[];
  ideal_for?: string;
  display_order: number;
  is_active: boolean;
}

export interface Appointment {
  id: string;
  booking_reference: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  service_id: string;
  service_name: string;
  category_name?: string;
  preferred_date: string; // YYYY-MM-DD
  preferred_time_slot: string;
  notes?: string;
  status: AppointmentStatus;
  admin_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image_url: string;
  caption?: string;
  is_before_after: boolean;
  before_image_url?: string;
  after_image_url?: string;
  display_order: number;
  is_active: boolean;
}

export interface Product {
  id: string;
  brand: ProductBrand;
  category_id?: string;
  category_name?: string;
  slug: string;
  name: string;
  short_description: string;
  full_description: string;
  ingredients_or_materials?: string;
  usage_instructions?: string;
  size_or_dimensions?: string;
  price: number | null;
  price_display: string;
  is_in_stock: boolean;
  is_featured: boolean;
  image_url: string;
  gallery_urls?: string[];
  whatsapp_inquiry_message?: string;
  display_order: number;
  is_active: boolean;
}

export interface Offer {
  id: string;
  title: string;
  badge_label: string;
  description: string;
  offer_type: OfferType;
  discount_text: string;
  valid_from: string;
  valid_until: string;
  terms_conditions: string[];
  applicable_services: string[];
  image_url: string;
  cta_text: string;
  is_active: boolean;
}

export interface Testimonial {
  id: string;
  author_name: string;
  location_or_service: string;
  rating: number;
  review_text: string;
  source: 'Google Review' | 'Client Feedback' | 'Verified Salon Guest';
  service_experienced?: string;
  review_date: string;
  is_featured: boolean;
  is_verified: boolean;
  is_approved?: boolean;
}

export interface Enquiry {
  id: string;
  enquiry_type: 'general' | 'bridal' | 'wellness' | 'aroma_wonder' | 'upahar' | 'gift_card';
  full_name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
  status: 'new' | 'contacted' | 'resolved' | 'archived';
  admin_notes?: string;
  created_at: string;
}

export interface GiftCardRequest {
  id: string;
  voucher_code: string;
  sender_name: string;
  sender_email?: string;
  sender_phone: string;
  recipient_name: string;
  recipient_email?: string;
  recipient_phone?: string;
  amount: number;
  personal_message?: string;
  status: 'pending_enquiry' | 'confirmed' | 'redeemed';
  created_at: string;
}

export interface CustomerRecord {
  id: string;
  full_name: string;
  phone: string;
  email?: string;
  notes?: string;
  membership_tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  loyalty_points: number;
  total_visits: number;
  last_visit?: string;
}
