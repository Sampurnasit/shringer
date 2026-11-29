import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Clock,
  CheckCircle2,
  Calendar,
  Sparkles,
  ArrowLeft,
  Shield,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { getServiceBySlug, getServices, getSettings } from '@/lib/data/store';
import { getWhatsAppUrl } from '@/lib/utils';

interface ServiceDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const service = await getServiceBySlug(params.slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.name} | New Shringer Kolkata`,
    description: service.short_description,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const service = await getServiceBySlug(params.slug);
  const settings = await getSettings();

  if (!service) {
    notFound();
  }

  const allServices = await getServices();
  const relatedServices = allServices
    .filter((s) => s.category_id === service.category_id && s.id !== service.id)
    .slice(0, 3);

  const whatsappInquiryUrl = getWhatsAppUrl(
    settings.whatsapp_number,
    `Hello New Shringer, I would like to inquire about the service: ${service.name}.`
  );

  return (
    <div className="bg-pink-bg min-h-screen py-12 md:py-20 text-pink-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-muted hover:text-pink-burgundy transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 text-pink-primary" />
          <span>Back to All Services</span>
        </Link>

        {/* Main Service Presentation */}
        <div className="bg-white rounded-3xl overflow-hidden border border-pink-rose/50 shadow-luxury grid grid-cols-1 lg:grid-cols-12">
          {/* Left Media Column */}
          <div className="lg:col-span-5 relative h-80 sm:h-[480px] lg:h-full min-h-[380px] bg-pink-blush/30">
            <Image
              src={service.image_url}
              alt={service.name}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute top-4 left-4 bg-pink-burgundy/85 backdrop-blur-md text-pink-blush text-xs px-3 py-1.5 rounded-full font-medium">
              {service.category_name}
            </div>
            {service.is_bridal_special && (
              <div className="absolute top-4 right-4 bg-pink-primary text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm">
                Bridal Signature
              </div>
            )}
          </div>

          {/* Right Details Column */}
          <div className="lg:col-span-7 p-6 sm:p-10 md:p-12 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 text-xs text-pink-muted mb-3">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-pink-primary" />
                  {service.duration_minutes} Minutes Duration
                </span>
                <span>•</span>
                <span className="text-pink-deep font-bold">{service.price_display}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-pink-burgundy leading-tight mb-4">
                {service.name}
              </h1>

              <p className="text-sm sm:text-base text-pink-muted leading-relaxed mb-6">
                {service.full_description}
              </p>

              {/* Key Inclusions & Benefits */}
              {service.benefits && service.benefits.length > 0 && (
                <div className="mb-8 p-5 bg-pink-blush/60 rounded-2xl border border-pink-rose/40">
                  <h4 className="text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-pink-primary" />
                    Key Benefits & Ritual Inclusions
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-pink-dark">
                        <CheckCircle2 className="w-4 h-4 text-pink-deep flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.ideal_for && (
                <div className="mb-8">
                  <h4 className="text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Recommended For:
                  </h4>
                  <p className="text-xs text-pink-muted">{service.ideal_for}</p>
                </div>
              )}
            </div>

            {/* Booking & Inquiry CTAs */}
            <div className="pt-6 border-t border-pink-rose/40 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href={`/book?service=${encodeURIComponent(service.name)}`}
                className="inline-flex items-center justify-center gap-2 bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-sm font-bold px-8 py-3.5 rounded-full shadow-pink-glow transition-colors"
              >
                <Calendar className="w-4 h-4 text-pink-dark" />
                <span>Book This Appointment</span>
              </Link>

              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-pink-rose/60 hover:bg-pink-blush text-pink-burgundy text-sm font-semibold px-6 py-3.5 rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Enquire via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Related Treatments */}
        {relatedServices.length > 0 && (
          <div className="mt-20">
            <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-8">Related Treatments</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedServices.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white p-5 rounded-2xl border border-pink-rose/40 shadow-sm flex flex-col justify-between hover:shadow-luxury hover:border-pink-primary/50 transition-all"
                >
                  <div className="relative h-44 w-full rounded-xl overflow-hidden mb-4 bg-pink-blush/30">
                    <Image src={rel.image_url} alt={rel.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-pink-burgundy text-lg line-clamp-1">{rel.name}</h4>
                    <p className="text-xs text-pink-muted mt-1 line-clamp-2">{rel.short_description}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-pink-rose/40 flex items-center justify-between">
                    <span className="text-xs font-bold text-pink-deep">{rel.price_display}</span>
                    <Link
                      href={`/services/${rel.slug}`}
                      className="text-xs font-bold text-pink-primary hover:text-pink-deep"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
