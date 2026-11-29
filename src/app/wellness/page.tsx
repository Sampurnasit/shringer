import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Heart,
  Calendar,
  CheckCircle2,
  Smile,
  Shield,
  MessageCircle,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { getServices, getSettings } from '@/lib/data/store';
import { getWhatsAppUrl } from '@/lib/utils';

export const metadata = {
  title: 'Holistic Wellness | Yoga, Meditation & "Know Yourself" Life Counselling',
  description:
    'Dedicated holistic wellness for women in Phoolbagan, Kolkata. Guided restorative yoga, breathwork, and confidential life balance counselling.',
};

export default async function WellnessPage() {
  const allServices = await getServices();
  const wellnessServices = allServices.filter((s) => s.is_wellness);
  const settings = await getSettings();

  const wellnessWhatsAppUrl = getWhatsAppUrl(
    settings.whatsapp_number,
    'Hello New Shringer, I would like to inquire about your Yoga, Meditation, or "Know Yourself" Counselling sessions.'
  );

  return (
    <div className="bg-pink-bg min-h-screen text-pink-dark">
      {/* Wellness Royal Hero */}
      <section className="relative py-24 bg-pink-burgundy text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=2000"
            alt="Holistic Wellness & Mind"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 text-pink-rose text-xs font-semibold tracking-[0.25em] uppercase mb-4 bg-white/10 px-4 py-1.5 rounded-full border border-pink-rose/30">
            <Heart className="w-3.5 h-3.5 text-pink-primary" />
            <span>Holistic Well-Being for Women</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight">
            Nurture Your Mind, Body & Soul
          </h1>

          <p className="mt-6 text-sm sm:text-base text-pink-blush/90 max-w-2xl mx-auto leading-relaxed">
            At New Shringer, we recognize that radiant skin and healthy hair are byproducts of emotional balance.
            We offer women a confidential, compassionate space to decompress, breathe, and rediscover themselves.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/book?service=%22Know+Yourself%22+Holistic+Life+Counselling"
              className="bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white font-bold px-8 py-3.5 rounded-full text-sm shadow-pink-glow transition-colors"
            >
              Book Confidential Session
            </Link>
          </div>
        </div>
      </section>

      {/* The "Know Yourself" Signature Program */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative h-[450px] rounded-3xl overflow-hidden shadow-luxury border-2 border-pink-rose/40">
            <Image
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1000"
              alt="Know Yourself Life Counselling"
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-pink-deep text-xs font-semibold tracking-[0.25em] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
              <span>Signature Initiative</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-pink-burgundy leading-tight">
              The "Know Yourself" Self-Discovery Programme
            </h2>

            <p className="text-sm sm:text-base text-pink-muted leading-relaxed">
              Modern life places intense emotional, physical, and societal expectations on women. The "Know Yourself"
              programme is a non-clinical, reflective guidance framework pioneered at New Shringer to assist women in:
            </p>

            <div className="space-y-3">
              {[
                'Managing chronic stress, burnout, and mental fatigue',
                'Aligning daily habits with biological and emotional rhythms',
                'Building confidence and gentle boundaries in relationships',
                'Practicing daily mindfulness and sensory release techniques',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-pink-dark">
                  <CheckCircle2 className="w-4 h-4 text-pink-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <a
                href={wellnessWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-pink-rose/60 text-pink-burgundy hover:bg-pink-blush px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Enquire Privately</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Wellness Services Cards */}
      <section className="py-20 bg-white border-y border-pink-rose/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Mindful Offerings"
            title="Yoga, Meditation & De-Stress Therapies"
            description="Private and small-group sessions facilitated in peaceful, hygienic treatment rooms."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {wellnessServices.map((service) => (
              <div
                key={service.id}
                className="bg-white p-8 rounded-3xl border border-pink-rose/40 shadow-md flex flex-col justify-between hover:shadow-luxury hover:border-pink-primary transition-all"
              >
                <div>
                  <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-2">{service.name}</h3>
                  <p className="text-xs font-semibold text-pink-deep mb-4">{service.price_display}</p>
                  <p className="text-xs sm:text-sm text-pink-muted leading-relaxed mb-6">
                    {service.short_description}
                  </p>
                </div>

                <div className="pt-4 border-t border-pink-rose/40 flex items-center justify-between">
                  <Link
                    href={`/book?service=${encodeURIComponent(service.name)}`}
                    className="w-full text-center bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs font-bold py-3 rounded-full transition-colors shadow-pink-glow"
                  >
                    Schedule Session
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
