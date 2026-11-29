'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Trash2, Tag, Calendar } from 'lucide-react';
import { Offer } from '@/types/database';

export default function AdminOffersPage() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [badge, setBadge] = useState('Festive 2024');
  const [desc, setDesc] = useState('');
  const [discount, setDiscount] = useState('Special Rate');
  const [imageUrl, setImageUrl] = useState('');

  const fetchOffers = async () => {
    try {
      const res = await fetch('/api/admin/offers');
      const data = await res.json();
      if (data.success) setOffers(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this offer?')) return;
    try {
      const res = await fetch(`/api/admin/offers?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) fetchOffers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/admin/offers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          badge_label: badge,
          description: desc,
          discount_text: discount,
          offer_type: 'seasonal',
          valid_from: new Date().toISOString().split('T')[0],
          valid_until: '2025-12-31',
          image_url: imageUrl,
          cta_text: 'Enquire & Book',
          is_active: true,
        }),
      });
      setIsModalOpen(false);
      fetchOffers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-pink-burgundy">Offers & Packages Management</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Create limited-time promotions, bridal combos, and festive discounts.
          </p>
        </div>

        <button
          onClick={() => {
            setTitle('');
            setBadge('Special Promotion');
            setDesc('');
            setDiscount('Save 15%');
            setImageUrl('https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800');
            setIsModalOpen(true);
          }}
          className="bg-pink-primary hover:bg-pink-deep text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors shadow-luxury flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Offer</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white rounded-3xl overflow-hidden border border-pink-blush shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="relative h-44 w-full bg-pink-blush/30">
                <Image src={offer.image_url} alt={offer.title} fill className="object-cover" />
                <div className="absolute top-3 left-3 bg-pink-burgundy/80 text-white text-[10px] px-2.5 py-1 rounded-full font-bold">
                  {offer.badge_label}
                </div>
              </div>

              <div className="p-6">
                <span className="text-[11px] font-bold text-pink-deep bg-pink-blush px-2.5 py-1 rounded-md inline-block mb-2 border border-pink-rose/40">
                  {offer.discount_text}
                </span>
                <h3 className="font-serif text-xl font-bold text-pink-burgundy mb-2">{offer.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{offer.description}</p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-pink-blush flex justify-end">
              <button
                onClick={() => handleDelete(offer.id)}
                className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove Offer</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-pink-burgundy/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-pink-blush animate-fadeIn">
            <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-4">
              Create Promotional Offer
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Offer Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Durga Puja Radiance Combo"
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Badge Label
                  </label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="e.g. Festive Special"
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Discount / Savings Text
                  </label>
                  <input
                    type="text"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    placeholder="e.g. Save 20%"
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Describe inclusions and package details..."
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Banner Image URL
                </label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-pink-blush">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-pink-blush rounded-full text-xs font-semibold hover:bg-pink-blush text-pink-burgundy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-pink-primary text-white rounded-full text-xs font-semibold hover:bg-pink-deep shadow-luxury"
                >
                  Publish Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
