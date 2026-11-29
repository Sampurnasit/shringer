# 🌸 NEW SHRINGER — DIGITAL TRANSFORMATION PLATFORM
### Ladies' Beauty Salon, Aroma Wonder, Upahar Boutique & Holistic Wellness
**Established 1987 • Kolkata, West Bengal, India**

---

## 🌟 Executive Summary & Transformation Overview

This repository represents the complete digital transformation of **New Shringer** (`https://www.newshringer.in/`), an esteemed Kolkata institution founded in 1987 by **Mrs. Anjali Basak**. 

Moving far beyond a simple visual redesign or static mockup, this project delivers a **full-stack, production-ready web application** combining:
- A luxury editorial frontend tailored to discerning women in Kolkata
- A **Smart Multi-Step Appointment Booking System** with live status management and collision prevention
- A comprehensive **Admin Dashboard** (`/admin`) for operational salon oversight
- An interactive **Beauty Consultation Quiz**
- Dynamic **Digital Gift Cards** with live visual card preview
- An extensible **Customer Loyalty & Membership System**
- Dedicated microsite sections for **Aroma Wonder** (in-house herbal aromatherapy skincare) and **Upahar** (Bengal handloom sarees, kurtis, and Dokra handicrafts)
- Guided **Holistic Wellness** ("Know Yourself" life counselling, guided yoga, meditation)
- Contextual **WhatsApp Helpline Integration**
- Production-grade **PostgreSQL / Supabase Schema** with Row Level Security (RLS) policies and seed data
- Advanced local SEO, Schema.org `BeautySalon` structured data, dynamic XML sitemaps, and security hardening

---

## 🏛️ Verified Business Information

| Attribute | Verified Salon Information |
| :--- | :--- |
| **Brand Name** | **New Shringer** (New Shringer Ladies Salon & Beauty Parlour) |
| **Founder & Director** | **Mrs. Anjali Basak** |
| **Year Established** | **1987** (38+ Years of Continuous Service) |
| **Location** | **P-282/C, Narkeldanga Main Road**, Near Phool Bagan Metro Station, Opposite Suraksha Diagnostic, Beleghata / Kankurgachi, Kolkata, West Bengal - 700054 |
| **Telephone** | `+91 92312 76329` / `+91 92316 77569` / `+91 94329 12812` |
| **WhatsApp Number** | `919231276329` |
| **Official Email** | `anjali_basak70@yahoo.com` |
| **Salon Hours** | **Monday – Sunday: 10:00 AM – 8:30 PM (Open all 7 Days)** |
| **In-House Brands** | **Aroma Wonder** (Herbal Aromatherapy Line) & **Upahar** (Handloom & Gift Shop) |

---

## 🎨 Luxury Brand Identity & Design System

The visual identity was designed to project understated feminine luxury, calm sanctuary, and trusted Bengali heritage.

### Color Palette
- **Warm Ivory (`#F8F4EE`)**: Primary background canvas, evoking organic calm and space
- **Champagne Gold (`#D8BD91`)**: Primary accent, badges, buttons, and glowing borders
- **Deep Espresso (`#29221F`)**: Deep typography, hero sections, and admin navigation
- **Dusty Rose (`#C99D9A`)**: Bridal accents and special occasion highlights
- **Muted Sage (`#9BA58E`)**: Herbal skincare and holistic wellness accents
- **Pure White (`#FFFFFF`)**: Card surfaces and clean elevation layers

### Typography Hierarchy
- **Editorial Headings**: `Cormorant Garamond` & `Playfair Display` serif typography
- **Body & Navigation**: `Manrope` & `Inter` geometric sans-serif for crystal-clear readability

---

## 🗺️ Complete Website Structure

### Public Pages
1. **Homepage (`/`)**:
   - Full-width editorial hero with headline: *"Rediscover the Beauty of Being You"*
   - Heritage section detailing Mrs. Anjali Basak's journey since 1987
   - Featured treatments (Skin, Hair, Bridal, Nails, Spa, Wellness)
   - Why Choose Us (38+ years legacy, proprietary herbal formulas, holistic care)
   - Royal Bengali Bridal showcase & consultation triggers
   - Interactive Before-and-After image comparison sliders
   - Aroma Wonder herbal products showcase
   - Upahar Bengal handloom and handicraft showcase
   - Holistic Wellness preview ("Know Yourself" programme)
   - Authentic Google Reviews & verified guest feedback
   - Seasonal packages & limited-time offers
   - Interactive Google Map embed, verified address, and Phoolbagan Metro directions
2. **About Us (`/about`)**:
   - Emotional brand storytelling, founder's philosophy, and interactive timeline from 1987 to present
3. **Services Catalogue (`/services` and `/services/[slug]`)**:
   - Categorized directory, filterable navigation, pricing, session duration, ritual benefits, and dedicated detail pages
4. **Bridal Studio (`/bridal`)**:
   - Royal Bengali bridal artistry, traditional Chandan designs, Mukut fixing, Banarasi pleating, 16-hour HD makeup, and consultation booking form
5. **Visual Gallery (`/gallery`)**:
   - Masonry layout, category filters, interactive zoom lightbox
6. **Aroma Wonder (`/aroma-wonder`)**:
   - Dedicated herbal microsite, botanical philosophy, product catalog, and WhatsApp order triggers
7. **Upahar Boutique (`/upahar`)**:
   - Bengal handloom Tussar sarees, block-printed cotton kurtis, and Dokra brass figurines
8. **Holistic Wellness (`/wellness`)**:
   - Guided yoga, meditation, and confidential "Know Yourself" life counselling
9. **Seasonal Offers (`/offers`)**:
   - Dynamic festive promotions, bridal packages, and inclusions
10. **Contact Us (`/contact`)**:
    - Verified contact details, hours, interactive inquiry form, and Google Map
11. **Smart Appointment Booking (`/book`)**:
    - 5-step multi-stage booking system (Service → Date → Time Slot → Details → Confirmation)
12. **Beauty Consultation Quiz (`/quiz`)**:
    - Interactive 3-question diagnostic recommender
13. **Digital Gift Cards (`/gift-cards`)**:
    - Voucher amount selector with live visual luxury gift card preview
14. **Customer Loyalty (`/loyalty`)**:
    - Member phone number lookup, tier benefits (Bronze, Silver, Gold, Platinum), and points balance
15. **Legal**:
    - Privacy Policy (`/privacy`) and Terms & Conditions (`/terms`)

---

## 🔒 Admin Dashboard (`/admin`)

Access the secure management portal at:
```
http://localhost:3000/admin
```

### Demo Credentials
- **Email**: `admin@newshringer.in` (or `anjali_basak70@yahoo.com`)
- **Password**: `Admin@1987` (or `NewShringer@2024`)

### Admin Modules
1. **Overview**: Real-time KPI counters (Pending, Confirmed, Completed, Services, Enquiries) and recent bookings table.
2. **Appointment Management (`/admin/appointments`)**: Filter by status, approve/reject requests, reschedule date and slot, view client notes, and one-click WhatsApp client contact.
3. **Service Management (`/admin/services`)**: Add, edit, delete services, adjust pricing, duration, and feature tags.
4. **Product Management (`/admin/products`)**: Manage Aroma Wonder & Upahar inventory, update pricing, descriptions, and stock status.
5. **Gallery Management (`/admin/gallery`)**: Add new photographs with category tagging and manage portfolio.
6. **Offers Management (`/admin/offers`)**: Create seasonal promotions and manage validity dates.
7. **Customer Directory (`/admin/customers`)**: View client history, visit counts, membership tiers, and loyalty points.
8. **Reviews Management (`/admin/reviews`)**: Curate verified testimonials.
9. **Website Settings (`/admin/settings`)**: Update salon contact details, WhatsApp number, business hours, and announcement banner.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router, Server Components & Route Handlers)
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS with custom luxury tokens
- **Icons**: Lucide React
- **Animations**: Framer Motion & CSS keyframe transitions
- **Database & Auth**: PostgreSQL / Supabase with local resilient state fallback
- **Validation**: Zod & Form Handlers

---

## 🗄️ Database Architecture & Setup

The project includes complete PostgreSQL schema migrations and seed scripts located in `supabase/`:
- `supabase/schema.sql`: 17 relational tables, foreign keys, constraints, and Row Level Security policies.
- `supabase/seed.sql`: Verified initial data for New Shringer, Aroma Wonder products, Upahar items, and authentic client reviews.

### Supabase Connection (Optional)
To connect to your live Supabase cloud project:
1. Copy `.env.example` to `.env.local`
2. Fill in:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
3. Run the SQL scripts in your Supabase SQL Editor.

*(Note: If Supabase credentials are not provided, the application runs seamlessly out-of-the-box using its built-in resilient in-memory repository layer!)*

---

## 🚀 Running the Project Locally

### 1. Install Dependencies
```bash
pnpm install
# or: npm install
```

### 2. Run the Development Server
```bash
pnpm run dev
# or: npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the public website.

### 3. Production Build & Test
```bash
pnpm run build
pnpm start
```

---

## 🔍 SEO & Local Search Optimization

- **Schema.org Structured Data**: Integrated `BeautySalon` JSON-LD with geo-coordinates, verified hours (10:00 - 20:30), address in Phoolbagan, phone numbers, and founder details.
- **Dynamic Sitemap**: Auto-generated `sitemap.xml` listing all static pages and individual service URLs.
- **Robots.txt**: Auto-generated `robots.txt` disallowing private administrative and API routes.
- **OpenGraph & Twitter Cards**: High-definition social sharing cards.
- **Target Keywords**: Ladies salon in Kolkata, Beauty parlour Phoolbagan, Bengali bridal makeup Kolkata, Aroma Wonder herbal products, Hydra facial Phoolbagan.

---
© 1987 – Present, New Shringer. Designed with elegance for Kolkata's discerning women.
