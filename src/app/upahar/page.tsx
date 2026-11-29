import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, MessageCircle, Heart, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import ProductCard from '@/components/common/ProductCard';
import { getProducts, getSettings } from '@/lib/data/store';
import { getWhatsAppUrl } from '@/lib/utils';

export const metadata = {
  title: 'Upahar Gift Shop & Bengal Handloom Sarees | New Shringer',
  description:
    'Curated Bengal handloom Tussar silk sarees, designer kurtis, Dokra brass handicrafts, and traditional home décor in Phoolbagan, Kolkata.',
};

export default async function UpaharPage() {
  const products = await getProducts('Upahar');
  const settings = await getSettings();

  const upaharInquiryUrl = getWhatsAppUrl(
    settings.whatsapp_number,
    'Hello New Shringer, I would like to inquire about Upahar sarees, kurtis, and handicrafts.'
  );

  return (
    <div className="bg-pink-bg min-h-screen text-pink-dark">
      {/* Upahar Royal Hero */}
      <section className="relative py-24 bg-pink-burgundy text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <Image
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=2000"
            alt="Upahar Handloom Sarees and Crafts"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 text-pink-rose text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            <Sparkles className="w-4 h-4 text-pink-primary" />
            <span>Celebrating Bengal Artisans</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight">
            Upahar Gift Shop & Boutique
          </h1>
          <p className="font-serif text-xl sm:text-2xl text-pink-rose italic mt-2">
            "Treasures of Bengal Craft & Handloom."
          </p>

          <p className="mt-6 text-sm sm:text-base text-pink-blush/90 max-w-2xl mx-auto leading-relaxed">
            Integrated inside New Shringer, Upahar is an intimate boutique celebrating Bengal’s artisan heritage.
            Discover handloom Tussar sarees, breathable block-printed kurtis, and ancient Dokra brass figurines.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href={upaharInquiryUrl}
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

      {/* Upahar Values */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-md hover:shadow-luxury transition-all">
            <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-2">Direct Artisan Weaves</h3>
            <p className="text-sm text-pink-muted leading-relaxed">
              Every saree and kurti is curated from verified weaver clusters across Bengal, supporting sustainable rural livelihoods.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-md hover:shadow-luxury transition-all">
            <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-2">Authentic Dokra Metal Art</h3>
            <p className="text-sm text-pink-muted leading-relaxed">
              Featuring 4,000-year-old lost-wax cast brass artifacts that make heirloom home accents and memorable gifts.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-pink-rose/40 shadow-md hover:shadow-luxury transition-all">
            <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-2">Bridal Trousseau Curation</h3>
            <p className="text-sm text-pink-muted leading-relaxed">
              Select gifting ensembles and celebration sarees while preparing for your bridal salon consultations.
            </p>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 bg-white border-y border-pink-rose/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Curated Handlooms"
            title="Upahar Handcrafted Collections"
            description="Available for immediate viewing at our Phoolbagan boutique or WhatsApp consultation with video preview on request."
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
        </div>
      </section>
    </div>
  );
}
