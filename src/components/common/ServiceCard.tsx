import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, CheckCircle2, Calendar, ArrowRight } from 'lucide-react';
import { Service } from '@/types/database';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-pink-rose/50 shadow-md hover:shadow-luxury-hover hover:border-pink-primary transition-all duration-300 flex flex-col h-full">
      {/* Service Image with Badges */}
      <div className="relative h-56 w-full overflow-hidden bg-pink-blush/60">
        <Image
          src={service.image_url}
          alt={service.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pink-burgundy/75 via-transparent to-transparent opacity-90" />

        {/* Category & Feature Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {service.category_name && (
            <span className="bg-pink-burgundy text-white text-xs px-2.5 py-1 rounded-full font-semibold shadow-sm">
              {service.category_name}
            </span>
          )}
          {service.is_bridal_special && (
            <span className="bg-pink-primary text-pink-dark text-xs px-2.5 py-1 rounded-full font-bold shadow-md">
              Bridal Special
            </span>
          )}
        </div>

        {/* Pricing tag */}
        <div className="absolute bottom-3 right-3 bg-white text-pink-dark text-xs font-bold px-3 py-1.5 rounded-full shadow-md border border-pink-rose/40">
          {service.price_display}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-pink-deep mb-2">
            <Clock className="w-3.5 h-3.5 text-pink-deep" />
            <span>{service.duration_minutes} Mins Session</span>
          </div>

          <h3 className="font-serif text-xl font-bold text-pink-dark group-hover:text-pink-deep transition-colors line-clamp-1 mb-2">
            {service.name}
          </h3>

          <p className="text-xs sm:text-sm text-pink-muted line-clamp-2 leading-relaxed mb-4 font-normal">
            {service.short_description}
          </p>

          {/* Key Benefits */}
          {service.benefits && service.benefits.length > 0 && (
            <div className="space-y-1.5 mb-6 pt-3 border-t border-pink-rose/30">
              {service.benefits.slice(0, 2).map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-pink-dark font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-pink-deep mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-1">{benefit}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-pink-rose/30 flex items-center justify-between gap-3">
          <Link
            href={`/services/${service.slug}`}
            className="text-xs font-bold text-pink-dark hover:text-pink-deep flex items-center gap-1 transition-colors"
          >
            <span>Learn Details</span>
            <ArrowRight className="w-3.5 h-3.5 text-pink-deep" />
          </Link>

          <Link
            href={`/book?service=${encodeURIComponent(service.name)}`}
            className="inline-flex items-center gap-1.5 bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs font-bold py-2 px-4 rounded-full transition-colors shadow-pink-glow"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Now</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
