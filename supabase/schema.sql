-- ==============================================================================
-- NEW SHRINGER - PRODUCTION DATABASE SCHEMA (PostgreSQL / Supabase)
-- Ladies Beauty Salon, Aroma Wonder, Upahar & Holistic Wellness
-- Established: 1987 | Kolkata, West Bengal, India
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. WEBSITE SETTINGS & BRAND CONFIGURATION
CREATE TABLE IF NOT EXISTS website_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    salon_name VARCHAR(255) NOT NULL DEFAULT 'New Shringer',
    tagline VARCHAR(255) DEFAULT 'Rediscover the Beauty of Being You',
    established_year INT DEFAULT 1987,
    founder_name VARCHAR(255) DEFAULT 'Mrs. Anjali Basak',
    address_line1 VARCHAR(255) DEFAULT 'P-282/C, Narkeldanga Main Road',
    address_line2 VARCHAR(255) DEFAULT 'Near Phool Bagan Metro Station, Opposite Suraksha Diagnostic',
    locality VARCHAR(100) DEFAULT 'Beleghata / Kankurgachi',
    city VARCHAR(100) DEFAULT 'Kolkata',
    state VARCHAR(100) DEFAULT 'West Bengal',
    postal_code VARCHAR(20) DEFAULT '700054',
    country VARCHAR(100) DEFAULT 'India',
    primary_phone VARCHAR(50) DEFAULT '+91 92312 76329',
    secondary_phone VARCHAR(50) DEFAULT '+91 92316 77569',
    alternate_phone VARCHAR(50) DEFAULT '+91 94329 12812',
    whatsapp_number VARCHAR(50) DEFAULT '919231276329',
    email VARCHAR(255) DEFAULT 'anjali_basak70@yahoo.com',
    opening_time VARCHAR(20) DEFAULT '10:00 AM',
    closing_time VARCHAR(20) DEFAULT '08:30 PM',
    days_open VARCHAR(255) DEFAULT 'Monday – Sunday (All 7 Days)',
    google_maps_embed_url TEXT DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.1485608316824!2d88.3887413!3d22.5735165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027661b17b6dc1%3A0xe54e6012678da47f!2sPhoolbagan%20Metro%20Station!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    hero_headline TEXT DEFAULT 'Rediscover the Beauty of Being You.',
    hero_subheadline TEXT DEFAULT 'Where timeless beauty meets modern care. Experience beauty, wellness and a little time just for yourself.',
    announcement_banner TEXT DEFAULT 'Special bridal and festive packages available. Call or book your consultation online.',
    announcement_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. ADMIN USERS
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin' CHECK (role IN ('superadmin', 'admin', 'manager', 'receptionist')),
    phone VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. SERVICE CATEGORIES
CREATE TABLE IF NOT EXISTS service_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    icon_name VARCHAR(100),
    cover_image TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. SERVICES
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES service_categories(id) ON DELETE SET NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    short_description TEXT,
    full_description TEXT,
    price_type VARCHAR(50) DEFAULT 'starting_at' CHECK (price_type IN ('fixed', 'starting_at', 'consultation_based', 'package')),
    price DECIMAL(10, 2), -- Nullable if strictly inquiry or verified offline
    price_display VARCHAR(100) DEFAULT 'On Consultation / Starting at Salon',
    duration_minutes INT DEFAULT 45,
    is_featured BOOLEAN DEFAULT false,
    is_bridal_special BOOLEAN DEFAULT false,
    is_wellness BOOLEAN DEFAULT false,
    image_url TEXT,
    benefits TEXT[],
    ideal_for TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CUSTOMERS
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255),
    notes TEXT,
    membership_tier VARCHAR(50) DEFAULT 'Bronze' CHECK (membership_tier IN ('Bronze', 'Silver', 'Gold', 'Platinum')),
    loyalty_points INT DEFAULT 0,
    total_visits INT DEFAULT 0,
    last_visit TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. APPOINTMENTS
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_reference VARCHAR(50) UNIQUE NOT NULL,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    customer_email VARCHAR(255),
    service_id UUID REFERENCES services(id) ON DELETE SET NULL,
    service_name VARCHAR(255) NOT NULL,
    category_name VARCHAR(100),
    preferred_date DATE NOT NULL,
    preferred_time_slot VARCHAR(50) NOT NULL,
    notes TEXT,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled', 'rejected')),
    admin_notes TEXT,
    rescheduled_from TIMESTAMPTZ,
    confirmed_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. BUSINESS AVAILABILITY & TIME SLOTS
CREATE TABLE IF NOT EXISTS business_availability (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0 = Sunday, 1 = Monday, etc.
    is_open BOOLEAN DEFAULT true,
    start_time TIME DEFAULT '10:00:00',
    end_time TIME DEFAULT '20:30:00',
    slot_interval_minutes INT DEFAULT 60,
    max_concurrent_bookings INT DEFAULT 3,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. BLOCKED SLOTS (Holidays, private bridal sessions, maintenance)
CREATE TABLE IF NOT EXISTS blocked_slots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    blocked_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    is_all_day BOOLEAN DEFAULT false,
    reason VARCHAR(255) NOT NULL,
    created_by VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. GALLERY IMAGES
CREATE TABLE IF NOT EXISTS gallery_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL CHECK (category IN ('Bridal Makeup', 'Hair Transformations', 'Hair Styling', 'Skin Treatments', 'Nail Art', 'Salon Interior', 'Events and Celebrations')),
    image_url TEXT NOT NULL,
    thumbnail_url TEXT,
    caption TEXT,
    is_before_after BOOLEAN DEFAULT false,
    before_image_url TEXT,
    after_image_url TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. PRODUCT CATEGORIES (Aroma Wonder & Upahar)
CREATE TABLE IF NOT EXISTS product_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand VARCHAR(100) NOT NULL CHECK (brand IN ('Aroma Wonder', 'Upahar')),
    slug VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    image_url TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. PRODUCTS (Aroma Wonder formulations & Upahar gifts)
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand VARCHAR(100) NOT NULL CHECK (brand IN ('Aroma Wonder', 'Upahar')),
    category_id UUID REFERENCES product_categories(id) ON DELETE SET NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    short_description TEXT,
    full_description TEXT,
    ingredients_or_materials TEXT,
    usage_instructions TEXT,
    size_or_dimensions VARCHAR(100),
    price DECIMAL(10, 2), -- Nullable if inquiry only
    price_display VARCHAR(100) DEFAULT 'Enquire on WhatsApp / In Salon',
    is_in_stock BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    image_url TEXT,
    gallery_urls TEXT[],
    whatsapp_inquiry_message TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. OFFERS AND PACKAGES
CREATE TABLE IF NOT EXISTS offers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    badge_label VARCHAR(100) DEFAULT 'Limited Time Offer',
    description TEXT NOT NULL,
    offer_type VARCHAR(50) DEFAULT 'package' CHECK (offer_type IN ('seasonal', 'bridal', 'festival', 'membership', 'package')),
    discount_text VARCHAR(100),
    valid_from DATE DEFAULT CURRENT_DATE,
    valid_until DATE,
    terms_conditions TEXT[],
    applicable_services TEXT[],
    image_url TEXT,
    cta_text VARCHAR(100) DEFAULT 'Enquire & Book',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. TESTIMONIALS & REVIEWS
CREATE TABLE IF NOT EXISTS testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_name VARCHAR(255) NOT NULL,
    location_or_service VARCHAR(255) DEFAULT 'Kolkata Customer',
    rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT NOT NULL,
    source VARCHAR(50) DEFAULT 'Google Review' CHECK (source IN ('Google Review', 'Client Feedback', 'Verified Salon Guest')),
    service_experienced VARCHAR(255),
    review_date DATE DEFAULT CURRENT_DATE,
    is_featured BOOLEAN DEFAULT true,
    is_verified BOOLEAN DEFAULT true,
    is_approved BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. DIGITAL GIFT CARDS
CREATE TABLE IF NOT EXISTS gift_cards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    voucher_code VARCHAR(50) UNIQUE NOT NULL,
    sender_name VARCHAR(255) NOT NULL,
    sender_email VARCHAR(255),
    sender_phone VARCHAR(50) NOT NULL,
    recipient_name VARCHAR(255) NOT NULL,
    recipient_email VARCHAR(255),
    recipient_phone VARCHAR(50),
    amount DECIMAL(10, 2) NOT NULL,
    personal_message TEXT,
    status VARCHAR(50) DEFAULT 'pending_enquiry' CHECK (status IN ('pending_enquiry', 'confirmed', 'redeemed', 'expired')),
    expiry_date DATE,
    redeemed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. MEMBERSHIPS & LOYALTY TRANSACTIONS
CREATE TABLE IF NOT EXISTS loyalty_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    appointment_id UUID REFERENCES appointments(id) ON DELETE SET NULL,
    points_change INT NOT NULL,
    transaction_type VARCHAR(50) CHECK (transaction_type IN ('earned_visit', 'redeemed_discount', 'bonus_birthday', 'manual_adjustment')),
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. GENERAL ENQUIRIES (Contact Form, Bridal Form, Wellness Form)
CREATE TABLE IF NOT EXISTS enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enquiry_type VARCHAR(50) DEFAULT 'general' CHECK (enquiry_type IN ('general', 'bridal', 'wellness', 'aroma_wonder', 'upahar', 'gift_card')),
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255),
    subject VARCHAR(255),
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'resolved', 'archived')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category_id);
CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(preferred_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);
CREATE INDEX IF NOT EXISTS idx_appointments_customer ON appointments(customer_id);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_gallery_category ON gallery_images(category);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE gift_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Public read website_settings" ON website_settings FOR SELECT USING (true);
CREATE POLICY "Public read service_categories" ON service_categories FOR SELECT USING (is_active = true);
CREATE POLICY "Public read services" ON services FOR SELECT USING (is_active = true);
CREATE POLICY "Public read gallery_images" ON gallery_images FOR SELECT USING (is_active = true);
CREATE POLICY "Public read product_categories" ON product_categories FOR SELECT USING (is_active = true);
CREATE POLICY "Public read products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Public read offers" ON offers FOR SELECT USING (is_active = true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT USING (is_approved = true);

-- Public Insert Policies (Bookings & Enquiries)
CREATE POLICY "Public insert appointments" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Public insert enquiries" ON enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Public insert gift_cards" ON gift_cards FOR INSERT WITH CHECK (true);
