import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Calendar, Tag, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { getOffers } from '@/lib/data/store';

export const metadata = {
  title: 'Seasonal Offers & Bridal Beauty Packages | New Shringer',
  description:
    'Exclusive limited-time promotional packages, bridal combos, and festive discounts at New Shringer Ladies Salon in Phoolbagan, Kolkata.',
};

export default async function OffersPage() {
  const offers = await getOffers();

  return (
    <div className="bg-pink-bg min-h-screen py-16 md:py-24 text-pink-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Special Savings"
          title="Curated Packages & Promotional Offers"
          description="Enjoy limited-time seasonal bundles, bridal preparation regimens, and wellness packages crafted for your delight."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-3xl overflow-hidden border border-pink-rose/50 shadow-md hover:shadow-luxury hover:border-pink-primary transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 w-full bg-pink-blush/30">
                  <Image
                    src={offer.image_url}
                    alt={offer.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-pink-burgundy/85 backdrop-blur-md text-pink-blush text-xs px-3 py-1.5 rounded-full font-medium">
                    {offer.badge_label}
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="text-xs font-bold text-pink-burgundy uppercase tracking-wider bg-pink-blush border border-pink-rose/40 px-3 py-1 rounded-md inline-block mb-3">
                    {offer.discount_text}
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-3 leading-snug">
                    {offer.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-pink-muted leading-relaxed mb-6">
                    {offer.description}
                  </p>

                  {offer.applicable_services && offer.applicable_services.length > 0 && (
                    <div className="mb-6 pt-4 border-t border-pink-rose/40">
                      <h4 className="text-[11px] font-bold text-pink-burgundy uppercase tracking-wider mb-2">
                        Includes:
                      </h4>
                      <div className="space-y-1.5">
                        {offer.applicable_services.map((srv, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-pink-dark">
                            <CheckCircle2 className="w-3.5 h-3.5 text-pink-primary flex-shrink-0" />
                            <span>{srv}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {offer.terms_conditions && offer.terms_conditions.length > 0 && (
                    <div className="p-3 bg-pink-blush/60 rounded-xl border border-pink-rose/40 text-[11px] text-pink-muted space-y-1">
                      {offer.terms_conditions.map((term, tIdx) => (
                        <p key={tIdx}>• {term}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <Link
                  href={`/book?service=${encodeURIComponent(offer.title)}`}
                  className="w-full block text-center bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs sm:text-sm font-bold py-3.5 rounded-full transition-colors shadow-pink-glow"
                >
                  {offer.cta_text}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
