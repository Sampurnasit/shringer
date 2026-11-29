import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowLeft, Home, Calendar } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-pink-bg px-4 py-20 text-center">
      <div className="max-w-md w-full bg-white p-8 sm:p-12 rounded-3xl border border-pink-rose/50 shadow-luxury">
        <div className="w-16 h-16 rounded-full bg-pink-blush/80 border border-pink-rose/40 text-pink-primary flex items-center justify-center mx-auto mb-4 shadow-sm">
          <Sparkles className="w-8 h-8" />
        </div>
        <span className="font-serif text-6xl font-bold text-pink-burgundy block">404</span>
        <h1 className="font-serif text-2xl font-bold text-pink-burgundy mt-2">
          Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-pink-muted mt-3 leading-relaxed">
          The requested page could not be located. It may have moved or been renamed.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs font-bold px-6 py-3 rounded-full transition-colors shadow-luxury"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-pink-rose/40 hover:bg-pink-blush text-pink-burgundy text-xs font-semibold px-6 py-3 rounded-full transition-colors"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
