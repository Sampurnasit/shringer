'use client';

import React, { useState, useEffect } from 'react';
import { Star, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { Testimonial } from '@/types/database';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [location, setLocation] = useState('Kolkata');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [serviceExp, setServiceExp] = useState('Bridal Makeup');

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/admin/testimonials');
      const data = await res.json();
      if (data.success) setReviews(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this review from the website?')) return;
    try {
      const res = await fetch(`/api/admin/testimonials?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) fetchReviews();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/admin/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author_name: authorName,
          location_or_service: location,
          rating: Number(rating),
          review_text: reviewText,
          source: 'Google Review',
          service_experienced: serviceExp,
          is_featured: true,
        }),
      });
      setIsModalOpen(false);
      fetchReviews();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-pink-burgundy">Customer Reviews & Google Feedback</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage authentic testimonials displayed across the public website.
          </p>
        </div>

        <button
          onClick={() => {
            setAuthorName('');
            setLocation('Phoolbagan, Kolkata');
            setRating(5);
            setReviewText('');
            setServiceExp('Aroma Wonder Facial');
            setIsModalOpen(true);
          }}
          className="bg-pink-primary hover:bg-pink-deep text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors shadow-luxury flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Approved Testimonial</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white p-6 rounded-3xl border border-pink-blush shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <span className="text-[10px] font-semibold text-pink-burgundy bg-pink-blush px-2.5 py-1 rounded-full border border-pink-rose/40">
                  {rev.source}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-pink-burgundy/90 italic leading-relaxed mb-4">
                "{rev.review_text}"
              </p>
            </div>

            <div className="pt-4 border-t border-pink-blush flex justify-between items-end">
              <div>
                <h4 className="font-serif font-bold text-pink-burgundy text-sm">{rev.author_name}</h4>
                <p className="text-[11px] text-muted-foreground">{rev.location_or_service}</p>
              </div>

              <button
                onClick={() => handleDelete(rev.id)}
                className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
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
              Add Verified Testimonial
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Author Name *
                </label>
                <input
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g. Madhurima Sen"
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Location / Area
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Phoolbagan, Kolkata"
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Star Rating (1-5)
                  </label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Review Text *
                </label>
                <textarea
                  rows={4}
                  required
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Paste verified feedback text..."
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
                  Add Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
