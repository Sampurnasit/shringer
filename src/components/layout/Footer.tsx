import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { WebsiteSettings } from '@/types/database';

interface FooterProps {
  settings: WebsiteSettings;
}

export default function Footer({ settings }: FooterProps) {
  return (
    <footer className="bg-pink-burgundy text-pink-blush border-t border-pink-berry/40 relative overflow-hidden">
      {/* Decorative Royal Rose Accent Bar */}
      <div className="h-1 bg-gradient-to-r from-pink-dusty via-pink-primary to-pink-dusty w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Heritage Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full border border-pink-primary/50 flex items-center justify-center bg-pink-berry text-pink-rose shadow-sm">
                <span className="font-serif text-2xl font-bold">NS</span>
              </div>
              <div>
                <span className="font-serif text-3xl font-bold tracking-tight text-white">
                  {settings.salon_name}
                </span>
                <p className="text-xs tracking-[0.2em] text-pink-rose uppercase font-semibold">
                  Ladies Salon & Holistic Wellness
                </p>
              </div>
            </div>

            <p className="text-pink-blush/90 text-sm leading-relaxed pr-6">
              Founded in 1987 by Mrs. Anjali Basak in Phoolbagan, Kolkata. For more than
              three decades, New Shringer has been a sanctuary where women rediscover their
              inner poise, outer elegance, and complete holistic vitality.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs text-pink-rose">
              <Sparkles className="w-4 h-4 text-pink-primary flex-shrink-0" />
              <span>Royal Craftsmanship • Exclusive Ladies Sanctuary</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-white tracking-wide border-b border-pink-berry/60 pb-2">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-pink-blush/90">
              <li>
                <Link href="/about" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Our Heritage & Founder
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Salon Services
                </Link>
              </li>
              <li>
                <Link href="/bridal" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Bridal Studio
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Gallery & Transformations
                </Link>
              </li>
              <li>
                <Link href="/wellness" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Yoga & Life Counselling
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Festive Offers & Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Signature Offerings */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-white tracking-wide border-b border-pink-berry/60 pb-2">
              Our Brands
            </h4>
            <ul className="space-y-2 text-sm text-pink-blush/90">
              <li>
                <Link href="/aroma-wonder" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Aroma Wonder Products
                </Link>
              </li>
              <li>
                <Link href="/upahar" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Upahar Handloom & Gifts
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Beauty Consultation Quiz
                </Link>
              </li>
              <li>
                <Link href="/gift-cards" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Digital Gift Cards
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-pink-rose transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-pink-primary" />
                  Online Appointment Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-white tracking-wide border-b border-pink-berry/60 pb-2">
              Salon Location
            </h4>
            <div className="space-y-2.5 text-xs text-pink-blush/85">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-pink-primary flex-shrink-0 mt-0.5" />
                <span>
                  {settings.address_line1}, {settings.address_line2}, {settings.locality}, {settings.city} - {settings.postal_code}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-pink-primary flex-shrink-0" />
                <a href={`tel:${settings.primary_phone}`} className="hover:text-pink-rose transition-colors">
                  {settings.primary_phone} / {settings.secondary_phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-pink-primary flex-shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-pink-rose transition-colors">
                  {settings.email}
                </a>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Clock className="w-4 h-4 text-pink-primary flex-shrink-0" />
                <span>{settings.days_open}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-pink-berry/60 flex flex-col sm:flex-row justify-between items-center text-xs text-pink-blush/80 gap-4">
          <p>
            © {new Date().getFullYear()} {settings.salon_name}. All rights reserved. Founded 1987 in Kolkata, India.
          </p>

          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-pink-rose transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-pink-rose transition-colors">
              Terms & Conditions
            </Link>
            <Link
              href="/admin/login"
              className="hover:text-pink-rose transition-colors flex items-center gap-1 text-pink-rose/90 font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
