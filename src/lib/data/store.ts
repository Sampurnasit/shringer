import {
  initialSettings,
  initialCategories,
  initialServices,
  initialProducts,
  initialGallery,
  initialOffers,
  initialTestimonials,
  initialAppointments,
  initialCustomers,
} from './initialData';
import {
  WebsiteSettings,
  ServiceCategory,
  Service,
  Product,
  GalleryItem,
  Offer,
  Testimonial,
  Appointment,
  AppointmentStatus,
  CustomerRecord,
  Enquiry,
  GiftCardRequest,
  ProductBrand,
} from '@/types/database';
import { generateBookingReference, generateVoucherCode } from '../utils';

// In-Memory state for the application lifecycle
let settingsState: WebsiteSettings = { ...initialSettings };
let categoriesState: ServiceCategory[] = [...initialCategories];
let servicesState: Service[] = [...initialServices];
let productsState: Product[] = [...initialProducts];
let galleryState: GalleryItem[] = [...initialGallery];
let offersState: Offer[] = [...initialOffers];
let testimonialsState: Testimonial[] = [...initialTestimonials];
let appointmentsState: Appointment[] = [...initialAppointments];
let customersState: CustomerRecord[] = [...initialCustomers];
let enquiriesState: Enquiry[] = [
  {
    id: 'enq-1',
    enquiry_type: 'bridal',
    full_name: 'Ananya Mukherjee',
    phone: '+91 98305 67890',
    email: 'ananya.m@example.com',
    subject: 'Bridal Makeover Inquiry for January 2025',
    message: 'Hello, I am getting married in January and would like to know availability for bridal makeup and saree draping.',
    status: 'new',
    created_at: new Date().toISOString(),
  },
];
let giftCardsState: GiftCardRequest[] = [
  {
    id: 'gift-1',
    voucher_code: 'NSGIFT-7K9M2P',
    sender_name: 'Priyanka Das',
    sender_phone: '+91 98312 34567',
    recipient_name: 'Moumita Das',
    recipient_phone: '+91 98312 78901',
    amount: 3000,
    personal_message: 'Happy Birthday Ma! Enjoy a relaxing spa day at New Shringer.',
    status: 'confirmed',
    created_at: new Date().toISOString(),
  },
];

// Data Access Methods
export async function getSettings(): Promise<WebsiteSettings> {
  return settingsState;
}

export async function updateSettings(updates: Partial<WebsiteSettings>): Promise<WebsiteSettings> {
  settingsState = { ...settingsState, ...updates };
  return settingsState;
}

export async function getCategories(): Promise<ServiceCategory[]> {
  return categoriesState.filter((c) => c.is_active);
}

export async function getServices(categoryId?: string): Promise<Service[]> {
  if (categoryId) {
    return servicesState.filter((s) => s.category_id === categoryId && s.is_active);
  }
  return servicesState.filter((s) => s.is_active);
}

export async function getAllServicesAdmin(): Promise<Service[]> {
  return servicesState;
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const service = servicesState.find((s) => s.slug === slug);
  return service || null;
}

export async function createService(serviceData: Omit<Service, 'id'>): Promise<Service> {
  const newService: Service = {
    ...serviceData,
    id: `srv-${Date.now()}`,
  };
  servicesState = [newService, ...servicesState];
  return newService;
}

export async function updateService(id: string, updates: Partial<Service>): Promise<Service | null> {
  const index = servicesState.findIndex((s) => s.id === id);
  if (index === -1) return null;
  servicesState[index] = { ...servicesState[index], ...updates };
  return servicesState[index];
}

export async function deleteService(id: string): Promise<boolean> {
  const initialLength = servicesState.length;
  servicesState = servicesState.filter((s) => s.id !== id);
  return servicesState.length < initialLength;
}

export async function getProducts(brand?: ProductBrand): Promise<Product[]> {
  if (brand) {
    return productsState.filter((p) => p.brand === brand && p.is_active);
  }
  return productsState.filter((p) => p.is_active);
}

export async function getAllProductsAdmin(): Promise<Product[]> {
  return productsState;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const product = productsState.find((p) => p.slug === slug);
  return product || null;
}

export async function createProduct(productData: Omit<Product, 'id'>): Promise<Product> {
  const newProduct: Product = {
    ...productData,
    id: `prod-${Date.now()}`,
  };
  productsState = [newProduct, ...productsState];
  return newProduct;
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  const index = productsState.findIndex((p) => p.id === id);
  if (index === -1) return null;
  productsState[index] = { ...productsState[index], ...updates };
  return productsState[index];
}

export async function deleteProduct(id: string): Promise<boolean> {
  const initialLength = productsState.length;
  productsState = productsState.filter((p) => p.id !== id);
  return productsState.length < initialLength;
}

export async function getGallery(category?: string): Promise<GalleryItem[]> {
  if (category && category !== 'All') {
    return galleryState.filter((g) => g.category === category && g.is_active);
  }
  return galleryState.filter((g) => g.is_active);
}

export async function getAllGalleryAdmin(): Promise<GalleryItem[]> {
  return galleryState;
}

export async function createGalleryItem(itemData: Omit<GalleryItem, 'id'>): Promise<GalleryItem> {
  const newItem: GalleryItem = {
    ...itemData,
    id: `gal-${Date.now()}`,
  };
  galleryState = [newItem, ...galleryState];
  return newItem;
}

export async function deleteGalleryItem(id: string): Promise<boolean> {
  const initialLength = galleryState.length;
  galleryState = galleryState.filter((g) => g.id !== id);
  return galleryState.length < initialLength;
}

export async function getOffers(): Promise<Offer[]> {
  return offersState.filter((o) => o.is_active);
}

export async function getAllOffersAdmin(): Promise<Offer[]> {
  return offersState;
}

export async function createOffer(offerData: Omit<Offer, 'id'>): Promise<Offer> {
  const newOffer: Offer = {
    ...offerData,
    id: `off-${Date.now()}`,
  };
  offersState = [newOffer, ...offersState];
  return newOffer;
}

export async function updateOffer(id: string, updates: Partial<Offer>): Promise<Offer | null> {
  const index = offersState.findIndex((o) => o.id === id);
  if (index === -1) return null;
  offersState[index] = { ...offersState[index], ...updates };
  return offersState[index];
}

export async function deleteOffer(id: string): Promise<boolean> {
  const initialLength = offersState.length;
  offersState = offersState.filter((o) => o.id !== id);
  return offersState.length < initialLength;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonialsState.filter((t) => t.is_approved !== false);
}

export async function getAllTestimonialsAdmin(): Promise<Testimonial[]> {
  return testimonialsState;
}

export async function createTestimonial(testData: Omit<Testimonial, 'id'>): Promise<Testimonial> {
  const newTestimonial: Testimonial = {
    ...testData,
    id: `test-${Date.now()}`,
  };
  testimonialsState = [newTestimonial, ...testimonialsState];
  return newTestimonial;
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  const initialLength = testimonialsState.length;
  testimonialsState = testimonialsState.filter((t) => t.id !== id);
  return testimonialsState.length < initialLength;
}

// Appointment Management
export async function getAppointments(status?: AppointmentStatus): Promise<Appointment[]> {
  if (status) {
    return appointmentsState.filter((a) => a.status === status);
  }
  return appointmentsState;
}

export async function getAppointmentByReference(reference: string): Promise<Appointment | null> {
  return appointmentsState.find((a) => a.booking_reference === reference) || null;
}

export interface CreateAppointmentInput {
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  service_id: string;
  service_name: string;
  category_name?: string;
  preferred_date: string;
  preferred_time_slot: string;
  notes?: string;
}

export async function createAppointment(input: CreateAppointmentInput): Promise<Appointment> {
  // Check for conflict: prevent overlapping confirmed appointments on same date & time slot
  const isConflict = appointmentsState.some(
    (a) =>
      a.status === 'confirmed' &&
      a.preferred_date === input.preferred_date &&
      a.preferred_time_slot === input.preferred_time_slot
  );

  const newAppointment: Appointment = {
    id: `apt-${Date.now()}`,
    booking_reference: generateBookingReference(),
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_email: input.customer_email,
    service_id: input.service_id,
    service_name: input.service_name,
    category_name: input.category_name,
    preferred_date: input.preferred_date,
    preferred_time_slot: input.preferred_time_slot,
    notes: input.notes,
    status: 'pending', // Starts strictly as pending request!
    admin_notes: isConflict
      ? 'Attention: Another confirmed appointment exists at this slot.'
      : undefined,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  appointmentsState = [newAppointment, ...appointmentsState];

  // Also record/update customer profile
  const existingCust = customersState.find((c) => c.phone === input.customer_phone);
  if (existingCust) {
    existingCust.total_visits += 1;
    existingCust.last_visit = input.preferred_date;
  } else {
    customersState.push({
      id: `cust-${Date.now()}`,
      full_name: input.customer_name,
      phone: input.customer_phone,
      email: input.customer_email,
      membership_tier: 'Bronze',
      loyalty_points: 50,
      total_visits: 1,
      last_visit: input.preferred_date,
    });
  }

  return newAppointment;
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
  admin_notes?: string
): Promise<Appointment | null> {
  const index = appointmentsState.findIndex((a) => a.id === id);
  if (index === -1) return null;

  appointmentsState[index] = {
    ...appointmentsState[index],
    status,
    admin_notes: admin_notes !== undefined ? admin_notes : appointmentsState[index].admin_notes,
    updated_at: new Date().toISOString(),
  };

  return appointmentsState[index];
}

export async function rescheduleAppointment(
  id: string,
  newDate: string,
  newTimeSlot: string,
  admin_notes?: string
): Promise<Appointment | null> {
  const index = appointmentsState.findIndex((a) => a.id === id);
  if (index === -1) return null;

  appointmentsState[index] = {
    ...appointmentsState[index],
    preferred_date: newDate,
    preferred_time_slot: newTimeSlot,
    admin_notes: admin_notes || `Rescheduled to ${newDate} at ${newTimeSlot}`,
    updated_at: new Date().toISOString(),
  };

  return appointmentsState[index];
}

// Customers & Enquiries
export async function getCustomers(): Promise<CustomerRecord[]> {
  return customersState;
}

export async function getCustomerByPhone(phone: string): Promise<CustomerRecord | null> {
  return customersState.find((c) => c.phone === phone) || null;
}

export async function createEnquiry(
  enquiryData: Omit<Enquiry, 'id' | 'status' | 'created_at'>
): Promise<Enquiry> {
  const newEnquiry: Enquiry = {
    ...enquiryData,
    id: `enq-${Date.now()}`,
    status: 'new',
    created_at: new Date().toISOString(),
  };
  enquiriesState = [newEnquiry, ...enquiriesState];
  return newEnquiry;
}

export async function getEnquiries(): Promise<Enquiry[]> {
  return enquiriesState;
}

export async function updateEnquiryStatus(
  id: string,
  status: 'new' | 'contacted' | 'resolved' | 'archived',
  admin_notes?: string
): Promise<Enquiry | null> {
  const index = enquiriesState.findIndex((e) => e.id === id);
  if (index === -1) return null;
  enquiriesState[index] = {
    ...enquiriesState[index],
    status,
    admin_notes: admin_notes !== undefined ? admin_notes : enquiriesState[index].admin_notes,
  };
  return enquiriesState[index];
}

export async function createGiftCard(
  cardData: Omit<GiftCardRequest, 'id' | 'voucher_code' | 'status' | 'created_at'>
): Promise<GiftCardRequest> {
  const newCard: GiftCardRequest = {
    ...cardData,
    id: `gift-${Date.now()}`,
    voucher_code: generateVoucherCode(),
    status: 'pending_enquiry',
    created_at: new Date().toISOString(),
  };
  giftCardsState = [newCard, ...giftCardsState];
  return newCard;
}

export async function getGiftCards(): Promise<GiftCardRequest[]> {
  return giftCardsState;
}
