import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, MessageCircle, Leaf, ShieldCheck, Heart, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import ProductCard from '@/components/common/ProductCard';
import { getProducts, getSettings } from '@/lib/data/store';
import { getWhatsAppUrl } from '@/lib/utils';

export const metadata = {
  title: 'Aroma Wonder Herbal Products | Botanical Skincare & Aromatherapy',
  description:
    'New Shringer’s proprietary line of essential botanical formulations, face elixirs, herbal ubtans, and calming oils created for Kolkata climate.',
};

export default async function AromaWonderPage() {
  const products = await getProducts('Aroma Wonder');
  const settings = await getSettings();

  const generalInquiryUrl = getWhatsAppUrl(
    settings.whatsapp_number,
    'Hello New Shringer, I would like to inquire about Aroma Wonder botanical products.'
  );

  return (
    <div className="bg-pink-bg min-h-screen text-pink-dark">
      {/* Brand Royal Hero */}
      <section className="relative py-24 bg-pink-burgundy text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <Image
            src="https://images.unsplash.com/photo-1608248597359-281b3dcfbcba?auto=format&fit=crop&q=80&w=2000"
            alt="Aroma Wonder Botanical Skincare"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 text-pink-rose text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            <Leaf className="w-4 h-4 text-pink-primary" />
            <span>Pure Botanical & Aromatherapeutic Care</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight">
            Aroma Wonder
          </h1>
          <p className="font-serif text-xl sm:text-2xl text-pink-rose italic mt-2">
            "Gentle Nature, Bottled with Care."
          </p>

          <p className="mt-6 text-sm sm:text-base text-pink-blush/90 max-w-2xl mx-auto leading-relaxed">
            Formulated under the guidance of Mrs. Anjali Basak, Aroma Wonder is New Shringer's exclusive line of
            botanical elixirs, pure herbal ubtans, and soothing aromatherapy blends formulated without harsh chemicals.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href={generalInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-primary hover:bg-pink-deep text-white font-semibold px-8 py-3.5 rounded-full text-sm shadow-pink-glow transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Inquire via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Botanical Philosophy */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-md hover:shadow-luxury transition-all">
            <Leaf className="w-6 h-6 text-pink-primary mb-4" />
            <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-2">100% Herbal Extracts</h3>
            <p className="text-sm text-pink-muted leading-relaxed">
              Crafted with wild turmeric, sandalwood, pure Kashmiri saffron, and therapeutic cold-pressed essential oils.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-md hover:shadow-luxury transition-all">
            <ShieldCheck className="w-6 h-6 text-pink-deep mb-4" />
            <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-2">Small-Batch Freshness</h3>
            <p className="text-sm text-pink-muted leading-relaxed">
              Blended in artisanal batches at New Shringer to ensure the active botanical nutrients remain potent and active.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-md hover:shadow-luxury transition-all">
            <Heart className="w-6 h-6 text-pink-berry mb-4" />
            <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-2">Tailored for Kolkata Climate</h3>
            <p className="text-sm text-pink-muted leading-relaxed">
              Formulated specifically to soothe humidity-induced pore clogging, sweat irritation, and intense sunlight exposure.
            </p>
          </div>
        </div>
      </section>

      {/* Product Catalog */}
      <section className="py-16 bg-white border-y border-pink-rose/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="The Botanical Collection"
            title="Aroma Wonder Formulations"
            description="Explore our available facial serums, therapeutic sleep oils, and traditional ubtan packs. Directly available at our salon counter or via WhatsApp order."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={settings.whatsapp_number}
              />
            ))}
          </div>

          <div className="mt-16 p-8 rounded-2xl bg-white border-2 border-pink-rose/40 shadow-luxury text-center max-w-2xl mx-auto">
            <h4 className="font-serif text-xl font-bold text-pink-burgundy">Looking for a Custom Blend?</h4>
            <p className="text-xs sm:text-sm text-pink-muted mt-2 leading-relaxed">
              During your facial visit at New Shringer, our aestheticians can assess your skin profile and blend custom essential oils specifically for your home skincare routine.
            </p>
            <div className="mt-4">
              <Link
                href="/book?service=Aroma+Wonder+Signature+Botanical+Facial"
                className="inline-block bg-pink-primary hover:bg-pink-deep text-white text-xs font-semibold px-6 py-2.5 rounded-full shadow-pink-glow transition-colors"
              >
                Book Aroma Wonder Facial Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
