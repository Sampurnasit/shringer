import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  Calendar,
  ArrowRight,
  Shield,
  Heart,
  Award,
  Users,
  Clock,
  MapPin,
  Phone,
  CheckCircle,
  Star,
  Quote,
  MessageCircle,
  Compass,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import ServiceCard from '@/components/common/ServiceCard';
import ProductCard from '@/components/common/ProductCard';
import BeforeAfterSlider from '@/components/common/BeforeAfterSlider';
import {
  getSettings,
  getCategories,
  getServices,
  getProducts,
  getOffers,
  getTestimonials,
  getGallery,
} from '@/lib/data/store';
import { getWhatsAppUrl } from '@/lib/utils';

export default async function HomePage() {
  const settings = await getSettings();
  const categories = await getCategories();
  const allServices = await getServices();
  const featuredServices = allServices.filter((s) => s.is_featured).slice(0, 6);
  const aromaProducts = (await getProducts('Aroma Wonder')).slice(0, 3);
  const upaharProducts = (await getProducts('Upahar')).slice(0, 3);
  const offers = (await getOffers()).slice(0, 3);
  const testimonials = (await getTestimonials()).slice(0, 4);
  const gallery = await getGallery();
  const beforeAfterItems = gallery.filter((g) => g.is_before_after && g.before_image_url && g.after_image_url);

  return (
    <div className="flex flex-col min-h-screen bg-pink-bg text-pink-dark">
      {/* 1. HERO SECTION - SOFT PETAL PINK LUXURY & EDITORIAL RADIANCE */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-[#FEF2F6] via-[#FDF0F4] to-[#FCE8F0] overflow-hidden text-pink-dark">
        {/* Editorial Background Image with Soft Radiant Fade */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=85&w=2000"
            alt="New Shringer Luxury Salon Ambiance"
            fill
            priority
            className="object-cover object-center opacity-15 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FEF2F6] via-[#FEF2F6]/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FEF2F6] via-transparent to-[#FEF2F6]/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-start justify-center">
          {/* Royal Heritage Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-pink-rose/50 text-pink-deep text-xs font-bold uppercase tracking-[0.2em] mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-deep" />
            <span>Kolkata Heritage Since {settings.established_year}</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-pink-dark max-w-3xl leading-[1.1] tracking-tight">
            Rediscover the <br className="hidden sm:inline" />
            <span className="pink-gradient-text italic font-normal">Beauty of Being You.</span>
          </h1>

          {/* Subtext */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-pink-muted max-w-2xl leading-relaxed font-normal">
            {settings.hero_subheadline}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2.5 bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white font-bold px-8 py-4 rounded-full shadow-pink-glow hover:shadow-luxury transition-all duration-300 text-sm tracking-wide border border-pink-rose/50"
            >
              <Calendar className="w-4 h-4 text-pink-dark" />
              <span>Book an Appointment</span>
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-pink-blush text-pink-dark font-semibold px-8 py-4 rounded-full border border-pink-rose/50 shadow-sm transition-all duration-300 text-sm"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4 text-pink-deep" />
            </Link>

            <Link
              href="/quiz"
              className="inline-flex items-center justify-center gap-2 text-pink-deep hover:text-pink-dark font-semibold px-4 py-2 text-xs sm:text-sm transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-deep" />
              <span>Take Beauty Quiz</span>
            </Link>
          </div>

          {/* Verified Stats Highlight */}
          <div className="mt-16 pt-8 border-t border-pink-rose/40 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 text-pink-dark w-full max-w-3xl">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-pink-deep">1987</p>
              <p className="text-xs text-pink-muted mt-1 font-semibold tracking-wide">Established Year</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-pink-deep">38+ Years</p>
              <p className="text-xs text-pink-muted mt-1 font-semibold tracking-wide">Holistic Experience</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-pink-deep">Ladies Only</p>
              <p className="text-xs text-pink-muted mt-1 font-semibold tracking-wide">Safe Sanctuary</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-pink-deep">Phoolbagan</p>
              <p className="text-xs text-pink-muted mt-1 font-semibold tracking-wide">Prime Kolkata Hub</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND HERITAGE & FOUNDER STORY */}
      <section className="py-20 md:py-28 bg-pink-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Image Composition */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-[480px] w-full rounded-2xl overflow-hidden shadow-luxury border-2 border-pink-rose/50">
                <Image
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000"
                  alt="Founder Mrs. Anjali Basak & New Shringer Heritage"
                  fill
                  className="object-cover object-top"
                />
              </div>

              {/* Floating Heritage Plaque */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-pink-burgundy text-white p-6 rounded-2xl shadow-luxury max-w-[260px] border-2 border-pink-rose/40">
                <p className="font-serif text-3xl font-bold text-pink-rose">1987</p>
                <p className="text-xs text-pink-blush mt-1 font-medium leading-relaxed">
                  Founded by Mrs. Anjali Basak in Phoolbagan, Kolkata.
                </p>
              </div>
            </div>

            {/* Right Story Text */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-pink-deep text-xs font-bold tracking-[0.25em] uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
                <span>Our Heritage & Philosophy</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-pink-burgundy leading-tight">
                More Than Three Decades of <br className="hidden sm:inline" />
                <span className="italic font-normal pink-gradient-text">Feminine Care & Trust.</span>
              </h2>

              <p className="mt-6 text-sm sm:text-base text-pink-muted leading-relaxed font-normal">
                In 1987, <strong className="text-pink-burgundy font-bold">Mrs. Anjali Basak</strong> envisioned a
                safe, tranquil sanctuary where women in Kolkata could experience beauty not as a superficial vanity,
                but as a restorative celebration of self-worth and well-being.
              </p>

              <p className="mt-4 text-sm sm:text-base text-pink-muted leading-relaxed font-normal">
                From precision hair therapies and bespoke Bengali bridal makeovers to our proprietary{' '}
                <strong className="text-pink-burgundy font-bold">Aroma Wonder</strong> herbal skincare,{' '}
                <strong className="text-pink-burgundy font-bold">Upahar</strong> handloom boutique, and guided holistic
                wellness sessions, New Shringer has nurtured generations of Kolkata families with unchanging personal care.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-pink-rose/40 shadow-sm">
                  <Shield className="w-5 h-5 text-pink-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-pink-burgundy uppercase tracking-wider">Ladies Exclusive</h4>
                    <p className="text-xs text-pink-muted mt-0.5 font-normal">
                      A serene, private and comfortable haven created exclusively for women.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-pink-rose/40 shadow-sm">
                  <Heart className="w-5 h-5 text-pink-deep flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-pink-burgundy uppercase tracking-wider">Holistic Wellness</h4>
                    <p className="text-xs text-pink-muted mt-0.5 font-normal">
                      Harmonizing external beauty with yoga, meditation, and life counselling.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-pink-burgundy font-bold text-sm hover:text-pink-primary transition-colors"
                >
                  <span>Read Founder's Full Story</span>
                  <ArrowRight className="w-4 h-4 text-pink-primary" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES */}
      <section className="py-20 md:py-28 bg-white border-y border-pink-rose/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Curated Treatments"
            title="Signature Beauty & Wellness Services"
            description="From clinical hydra facials and restorative hair spas to royal bridal artistry, explore our most beloved treatments."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-pink-glow text-sm"
            >
              <span>Explore All Salon Services</span>
              <ArrowRight className="w-4 h-4 text-pink-dark" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE NEW SHRINGER */}
      <section className="py-20 md:py-24 bg-subtle-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="The New Shringer Difference"
            title="Why Discerning Women Choose Us"
            description="Our three-decade reputation is built on authentic techniques, genuine care, and an unwavering focus on client comfort."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-sm hover:shadow-luxury-hover hover:border-pink-primary transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-pink-blush flex items-center justify-center text-pink-primary mb-6 shadow-sm border border-pink-rose/30">
                <Award className="w-6 h-6 text-pink-deep" />
              </div>
              <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-3">
                38+ Years Established Legacy
              </h3>
              <p className="text-sm text-pink-muted leading-relaxed font-normal">
                Operating continuously since 1987 in Kolkata, we have served multiple generations of women with
                uncompromised standards and personalized hospitality.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-sm hover:shadow-luxury-hover hover:border-pink-primary transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-pink-blush flex items-center justify-center text-pink-deep mb-6 shadow-sm border border-pink-rose/30">
                <Sparkles className="w-6 h-6 text-pink-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-3">
                Proprietary Herbal Formulations
              </h3>
              <p className="text-sm text-pink-muted leading-relaxed font-normal">
                Home to Aroma Wonder, our in-house line of pure essential oils and botanical skincare specially
                crafted for Eastern Indian skin and Kolkata weather.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-sm hover:shadow-luxury-hover hover:border-pink-primary transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-pink-blush flex items-center justify-center text-pink-berry mb-6 shadow-sm border border-pink-rose/30">
                <Compass className="w-6 h-6 text-pink-deep" />
              </div>
              <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-3">
                Complete Holistic Wellness
              </h3>
              <p className="text-sm text-pink-muted leading-relaxed font-normal">
                We go beyond exterior styling with private yoga guidance, meditation sessions, and our signature
                "Know Yourself" self-discovery counselling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BRIDAL STUDIO SHOWCASE */}
      <section className="py-20 md:py-28 bg-pink-burgundy text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-pink-rose text-xs font-semibold tracking-[0.25em] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
                <span>The Bridal Studio</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                Timeless Bengali Bridal Artistry & Modern Glamour.
              </h2>

              <p className="text-white/95 text-sm sm:text-base leading-relaxed font-normal">
                Every bride carries a unique legacy. At New Shringer, we honor traditional Bengali rituals with
                hand-painted Chandan art, mukut setting, and Banarasi saree draping, paired with flawless 16-hour HD
                makeup that looks radiant in person and on camera.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  'Bespoke Chandan forehead designs by master artists',
                  'Waterproof 16-hour camera-ready finishes',
                  'Pre-bridal skincare regimes (Hydra facials & body polishing)',
                  'Saree draping and jewelry alignment styling',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-white font-medium">
                    <CheckCircle className="w-4 h-4 text-pink-primary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/bridal"
                  className="inline-flex items-center justify-center gap-2 bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white font-bold px-8 py-3.5 rounded-full transition-colors text-sm shadow-pink-glow"
                >
                  <span>Explore Bridal Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/book?service=Royal+Bengali+Bridal+Makeover"
                  className="inline-flex items-center justify-center gap-2 border-2 border-pink-rose hover:bg-white/15 text-white font-semibold px-6 py-3.5 rounded-full transition-colors text-sm"
                >
                  <span>Book Bridal Consultation</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-2xl border-2 border-pink-rose/50">
                <Image
                  src="https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&q=80&w=1000"
                  alt="Traditional Bengali Bride Kolkata"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-2xl border-2 border-pink-rose/50 mt-8">
                <Image
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000"
                  alt="Bridal Hair Styling & Mogra Jasmine"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BEFORE & AFTER TRANSFORMATION SLIDER */}
      {beforeAfterItems.length > 0 && (
        <section className="py-20 md:py-28 bg-pink-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              subtitle="Visible Results"
              title="Real Transformations & Results"
              description="Authentic client transformations highlighting the restorative power of our signature treatments."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {beforeAfterItems.map((item) => (
                <BeforeAfterSlider
                  key={item.id}
                  beforeImage={item.before_image_url!}
                  afterImage={item.after_image_url!}
                  title={item.title}
                  description={item.caption}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. AROMA WONDER SHOWCASE */}
      <section className="py-20 md:py-28 bg-white border-y border-pink-rose/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-pink-deep text-xs font-bold tracking-[0.25em] uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
                <span>Herbal Aromatic Care</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-pink-burgundy">
                Aroma Wonder Botanical Line
              </h2>
              <p className="mt-3 text-sm text-pink-muted max-w-xl font-normal">
                Our in-house brand of small-batch essential oils, herbal ubtans, and elixirs crafted with pure botanical extracts.
              </p>
            </div>

            <Link
              href="/aroma-wonder"
              className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm font-bold text-pink-burgundy hover:text-pink-primary transition-colors"
            >
              <span>View Aroma Wonder Catalogue</span>
              <ArrowRight className="w-4 h-4 text-pink-primary" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {aromaProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={settings.whatsapp_number}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. UPAHAR GIFT SHOP SHOWCASE */}
      <section className="py-20 md:py-28 bg-pink-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-pink-deep text-xs font-bold tracking-[0.25em] uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
                <span>Handloom & Bengal Craft</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-pink-burgundy">
                Upahar Boutique & Gift Shop
              </h2>
              <p className="mt-3 text-sm text-pink-muted max-w-xl font-normal">
                Curated Bengal handloom sarees, designer kurtis, Dokra brass artifacts, and terracotta home décor.
              </p>
            </div>

            <Link
              href="/upahar"
              className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm font-bold text-pink-burgundy hover:text-pink-primary transition-colors"
            >
              <span>View Upahar Collection</span>
              <ArrowRight className="w-4 h-4 text-pink-primary" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upaharProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={settings.whatsapp_number}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. HOLISTIC WELLNESS */}
      <section className="py-20 md:py-28 bg-white border-y border-pink-rose/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative h-[420px] rounded-2xl overflow-hidden shadow-luxury border-2 border-pink-rose/50">
              <Image
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200"
                alt="Holistic Wellness & Meditation New Shringer"
                fill
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-pink-deep text-xs font-bold tracking-[0.25em] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
                <span>Holistic Well-Being</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-pink-burgundy leading-tight">
                Nurture Your Mind, <br />
                <span className="italic font-normal pink-gradient-text">Restore Your Peace.</span>
              </h2>

              <p className="text-sm sm:text-base text-pink-muted leading-relaxed font-normal">
                True beauty is an inside-out harmony. At New Shringer, we offer dedicated sessions for women navigating
                modern life stress, including guided yoga, mindful breathwork, and our private, compassionate{' '}
                <strong className="text-pink-burgundy font-bold">"Know Yourself"</strong> counselling sessions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-pink-bg p-4 rounded-xl border border-pink-rose/40 shadow-sm">
                  <h4 className="font-bold text-xs text-pink-burgundy uppercase tracking-wider">Mindful Yoga & Pranayama</h4>
                  <p className="text-xs text-pink-muted mt-1 font-normal">
                    Gentle postures and breathing techniques designed for women's spinal and hormonal balance.
                  </p>
                </div>

                <div className="bg-pink-bg p-4 rounded-xl border border-pink-rose/40 shadow-sm">
                  <h4 className="font-bold text-xs text-pink-burgundy uppercase tracking-wider">"Know Yourself" Sessions</h4>
                  <p className="text-xs text-pink-muted mt-1 font-normal">
                    Confidential, one-on-one life counselling to regain emotional clarity and inner poise.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/wellness"
                  className="inline-flex items-center gap-2 bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white font-bold px-8 py-3.5 rounded-full transition-colors text-sm shadow-pink-glow"
                >
                  <span>Explore Wellness Programmes</span>
                  <ArrowRight className="w-4 h-4 text-pink-dark" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. AUTHENTIC GOOGLE REVIEWS & TESTIMONIALS */}
      <section className="py-20 md:py-28 bg-pink-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Verified Voices"
            title="What Our Clients Say"
            description="Authentic reviews from women who have trusted New Shringer for years."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((review) => (
              <div
                key={review.id}
                className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-pink-primary">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-pink-primary text-pink-primary" />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-pink-deep uppercase tracking-wider bg-pink-blush px-3 py-1 rounded-full border border-pink-rose/40">
                      {review.source}
                    </span>
                  </div>

                  <p className="text-sm text-pink-dark leading-relaxed italic mb-6 font-medium">
                    "{review.review_text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-pink-rose/30 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-pink-burgundy text-base">{review.author_name}</h4>
                    <p className="text-xs text-pink-muted font-normal">{review.location_or_service}</p>
                  </div>
                  {review.is_verified && (
                    <span className="text-xs text-pink-deep font-bold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5 text-pink-primary" />
                      Verified
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. OFFERS & PACKAGES */}
      {offers.length > 0 && (
        <section className="py-20 md:py-24 bg-white border-t border-pink-rose/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              subtitle="Special Curations"
              title="Seasonal Offers & Packages"
              description="Enjoy special savings on our most popular beauty combos and bridal consultations."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  className="bg-white rounded-2xl overflow-hidden border border-pink-rose/40 shadow-md flex flex-col justify-between"
                >
                  <div className="relative h-48 w-full bg-pink-blush/60">
                    <Image
                      src={offer.image_url}
                      alt={offer.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-pink-burgundy text-white text-xs px-2.5 py-1 rounded-full font-bold shadow-sm">
                      {offer.badge_label}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-2">{offer.title}</h3>
                      <p className="text-xs sm:text-sm text-pink-muted leading-relaxed mb-4 font-normal">
                        {offer.description}
                      </p>

                      <div className="text-xs font-bold text-pink-deep bg-pink-blush border border-pink-rose/40 px-3 py-1.5 rounded-lg inline-block mb-4">
                        {offer.discount_text}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-pink-rose/30 flex items-center justify-between">
                      <Link
                        href={`/book?service=${encodeURIComponent(offer.title)}`}
                        className="w-full bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-center py-2.5 rounded-full text-xs font-bold transition-colors shadow-pink-glow"
                      >
                        {offer.cta_text}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12. LOCATION & CONTACT SECTION */}
      <section className="py-20 md:py-28 bg-pink-bg border-t border-pink-rose/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-pink-deep text-xs font-bold tracking-[0.25em] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
                <span>Visit Us in Kolkata</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-pink-burgundy leading-tight">
                Conveniently Located Near Phoolbagan Metro Station
              </h2>

              <p className="text-sm text-pink-muted leading-relaxed font-normal">
                Step into our peaceful sanctuary in East Kolkata, easily accessible via the Green Line Metro,
                Beleghata, and Kankurgachi.
              </p>

              <div className="space-y-4 pt-2 text-sm text-pink-dark">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-pink-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-pink-burgundy font-bold">Address:</strong>
                    <span className="text-pink-muted font-normal">
                      {settings.address_line1}, {settings.address_line2}, {settings.locality}, {settings.city} - {settings.postal_code}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-pink-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-pink-burgundy font-bold">Phone & WhatsApp:</strong>
                    <a href={`tel:${settings.primary_phone}`} className="text-pink-muted hover:text-pink-primary transition-colors block font-normal">
                      {settings.primary_phone} / {settings.secondary_phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-pink-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-pink-burgundy font-bold">Operating Hours:</strong>
                    <span className="text-pink-muted font-normal">{settings.days_open}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  href="/book"
                  className="bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-sm font-bold px-7 py-3 rounded-full transition-colors shadow-pink-glow"
                >
                  Book Appointment
                </Link>

                <a
                  href={getWhatsAppUrl(settings.whatsapp_number, 'Hello New Shringer, I would like to get directions or inquire about a visit.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-pink-rose text-pink-burgundy hover:bg-pink-blush text-sm font-bold px-6 py-3 rounded-full transition-colors inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 h-[420px] rounded-2xl overflow-hidden shadow-xl border-2 border-pink-rose/50">
              <iframe
                title="New Shringer Location Map"
                src={settings.google_maps_embed_url}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
