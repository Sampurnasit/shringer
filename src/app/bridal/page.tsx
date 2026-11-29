import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Calendar,
  CheckCircle,
  Crown,
  Heart,
  MessageCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { getSettings } from '@/lib/data/store';
import { getWhatsAppUrl } from '@/lib/utils';

export const metadata = {
  title: 'Bridal Studio & Bengali Wedding Artistry | New Shringer Kolkata',
  description:
    'Royal Bengali bridal makeup, exquisite Chandan forehead designs, mukut fixing, pre-bridal packages, and Banarasi draping in Phoolbagan, Kolkata.',
};

export default async function BridalStudioPage() {
  const settings = await getSettings();

  const bridalPackages = [
    {
      title: 'The Royal Bengali Bride',
      tagline: 'Signature Heritage Experience',
      price: 'Packages from ₹7,999',
      features: [
        'Waterproof 16-Hour HD / Airbrush Bridal Foundation',
        'Traditional fine-line Chandan forehead artistry by master artists',
        'Bengali Mukut fixing & jewelry arrangement',
        'Traditional Banarasi or Kanjeevaram pleat saree draping',
        'Lash enhancement, floral bun styling & fragrance ritual',
        'Bridal emergency touch-up kit',
      ],
      recommendedFor: 'Bengali brides desiring regal, timeless photography-ready perfection.',
    },
    {
      title: 'The Reception & Cocktail Glam',
      tagline: 'Modern Elegance & Glow',
      price: 'Packages from ₹4,999',
      features: [
        'Dewy glass-skin luminous finish',
        'Sculpted contouring & soft smokey eye artistry',
        'Hollywood waves, textured braids, or modern chignon',
        'Lehenga, gown, or contemporary drape assistance',
        'Complimentary false eyelashes & setting mist',
      ],
      recommendedFor: 'Cocktail evenings, sangeet, and reception parties.',
    },
    {
      title: 'Sampoorna Pre-Bridal Care (3-Week Ritual)',
      tagline: 'Complete Head-to-Toe Radiance',
      price: 'Packages from ₹9,500',
      features: [
        'Kanpeki Hydra machine facial & deep extraction',
        'Aroma Wonder botanical glow facial & ubtan pack',
        'Restorative herbal scalp therapy & hair spa',
        'Full body de-stress massage & herbal polish',
        'Deluxe rose petal manicure & pedicure',
        'Full body waxing, threading & D-tan therapy',
      ],
      recommendedFor: 'Brides starting preparation 2 to 4 weeks prior to the wedding date.',
    },
  ];

  const whatsappBridalUrl = getWhatsAppUrl(
    settings.whatsapp_number,
    'Hello New Shringer, I would like to schedule a Bridal Makeup Consultation and discuss dates.'
  );

  return (
    <div className="bg-pink-bg min-h-screen text-pink-dark">
      {/* Bridal Royal Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-pink-burgundy text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&q=85&w=2000"
            alt="Bengali Bridal Heritage Kolkata"
            fill
            priority
            className="object-cover object-center opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pink-burgundy via-transparent to-pink-burgundy/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center py-24">
          <div className="inline-flex items-center gap-2 text-pink-rose text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            <Crown className="w-4 h-4 text-pink-primary" />
            <span>The Bridal Studio • Kolkata</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Regal Bengali Artistry. <br />
            <span className="pink-gradient-text italic font-normal">Unforgettable Grace.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-pink-blush/90 max-w-2xl mx-auto leading-relaxed font-light">
            Crafting memories for brides since 1987. From delicate Chandan designs to flawless bridal skin,
            we honor your most precious day with warmth and mastery.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book?service=Royal+Bengali+Bridal+Makeover"
              className="bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white font-bold px-8 py-4 rounded-full text-sm shadow-pink-glow transition-all"
            >
              Book Bridal Consultation
            </Link>

            <a
              href={whatsappBridalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-pink-rose/60 hover:bg-white/10 text-white font-medium px-8 py-4 rounded-full text-sm transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Discuss via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Signature Bridal Artistry Features */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Heritage Mastery"
          title="The New Shringer Bridal Signature"
          description="Every element of your bridal look is meticulously planned and harmonized with your attire, jewelry, and ceremony timings."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-pink-rose/50 shadow-md hover:shadow-luxury hover:border-pink-primary transition-all">
            <div className="w-12 h-12 rounded-xl bg-pink-blush/80 border border-pink-rose/40 flex items-center justify-center text-pink-primary mb-6">
              <Crown className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-3">
              Traditional Chandan Artistry
            </h3>
            <p className="text-sm text-pink-muted leading-relaxed">
              Our signature hand-drawn sandalwood patterns along the browline and cheeks honor authentic Bengali heritage,
              executed with fine-line precision that stays crisp throughout the sindur daan ceremony.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-pink-rose/50 shadow-md hover:shadow-luxury hover:border-pink-primary transition-all">
            <div className="w-12 h-12 rounded-xl bg-pink-blush/80 border border-pink-rose/40 flex items-center justify-center text-pink-deep mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-3">
              Waterproof 16-Hour HD Finish
            </h3>
            <p className="text-sm text-pink-muted leading-relaxed">
              Kolkata wedding seasons can be warm and humid. We use specialized priming and setting techniques ensuring your
              makeover withstands fire rituals, tears of joy, and high-definition photography without oxidizing.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-pink-rose/50 shadow-md hover:shadow-luxury hover:border-pink-primary transition-all">
            <div className="w-12 h-12 rounded-xl bg-pink-blush/80 border border-pink-rose/40 flex items-center justify-center text-pink-berry mb-6">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-3">
              Banarasi Pleating & Mukut Setting
            </h3>
            <p className="text-sm text-pink-muted leading-relaxed">
              Proper saree draping provides comfort for hours of rituals. Our senior draping specialists secure your
              Banarasi saree, veil (orna), and mukut so you feel confident and effortless all evening.
            </p>
          </div>
        </div>
      </section>

      {/* Bridal Packages */}
      <section className="py-20 bg-white border-y border-pink-rose/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Curated Regimes"
            title="Bridal Packages & Pre-Bridal Care"
            description="Designed to prepare your skin, hair, and spirit for the celebrations ahead."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bridalPackages.map((pkg, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border-2 border-pink-rose/40 shadow-luxury flex flex-col justify-between hover:border-pink-primary transition-all"
              >
                <div>
                  <span className="text-xs font-semibold text-pink-deep tracking-wider uppercase">
                    {pkg.tagline}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-pink-burgundy mt-1 mb-2">{pkg.title}</h3>
                  <p className="text-2xl font-bold text-pink-primary mb-6">{pkg.price}</p>

                  <div className="space-y-3 pt-4 border-t border-pink-rose/40">
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-pink-dark">
                        <CheckCircle className="w-4 h-4 text-pink-primary flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 mt-6 border-t border-pink-rose/40">
                  <p className="text-[11px] text-pink-muted italic mb-4">
                    {pkg.recommendedFor}
                  </p>
                  <Link
                    href={`/book?service=${encodeURIComponent(pkg.title)}`}
                    className="w-full block text-center bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs font-bold py-3 rounded-full transition-colors shadow-pink-glow"
                  >
                    Reserve Consultation
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bridal Consultation Inquiry Form Section */}
      <section className="py-20 md:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-pink-rose/50 shadow-luxury">
          <div className="text-center max-w-xl mx-auto mb-8">
            <Crown className="w-8 h-8 text-pink-primary mx-auto mb-2" />
            <h3 className="font-serif text-3xl font-bold text-pink-burgundy">Request a Bridal Consultation</h3>
            <p className="text-xs sm:text-sm text-pink-muted mt-2">
              Share your wedding date and vision. Our senior bridal consultant will personally reach out with package details and trial scheduling.
            </p>
          </div>

          <form action="/book" method="GET" className="space-y-4">
            <input type="hidden" name="service" value="Royal Bengali Bridal Makeover" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                  Bride's Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sreya Roy"
                  className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98300 00000"
                  className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                  Tentative Wedding Date *
                </label>
                <input
                  type="date"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                  Package Preference
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary">
                  <option>The Royal Bengali Bride</option>
                  <option>The Reception & Cocktail Glam</option>
                  <option>Sampoorna Pre-Bridal Care (3-Week)</option>
                  <option>Custom Bridal & Family Package</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                Special Requests or Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Share any details about your venue, saree color, or skin concerns..."
                className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary"
              />
            </div>

            <div className="pt-2 text-center">
              <button
                type="submit"
                className="bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white font-bold px-8 py-3.5 rounded-full text-sm shadow-pink-glow transition-colors"
              >
                Proceed to Book Consultation
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
