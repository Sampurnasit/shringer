'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Award, Sparkles, CheckCircle2, Search, ArrowRight, Shield } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { CustomerRecord } from '@/types/database';

const TIERS = [
  {
    name: 'Bronze',
    minPoints: '0 - 499 pts',
    benefits: [
      'Earn 5% points on all salon treatments',
      'Birthday month 10% discount voucher',
      'Complimentary consultation with senior hair stylists',
    ],
  },
  {
    name: 'Silver',
    minPoints: '500 - 999 pts',
    benefits: [
      'Earn 7.5% points on all treatments & Aroma Wonder',
      'Free upgrade on hair spa or facial treatments once a year',
      'Priority holiday & bridal booking assistance',
    ],
  },
  {
    name: 'Gold',
    minPoints: '1,000 - 1,999 pts',
    benefits: [
      'Earn 10% points on all services & Upahar boutique',
      'Complimentary deluxe rose pedicure on your birthday',
      'Exclusive previews for seasonal handloom sarees',
    ],
  },
  {
    name: 'Platinum',
    minPoints: '2,000+ pts',
    benefits: [
      'Personal concierge booking with Mrs. Anjali Basak',
      'Earn 15% points on all services',
      'Complimentary Aroma Wonder signature gift hamper yearly',
    ],
  },
];

export default function LoyaltyPage() {
  const [phoneSearch, setPhoneSearch] = useState('');
  const [customerData, setCustomerData] = useState<CustomerRecord | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneSearch.trim()) return;

    setIsSearching(true);
    setNotFound(false);
    setCustomerData(null);

    try {
      const res = await fetch(`/api/customers?phone=${encodeURIComponent(phoneSearch.trim())}`);
      const data = await res.json();
      if (data.success && data.data) {
        setCustomerData(data.data);
      } else {
        setNotFound(true);
      }
    } catch {
      setNotFound(true);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="bg-pink-bg min-h-screen py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Honoring Your Loyalty"
          title="Customer Rewards & Membership"
          description="Every visit to New Shringer earns reward points toward complimentary services and exclusive gifts."
        />

        {/* Member Phone Lookup Tool */}
        <div className="max-w-2xl mx-auto mb-16 bg-white p-6 sm:p-8 rounded-3xl border border-pink-rose/50 shadow-luxury">
          <h3 className="font-serif text-xl font-bold text-pink-burgundy text-center mb-2">
            Check Your Membership Status & Reward Points
          </h3>
          <p className="text-xs text-muted-foreground text-center mb-6">
            Enter your registered salon mobile number to check your tier and visit record.
          </p>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <input
              type="tel"
              required
              placeholder="e.g. +91 98300 11223"
              value={phoneSearch}
              onChange={(e) => setPhoneSearch(e.target.value)}
              className="flex-grow px-4 py-3 rounded-full border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
            />
            <button
              type="submit"
              disabled={isSearching}
              className="bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-colors flex items-center justify-center gap-1.5 shadow-luxury"
            >
              <Search className="w-4 h-4" />
              <span>{isSearching ? 'Checking...' : 'Check Points'}</span>
            </button>
          </form>

          {/* Search Result */}
          {customerData && (
            <div className="mt-6 p-6 rounded-2xl bg-pink-blush/40 border border-pink-primary/40 text-left animate-fadeIn">
              <div className="flex justify-between items-start pb-3 border-b border-pink-rose/40">
                <div>
                  <h4 className="font-serif text-xl font-bold text-pink-burgundy">{customerData.full_name}</h4>
                  <p className="text-xs text-muted-foreground">{customerData.phone}</p>
                </div>
                <span className="bg-pink-burgundy text-white px-3 py-1 rounded-full text-xs font-bold">
                  {customerData.membership_tier} Member
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4 text-xs">
                <div>
                  <span className="text-muted-foreground block">Reward Points Balance:</span>
                  <p className="font-serif text-2xl font-bold text-pink-primary">
                    {customerData.loyalty_points} Pts
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground block">Total Salon Visits:</span>
                  <p className="font-serif text-2xl font-bold text-pink-burgundy">
                    {customerData.total_visits} Visits
                  </p>
                </div>
              </div>
            </div>
          )}

          {notFound && (
            <div className="mt-4 p-4 rounded-xl bg-amber-50 text-amber-800 text-xs border border-amber-200 text-center">
              No existing membership record found for this number. Points are automatically activated on your first confirmed salon visit!
            </div>
          )}
        </div>

        {/* Membership Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TIERS.map((tier, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-pink-rose/40 shadow-md flex flex-col justify-between hover:shadow-luxury hover:border-pink-primary transition-all"
            >
              <div>
                <span className="text-xs font-bold text-pink-deep uppercase tracking-wider">
                  {tier.minPoints}
                </span>
                <h3 className="font-serif text-2xl font-bold text-pink-burgundy mt-1 mb-4">
                  {tier.name} Tier
                </h3>

                <div className="space-y-2.5 pt-3 border-t border-pink-rose/40">
                  {tier.benefits.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs text-pink-burgundy/85">
                      <CheckCircle2 className="w-3.5 h-3.5 text-pink-primary flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-pink-rose/40">
                <Link
                  href="/book"
                  className="w-full block text-center bg-pink-burgundy hover:bg-pink-berry text-white text-xs font-semibold py-2.5 rounded-full transition-colors shadow-sm"
                >
                  Book Visit & Earn
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
