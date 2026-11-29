'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Trash2, ZoomIn } from 'lucide-react';
import { GalleryItem, GalleryCategory } from '@/types/database';

const CATEGORIES: GalleryCategory[] = [
  'Bridal Makeup',
  'Hair Transformations',
  'Hair Styling',
  'Skin Treatments',
  'Nail Art',
  'Salon Interior',
  'Events and Celebrations',
];

export default function AdminGalleryPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryCategory>('Bridal Makeup');
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');

  const fetchGallery = async () => {
    try {
      const res = await fetch('/api/admin/gallery');
      const data = await res.json();
      if (data.success) {
        setGallery(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this gallery photograph?')) return;
    try {
      const res = await fetch(`/api/admin/gallery?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchGallery();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          image_url: imageUrl,
          caption,
        }),
      });
      setIsModalOpen(false);
      fetchGallery();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-pink-burgundy">Gallery Management</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Add high-resolution salon photographs and manage portfolio categories.
          </p>
        </div>

        <button
          onClick={() => {
            setTitle('');
            setCategory('Bridal Makeup');
            setImageUrl('https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&q=80&w=800');
            setCaption('');
            setIsModalOpen(true);
          }}
          className="bg-pink-primary hover:bg-pink-deep text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors shadow-luxury flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Photo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="group bg-white rounded-2xl overflow-hidden border border-pink-blush shadow-sm flex flex-col justify-between"
          >
            <div className="relative h-48 w-full bg-pink-blush/30">
              <Image src={item.image_url} alt={item.title} fill className="object-cover" />
              <div className="absolute top-2 left-2 bg-pink-burgundy/80 text-white text-[10px] px-2 py-0.5 rounded-md font-semibold">
                {item.category}
              </div>
            </div>

            <div className="p-4 flex flex-col justify-between flex-grow">
              <div>
                <h4 className="font-serif font-bold text-pink-burgundy text-sm line-clamp-1">{item.title}</h4>
                {item.caption && (
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.caption}</p>
                )}
              </div>

              <div className="pt-3 mt-3 border-t border-pink-blush flex justify-end">
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-pink-burgundy/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-pink-blush animate-fadeIn">
            <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-4">
              Add Photo to Gallery
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Classic Bengali Bridal Saree Draping"
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as GalleryCategory)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Image URL *
                </label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Caption (Optional)
                </label>
                <textarea
                  rows={2}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Brief descriptive note..."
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
                  Upload & Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
