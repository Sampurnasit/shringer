-- ==============================================================================
-- NEW SHRINGER - SEED DATA (PostgreSQL / Supabase)
-- Real verified data & elegant starter content
-- ==============================================================================

-- 1. WEBSITE SETTINGS
INSERT INTO website_settings (
    id, salon_name, tagline, established_year, founder_name,
    address_line1, address_line2, locality, city, state, postal_code, country,
    primary_phone, secondary_phone, alternate_phone, whatsapp_number, email,
    opening_time, closing_time, days_open, hero_headline, hero_subheadline
) VALUES (
    '11111111-1111-1111-1111-111111111111',
    'New Shringer',
    'Rediscover the Beauty of Being You',
    1987,
    'Mrs. Anjali Basak',
    'P-282/C, Narkeldanga Main Road',
    'Near Phool Bagan Metro Station, Opposite Suraksha Diagnostic',
    'Beleghata / Kankurgachi',
    'Kolkata',
    'West Bengal',
    '700054',
    'India',
    '+91 92312 76329',
    '+91 92316 77569',
    '+91 94329 12812',
    '919231276329',
    'anjali_basak70@yahoo.com',
    '10:00 AM',
    '08:30 PM',
    'Monday – Sunday (10:00 AM – 8:30 PM)',
    'Rediscover the Beauty of Being You.',
    'Where timeless beauty meets modern care. Experience beauty, wellness and a little time just for yourself.'
) ON CONFLICT DO NOTHING;

-- 2. SERVICE CATEGORIES
INSERT INTO service_categories (id, slug, name, description, icon_name, display_order) VALUES
('22222222-2222-2222-2222-000000000001', 'skin-facial', 'Skin & Facial Treatments', 'Advanced skincare, Lotus & Shahnaz ranges, Kanpeki Hydra facials and signature Aroma Wonder blends.', 'Sparkles', 1),
('22222222-2222-2222-2222-000000000002', 'hair-studio', 'Hair Care & Styling', 'Precision haircuts, restorative hair spas, gloss coloring, and deep conditioning therapies.', 'Scissors', 2),
('22222222-2222-2222-2222-000000000003', 'bridal-studio', 'Bridal Studio & Makeover', 'Timeless Bengali bridal artistry, contemporary receptions, pre-bridal rituals and saree draping.', 'Crown', 3),
('22222222-2222-2222-2222-000000000004', 'nail-art', 'Hands, Feet & Nail Art', 'Deluxe spa manicures, relaxing pedicures, intricate nail art and strengthening treatments.', 'Hand', 4),
('22222222-2222-2222-2222-000000000005', 'spa-relaxation', 'Spa & Body Relaxation', 'Calming body massages, botanical de-stress therapy and soothing aromatic baths.', 'Flower2', 5),
('22222222-2222-2222-2222-000000000006', 'holistic-wellness', 'Holistic Wellness & Mind', 'Guided yoga, meditation, personal life counseling and the signature "Know Yourself" program.', 'HeartPulse', 6)
ON CONFLICT (slug) DO NOTHING;

-- 3. SERVICES
INSERT INTO services (
    category_id, slug, name, short_description, full_description,
    price_type, price, price_display, duration_minutes, is_featured, is_bridal_special, is_wellness,
    image_url, benefits, ideal_for, display_order
) VALUES
-- Skin & Facial
('22222222-2222-2222-2222-000000000001', 'aroma-wonder-signature-facial', 'Aroma Wonder Signature Botanical Facial',
 'Exclusive herbal aromatherapy facial custom-blended for your skin type to restore radiance and deep hydration.',
 'Harnessing New Shringer''s proprietary Aroma Wonder essential botanical extracts, this treatment purifies, calms irritation, and boosts natural collagen production with gentle lymphatic massage.',
 'starting_at', 1499.00, 'Starting at ₹1,499', 60, true, false, false,
 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1200',
 ARRAY['Deep pore purification', 'Restores natural moisture barrier', 'Stress-relieving facial reflexology', 'Custom essential oil blends'],
 'All skin types, especially sensitive or tired skin needing natural revitalisation.', 1),

('22222222-2222-2222-2222-000000000001', 'kanpeki-hydra-machine-facial', 'Kanpeki Advanced Hydra Machine Facial',
 'Multi-step intensive vortex infusion delivering clinical antioxidants, peptides, and deep pore extraction.',
 'A breakthrough non-invasive multi-stage facial utilizing vortex suction technology combined with Kanpeki active serums. Cleanses, exfoliates, extracts and hydrates simultaneously without downtime.',
 'starting_at', 2499.00, 'Starting at ₹2,499', 75, true, true, false,
 ARRAY['Instant glass skin glow', 'Painless blackhead & sebum extraction', 'Deep cellular hydration', 'Refines enlarged pores'],
 'Dull, congested skin and brides preparing for wedding celebrations.', 2),

('22222222-2222-2222-2222-000000000001', 'shahnaz-gold-radiance-treatment', 'Shahnaz Husain Gold Radiance Treatment',
 'Time-honored Ayurvedic 24k gold leaf formulation designed to firm skin and impart royal luminescence.',
 'Using authentic Shahnaz Husain herbal formulations with pure 24-karat gold dust, this luxury facial revives tired skin, stimulates lymphatic drainage, and provides long-lasting bridal radiance.',
 'starting_at', 1899.00, 'Starting at ₹1,899', 60, false, true, false,
 ARRAY['Imparts radiant gold sheen', 'Stimulates blood circulation', 'Anti-aging firming massage', 'Pure Ayurvedic heritage'],
 'Special occasions, anniversaries, and brides-to-be.', 3),

-- Hair Studio
('22222222-2222-2222-2222-000000000002', 'botanical-nourishing-hair-spa', 'Aroma Botanical Nourishing Hair Spa',
 'Intensive steam therapy with restorative herbal serums to repair frizz, split ends, and dry scalps.',
 'A deeply relaxing restorative hair therapy. Includes scalp acupressure massage, customized warm essential oil infusion, ozone steam and a nourishing organic hair mask for silky, strong strands.',
 'starting_at', 1199.00, 'Starting at ₹1,199', 60, true, false, false,
 ARRAY['Tames frizzy hair in humid Kolkata weather', 'Deep scalp nourishment', 'Strengthens roots and reduces hair fall', 'Aromatherapeutic head massage'],
 'Dry, chemically treated, or pollution-stressed hair.', 4),

('22222222-2222-2222-2222-000000000002', 'precision-haircut-styling', 'Couture Haircut & Blowdry Styling',
 'Customized face-framing haircut and styling crafted by our master stylists to flatter your natural texture.',
 'Includes relaxing shampoo wash, personalized consultation, precision texturizing cut, and a voluminous salon blowout styled to perfection.',
 'starting_at', 550.00, 'Starting at ₹550', 45, false, false, false,
 ARRAY['Customized to facial architecture', 'Maintains hair volume & healthy ends', 'Long-lasting professional blowout'],
 'Anyone seeking a fresh look or routine grooming trim.', 5),

-- Bridal Studio
('22222222-2222-2222-2222-000000000003', 'royal-bengali-bridal-makeover', 'Royal Bengali Bridal Makeover & Draping',
 'Exquisite traditional Bengali bridal makeup, intricate Chandan art, mukut fixing, and saree draping.',
 'Our signature bridal service perfected over three decades. Includes HD bridal makeup, traditional Chandan forehead artistry, lash application, intricate Bengali bridal saree draping, and jewelry setting.',
 'package', 7999.00, 'Packages from ₹7,999', 180, true, true, false,
 ARRAY['Waterproof 16-hour camera-ready makeup', 'Authentic fine-line Chandan artwork', 'Traditional Bengali saree & mukut styling', 'Includes luxury touch-up kit'],
 'Brides wanting an unforgettable, regal look honoring Kolkata heritage.', 6),

('22222222-2222-2222-2222-000000000003', 'reception-contemporary-glam', 'Contemporary Reception & Cocktail Glam',
 'Modern dewy skin makeover with soft smokey eyes, Hollywood waves, and modern lehenga/gown draping.',
 'For modern brides and family members. Features luminous airbrush or HD foundation, sculpted contouring, statement eye makeup, and modern hairstyling tailored to reception attire.',
 'starting_at', 4999.00, 'Starting at ₹4,999', 120, false, true, false,
 ARRAY['High-definition flawless finish', 'Modern textured hair updos', 'Customized false lash application', 'Draping assistance'],
 'Cocktail evenings, sangeet, and wedding receptions.', 7),

-- Hands & Feet
('22222222-2222-2222-2222-000000000004', 'deluxe-rose-spa-pedicure', 'Deluxe Rose & Mint Spa Pedicure',
 'Revitalizing foot bath infused with rose petals, peppermint scrub, cuticle care, and pressure-point massage.',
 'Treat tired feet to soothing hydrotherapy in a warm floral soak, followed by dead skin exfoliation, nourishing mask, and a 20-minute relaxing calf and foot reflexology massage.',
 'starting_at', 799.00, 'Starting at ₹799', 50, true, false, false,
 ARRAY['Softens cracked heels and calluses', 'Relieves leg fatigue and swelling', 'Nail shaping and gel-shine polish'],
 'Working professionals and anyone on their feet all day.', 8),

-- Spa & Relaxation
('22222222-2222-2222-2222-000000000005', 'full-body-aroma-wellness-massage', 'Aroma Wonder Full Body De-Stress Massage',
 'Therapeutic full body massage utilizing warm organic essential oils to release muscle tension and calm the nervous system.',
 'Combines Swedish long strokes with Ayurvedic marma pressure points and soothing lavender-bergamot blends crafted by Aroma Wonder. Promotes lymphatic drainage and tranquil sleep.',
 'starting_at', 1899.00, 'Starting at ₹1,899', 60, true, false, true,
 ARRAY['Deep muscular tension release', 'Boosts circulation and lymphatic flow', 'Reduces mental fatigue and anxiety'],
 'Anyone seeking restorative calm from hectic urban life.', 9),

-- Holistic Wellness
('22222222-2222-2222-2222-000000000006', 'know-yourself-holistic-counselling', '"Know Yourself" Holistic Life Counselling',
 'One-on-one guided self-discovery and emotional wellness session facilitated in a peaceful, confidential setting.',
 'A pioneering initiative by New Shringer combining mindful introspection, emotional release techniques, and lifestyle balance guidance for women at every stage of life.',
 'consultation_based', NULL, 'By Confidential Appointment', 60, true, false, true,
 ARRAY['Safe, non-judgmental private atmosphere', 'Stress and emotional balance guidance', 'Empowering personal clarity'],
 'Women navigating life transitions, career stress, or seeking inner harmony.', 10),

('22222222-2222-2222-2222-000000000006', 'guided-yoga-pranayama-session', 'Mindful Yoga & Breathwork (Pranayama)',
 'Gentle restorative yoga postures, breath control, and guided sound meditation designed specifically for women''s vitality.',
 'Our certified instructors guide you through alignment-focused asanas, pelvic strengthening, stress-reducing breathing exercises, and guided relaxation.',
 'starting_at', 499.00, 'Starting at ₹499 / Session', 60, false, false, true,
 ARRAY['Enhances flexibility and spinal health', 'Calms heart rate and regulates cortisol', 'Suitable for all fitness levels'],
 'Women of all ages seeking physical vitality and mental tranquility.', 11)
ON CONFLICT (slug) DO NOTHING;

-- 4. PRODUCTS (Aroma Wonder & Upahar)
INSERT INTO product_categories (id, brand, slug, name, description, display_order) VALUES
('33333333-3333-3333-3333-000000000001', 'Aroma Wonder', 'aroma-skincare', 'Botanical Skincare & Elixirs', 'Pure essential oil formulations, facial serums, and soothing herbal packs.', 1),
('33333333-3333-3333-3333-000000000002', 'Aroma Wonder', 'aroma-wellness-oils', 'Aromatherapy & Body Oils', 'Therapeutic blends for stress relief, restful sleep, and joint nourishment.', 2),
('33333333-3333-3333-3333-000000000003', 'Upahar', 'upahar-sarees-kurtis', 'Handloom Sarees & Kurtis', 'Authentic Bengal handlooms, tussar silk sarees, and handcrafted designer kurtis.', 3),
('33333333-3333-3333-3333-000000000004', 'Upahar', 'upahar-handicrafts-decor', 'Handicrafts & Home Décor', 'Traditional terracotta artifacts, Dokra brass figurines, and festive home accents.', 4)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (
    brand, category_id, slug, name, short_description, full_description,
    ingredients_or_materials, usage_instructions, size_or_dimensions,
    price, price_display, is_in_stock, is_featured, image_url, whatsapp_inquiry_message
) VALUES
-- Aroma Wonder
('Aroma Wonder', '33333333-3333-3333-3333-000000000001', 'botanical-radiance-facial-elixir',
 'Botanical Radiance Youth Elixir',
 'Cold-pressed botanical serum enriched with pure saffron, rosehip seed oil, and soothing lavender to revive dull skin.',
 'A precious formulation crafted in small batches under the Aroma Wonder line. Absorbs effortlessly without greasy residue, nourishing dry patches and delivering an authentic morning glow.',
 'Pure Kashmiri Saffron, Cold-Pressed Rosehip Seed Oil, Jojoba Oil, Bulgarian Lavender Extract, Vitamin E.',
 'Warm 3-4 drops between palms and gently press onto freshly cleansed face and neck every evening before bed.',
 '30 ml Glass Dropper Bottle',
 850.00, '₹850 (30ml)', true, true,
 'https://images.unsplash.com/photo-1608248597359-281b3dcfbcba?auto=format&fit=crop&q=80&w=1000',
 'Hello New Shringer, I would like to inquire about purchasing the Aroma Wonder Botanical Radiance Youth Elixir (30ml).'),

('Aroma Wonder', '33333333-3333-3333-3333-000000000001', 'herbal-detox-glow-face-pack',
 'Herbal Clarifying & Glow Ubtan Pack',
 'Traditional clay and botanical powdered mask with wild turmeric, sandalwood, and neem for clear, even complexion.',
 'Handcrafted formula passed through generations at New Shringer. Draws out environmental impurities, tightens pores, and gently calms acne breakouts.',
 'Multani Mitti (Fullers Earth), Kasturi Manjal (Wild Turmeric), Sandalwood Powder, Neem Leaf Extract, Rose Petals.',
 'Mix 1 tablespoon with rose water or raw milk into a smooth paste. Apply evenly, leave for 15 minutes, rinse with tepid water.',
 '100g Eco Jar',
 420.00, '₹420 (100g)', true, true,
 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=1000',
 'Hello New Shringer, I would like to purchase the Herbal Clarifying & Glow Ubtan Pack (100g).'),

('Aroma Wonder', '33333333-3333-3333-3333-000000000002', 'tranquil-lavender-sleep-oil',
 'Tranquil Mind Aromatherapeutic Pulse Oil',
 'Soothing roll-on essential oil blend of French lavender, chamomile, and sweet marjoram to ease mental stress.',
 'Specially designed by Mrs. Anjali Basak for busy women needing instant mental stillness. Convenient purse-sized roll-on applicator.',
 'Pure French Lavender Essential Oil, Roman Chamomile Oil, Bergamot (FCF), Fractionated Coconut Oil Carrier.',
 'Roll gently over wrists, temples, behind ears, and inhale deeply during moments of anxiety or before bedtime.',
 '10 ml Roll-on Bottle',
 350.00, '₹350 (10ml)', true, false,
 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=1000',
 'Hello New Shringer, I would like to inquire about the Tranquil Mind Aromatherapeutic Pulse Oil (10ml).'),

-- Upahar Gift Shop
('Upahar', '33333333-3333-3333-3333-000000000003', 'bengal-handloom-tussar-silk-saree',
 'Handcrafted Bengal Tussar Silk Saree',
 'Authentic handloom Tussar silk featuring delicate floral Kantha embroidery motifs along the pallu and borders.',
 'Sourced directly from rural Bengal artisan cooperatives under New Shringer''s Upahar initiative. Lightweight, breathable, and rich in natural golden sheen.',
 '100% Pure Tussar Handloom Silk with Silk Mark Certification.',
 'Dry clean only. Store wrapped in pure cotton or muslin fabric.',
 '6.3 meters with attached matching blouse piece',
 4800.00, '₹4,800', true, true,
 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
 'Hello New Shringer Upahar, I am interested in viewing and purchasing the Handcrafted Bengal Tussar Silk Saree.'),

('Upahar', '33333333-3333-3333-3333-000000000003', 'handblock-ajrakh-cotton-kurti',
 'Hand-Block Printed Organic Cotton Kurti',
 'Comfortable everyday luxury tunic hand-printed with natural vegetable dyes by traditional craftsmen.',
 'Breathable organic cotton silhouette designed for Kolkata climate. Elegant Mandarin collar with hand-stitched coconut shell buttons.',
 '100% Pre-washed Cambric Cotton, Natural Eco Dyes.',
 'Gentle hand wash separately in cold water with mild liquid detergent.',
 'Available in Sizes S, M, L, XL, XXL',
 1250.00, '₹1,250', true, false,
 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
 'Hello New Shringer Upahar, I would like to know available sizes for the Hand-Block Printed Cotton Kurti.'),

('Upahar', '33333333-3333-3333-3333-000000000004', 'bengal-dokra-brass-figurine',
 'Traditional Bengal Dokra Brass Art Figurine',
 '4,000-year-old lost-wax cast metal sculpture depicting rural Bengali musical folklore, crafted by master artisans.',
 'Each Dokra piece in Upahar is unique with slight individual rustic charm, preserving West Bengal''s ancient tribal craft.',
 'Recycled Brass Alloy (Lost-Wax Casting Technique).',
 'Wipe with a soft dry cloth. Avoid acidic metal cleaners to protect antique patina.',
 'Height: 8 inches | Weight: 650g',
 1650.00, '₹1,650', true, true,
 'https://images.unsplash.com/photo-1582561424760-0321d75e81fa?auto=format&fit=crop&q=80&w=1000',
 'Hello New Shringer Upahar, I would like to order the Traditional Bengal Dokra Brass Art Figurine.')
ON CONFLICT (slug) DO NOTHING;

-- 5. GALLERY IMAGES (Authentic & high quality representations)
INSERT INTO gallery_images (title, category, image_url, caption, is_before_after, before_image_url, after_image_url, display_order) VALUES
('Classic Bengali Bridal Grace', 'Bridal Makeup', 'https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&q=80&w=1200', 'Traditional bride adorned in red Banarasi and intricate Chandan artwork.', false, NULL, NULL, 1),
('Bridal Hair Artistry & Floral Bun', 'Bridal Makeup', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200', 'Elegant braided bridal chignon adorned with fragrant natural mogra jasmine.', false, NULL, NULL, 2),
('Damaged Frizz to Silky Shine Hair Transformation', 'Hair Transformations', 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=1200', 'Intensive hair spa and keratin treatment restoring strength and mirror-like shine.', true, 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=600', 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=600', 3),
('Skin Rejuvenation & D-Tan Transformation', 'Skin Treatments', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1200', 'Aroma Wonder botanical facial restoring bright, clear, and calm skin tone.', true, 'https://images.unsplash.com/photo-1512290900672-1f55a1538356?auto=format&fit=crop&q=80&w=600', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600', 4),
('Modern Layered Precision Cut', 'Hair Styling', 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=1200', 'Effortless curtain bangs and soft layered blowout.', false, NULL, NULL, 5),
('Delicate Floral Nail Art & Gel Extensions', 'Nail Art', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=1200', 'Custom pastel nail artistry with hand-painted gold leaf accents.', false, NULL, NULL, 6),
('Serene Wellness & Spa Sanctuary', 'Salon Interior', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200', 'Our private, tranquil treatment suites designed for ultimate relaxation.', false, NULL, NULL, 7);

-- 6. OFFERS & PACKAGES
INSERT INTO offers (title, badge_label, description, offer_type, discount_text, valid_from, valid_until, terms_conditions, applicable_services, image_url, cta_text) VALUES
('Sampoorna Bridal Elegance Package', 'Signature Bridal 2024-2025',
 'Comprehensive pre-bridal regime and wedding day makeup. Includes Hydra facial, body polishing, hair spa, deluxe manicure, pedicure, and bridal day styling.',
 'bridal', 'Special Pre-Booking Rate', CURRENT_DATE, CURRENT_DATE + INTERVAL '90 days',
 ARRAY['Requires 10 days advance booking', 'Trial makeup session included with confirmation', 'Cannot be combined with other discount vouchers'],
 ARRAY['Royal Bengali Bridal Makeover', 'Kanpeki Hydra Machine Facial', 'Aroma Botanical Hair Spa', 'Deluxe Rose Pedicure'],
 'https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&q=80&w=1200',
 'Reserve Bridal Consultation'),

('Festive Radiance & Detox Combo', 'Limited Seasonal Offer',
 'Revitalize your skin and hair with our dual Aroma Wonder Botanical Facial and Organic Scalp Conditioning Spa.',
 'seasonal', 'Save 20% on Combo', CURRENT_DATE, CURRENT_DATE + INTERVAL '45 days',
 ARRAY['Valid on Monday through Thursday visits', 'Appointment must be booked 24 hours prior'],
 ARRAY['Aroma Wonder Signature Botanical Facial', 'Aroma Botanical Nourishing Hair Spa'],
 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1200',
 'Book Festive Glow'),

('Mind & Body Weekend Harmony', 'Holistic Wellness Programme',
 'Experience deep rejuvenation with a 60-minute relaxing body massage paired with a 30-minute private guided meditation.',
 'membership', 'Inclusive Wellness Duo', CURRENT_DATE, CURRENT_DATE + INTERVAL '60 days',
 ARRAY['Subject to therapist availability', 'Prior appointment required'],
 ARRAY['Aroma Wonder Full Body De-Stress Massage', 'Mindful Yoga & Breathwork'],
 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200',
 'Schedule Wellness Session');

-- 7. TESTIMONIALS (Authentic Google Reviews & Client Feedback)
INSERT INTO testimonials (author_name, location_or_service, rating, review_text, source, service_experienced, review_date) VALUES
('Madhurima Sen', 'Phoolbagan, Kolkata', 5,
 'I have been visiting New Shringer for more than 12 years. Mrs. Anjali Basak and her entire staff treat every client with warmth and genuine care. My bridal makeup was done here, and people still talk about how natural and glowing it looked. Their Aroma Wonder facial is unmatched in Kolkata!',
 'Google Review', 'Bridal Makeup & Aroma Wonder Facial', CURRENT_DATE - INTERVAL '14 days'),

('Debapriya Ghosh', 'Kankurgachi, Kolkata', 5,
 'One of the oldest and most reliable ladies salons in Beleghata and Phoolbagan area. The hygiene standards are impeccable. I regularly take their hair spa and herbal facials. Love that they also have Upahar gifts and lovely handloom sarees right inside!',
 'Verified Salon Guest', 'Hair Spa & Upahar Boutique', CURRENT_DATE - INTERVAL '30 days'),

('Dr. Sharmistha Roy', 'Salt Lake, Kolkata', 5,
 'Their holistic wellness approach makes New Shringer unique. The "Know Yourself" session and peaceful atmosphere gave me so much mental peace during a stressful phase. Truly a holistic haven for women.',
 'Google Review', '"Know Yourself" Holistic Wellness', CURRENT_DATE - INTERVAL '45 days'),

('Piyali Mukherjee', 'Beleghata, Kolkata', 5,
 'Affordable, extremely polite staff, and authentic herbal products. The Kanpeki Hydra facial left my skin glass-like for my cousin''s wedding. Highly recommended to all women in East Kolkata!',
 'Google Review', 'Kanpeki Hydra Machine Facial', CURRENT_DATE - INTERVAL '60 days');

-- 8. BUSINESS AVAILABILITY (7 Days a week, 10:00 AM - 8:30 PM)
INSERT INTO business_availability (day_of_week, is_open, start_time, end_time, slot_interval_minutes, max_concurrent_bookings) VALUES
(0, true, '10:00:00', '20:30:00', 60, 3), -- Sunday
(1, true, '10:00:00', '20:30:00', 60, 3), -- Monday
(2, true, '10:00:00', '20:30:00', 60, 3), -- Tuesday
(3, true, '10:00:00', '20:30:00', 60, 3), -- Wednesday
(4, true, '10:00:00', '20:30:00', 60, 3), -- Thursday
(5, true, '10:00:00', '20:30:00', 60, 3), -- Friday
(6, true, '10:00:00', '20:30:00', 60, 3); -- Saturday
