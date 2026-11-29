'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Phone,
  Clock,
  MapPin,
  Calendar,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { WebsiteSettings } from '@/types/database';

interface NavbarProps {
  settings: WebsiteSettings;
}

export default function Navbar({ settings }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Hide public navbar on admin pages
  const isAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isAdmin) {
    return null;
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Bridal Studio', href: '/bridal' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Aroma Wonder', href: '/aroma-wonder' },
    { name: 'Upahar', href: '/upahar' },
    { name: 'Wellness', href: '/wellness' },
    { name: 'Offers', href: '/offers' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Royal Heritage Bar */}
      <div className="bg-pink-burgundy text-pink-blush/90 text-xs py-2 px-4 border-b border-pink-berry/40 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5 text-pink-rose font-medium">
              <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
              Est. {settings.established_year} • 38+ Years of Royal Feminine Care
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Clock className="w-3.5 h-3.5 text-pink-rose" />
              {settings.days_open} ({settings.opening_time} – {settings.closing_time})
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href={`tel:${settings.primary_phone}`}
              className="flex items-center gap-1.5 hover:text-pink-rose transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-pink-rose" />
              {settings.primary_phone}
            </a>
            <span className="flex items-center gap-1 text-pink-blush/75">
              <MapPin className="w-3.5 h-3.5 text-pink-rose" />
              Phoolbagan, Kolkata
            </span>
          </div>
        </div>
      </div>

      {/* Main Royal Pink Luxury Navigation Bar */}
      <nav
        className={`transition-all duration-300 ${isScrolled
            ? 'bg-white/98 backdrop-blur-md shadow-luxury py-3 border-b border-pink-rose/40'
            : 'bg-white/90 backdrop-blur-sm py-4 border-b border-pink-rose/30'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Brand Logo & Heritage Wordmark */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full border border-pink-primary/40 flex items-center justify-center bg-pink-burgundy text-pink-rose group-hover:border-pink-primary transition-colors shadow-sm">
                <span className="font-serif text-xl font-bold tracking-tighter">NS</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-pink-dark group-hover:text-pink-deep transition-colors">
                  {settings.salon_name}
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-pink-muted font-bold -mt-1">
                  Ladies Salon & Wellness
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-sm font-semibold px-3.5 py-2 rounded-full transition-all duration-200 relative ${isActive
                        ? 'text-pink-burgundy font-bold bg-pink-blush border border-pink-rose/60 shadow-sm'
                        : 'text-pink-dark hover:text-pink-primary hover:bg-pink-blush/60'
                      }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-pink-primary" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Action CTAs */}
            <div className="hidden md:flex items-center space-x-3">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white font-bold px-6 py-2.5 rounded-full text-sm shadow-pink-glow hover:shadow-luxury transition-all duration-300 border border-pink-rose/50 group"
              >
                <Calendar className="w-4 h-4 text-pink-dark group-hover:text-white group-hover:scale-110 transition-transform" />
                <span>Book Appointment</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <Link
                href="/book"
                className="bg-pink-primary text-pink-dark p-2 rounded-full sm:hidden shadow-sm"
                aria-label="Book appointment"
              >
                <Calendar className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-pink-dark p-2 rounded-lg hover:bg-pink-blush/60 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-pink-burgundy" />
                ) : (
                  <Menu className="w-6 h-6 text-pink-burgundy" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white/98 border-t border-pink-blush mt-3 py-4 px-6 shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center justify-between text-base py-2.5 px-3 rounded-xl transition-colors ${isActive
                        ? 'bg-pink-blush text-pink-burgundy font-bold border border-pink-rose/40'
                        : 'text-pink-dark/85 hover:bg-pink-bg'
                      }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-pink-primary" />
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-pink-blush mt-2 space-y-3">
                <Link
                  href="/book"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full bg-pink-primary text-pink-dark py-3 rounded-full font-bold shadow-md text-sm"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment Online
                </Link>

                <a
                  href={`tel:${settings.primary_phone}`}
                  className="flex items-center justify-center gap-2 w-full border border-pink-dusty/50 py-2.5 rounded-full text-pink-burgundy font-semibold text-sm hover:bg-pink-blush/40"
                >
                  <Phone className="w-4 h-4 text-pink-primary" />
                  Call: {settings.primary_phone}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
