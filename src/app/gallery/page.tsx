'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Eye, X, ZoomIn } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { initialGallery } from '@/lib/data/initialData';
import { GalleryCategory, GalleryItem } from '@/types/database';

const categories: ('All' | GalleryCategory)[] = [
  'All',
  'Bridal Makeup',
  'Hair Transformations',
  'Hair Styling',
  'Skin Treatments',
  'Nail Art',
  'Salon Interior',
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredGallery =
    selectedCategory === 'All'
      ? initialGallery
      : initialGallery.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-pink-bg min-h-screen py-16 md:py-24 text-pink-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Visual Portfolio"
          title="Artistry & Transformations Gallery"
          description="A glimpse of authentic client transformations, bridal memories, and our peaceful Phoolbagan sanctuary."
        />

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-pink-primary text-white shadow-pink-glow'
                  : 'bg-white text-pink-burgundy border border-pink-rose/40 hover:bg-pink-blush/60 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative h-80 rounded-2xl overflow-hidden bg-white border border-pink-rose/40 shadow-md hover:shadow-luxury hover:border-pink-primary cursor-pointer transition-all"
            >
              <Image
                src={item.image_url}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-burgundy/85 via-pink-burgundy/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest text-pink-rose mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold">{item.title}</h3>
                {item.caption && <p className="text-xs text-pink-blush/85 mt-1 line-clamp-2">{item.caption}</p>}
                <div className="mt-3 flex items-center gap-1.5 text-xs text-pink-rose font-medium">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Click to view</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeItem && (
          <div
            className="fixed inset-0 z-50 bg-pink-burgundy/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setActiveItem(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-pink-rose/40"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-pink-burgundy/80 text-white flex items-center justify-center hover:bg-pink-burgundy transition-colors"
                aria-label="Close image popup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-[60vh] min-h-[350px] w-full bg-pink-burgundy">
                <Image
                  src={activeItem.image_url}
                  alt={activeItem.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="p-6 bg-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-xs font-semibold text-pink-deep uppercase tracking-wider">
                    {activeItem.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-pink-burgundy">{activeItem.title}</h3>
                  {activeItem.caption && (
                    <p className="text-xs sm:text-sm text-pink-muted mt-1">{activeItem.caption}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
