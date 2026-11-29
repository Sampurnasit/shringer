'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Edit2, Trash2, Check, Clock, Sparkles } from 'lucide-react';
import { Service, ServiceCategory } from '@/types/database';
import { initialCategories } from '@/lib/data/initialData';

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState(initialCategories[0].id);
  const [shortDesc, setShortDesc] = useState('');
  const [fullDesc, setFullDesc] = useState('');
  const [priceDisplay, setPriceDisplay] = useState('Starting at ₹999');
  const [priceNum, setPriceNum] = useState<number | ''>(999);
  const [durationMins, setDurationMins] = useState<number>(60);
  const [imageUrl, setImageUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBridal, setIsBridal] = useState(false);
  const [isWellness, setIsWellness] = useState(false);

  const fetchServices = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/services');
      const data = await res.json();
      if (data.success) {
        setServices(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openAddModal = () => {
    setEditingService(null);
    setName('');
    setCategoryId(initialCategories[0].id);
    setShortDesc('');
    setFullDesc('');
    setPriceDisplay('Starting at ₹999');
    setPriceNum(999);
    setDurationMins(60);
    setImageUrl('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800');
    setIsFeatured(false);
    setIsBridal(false);
    setIsWellness(false);
    setIsModalOpen(true);
  };

  const openEditModal = (service: Service) => {
    setEditingService(service);
    setName(service.name);
    setCategoryId(service.category_id);
    setShortDesc(service.short_description);
    setFullDesc(service.full_description);
    setPriceDisplay(service.price_display);
    setPriceNum(service.price ?? '');
    setDurationMins(service.duration_minutes);
    setImageUrl(service.image_url);
    setIsFeatured(service.is_featured);
    setIsBridal(service.is_bridal_special);
    setIsWellness(service.is_wellness);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    try {
      const res = await fetch(`/api/admin/services?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchServices();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cat = initialCategories.find((c) => c.id === categoryId);

    const payload = {
      name,
      category_id: categoryId,
      category_name: cat?.name || 'General Beauty',
      short_description: shortDesc,
      full_description: fullDesc || shortDesc,
      price: priceNum === '' ? null : Number(priceNum),
      price_display: priceDisplay,
      price_type: 'starting_at',
      duration_minutes: Number(durationMins),
      image_url: imageUrl,
      is_featured: isFeatured,
      is_bridal_special: isBridal,
      is_wellness: isWellness,
    };

    try {
      if (editingService) {
        await fetch('/api/admin/services', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingService.id, ...payload }),
        });
      } else {
        await fetch('/api/admin/services', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      setIsModalOpen(false);
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-pink-burgundy">Service Management</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Create, update pricing, edit descriptions, or modify salon treatments.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-pink-primary hover:bg-pink-deep text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors shadow-luxury flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Services Grid */}
      <div className="bg-white rounded-3xl border border-pink-blush shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-pink-blush/40 text-pink-burgundy font-semibold uppercase tracking-wider text-[11px] border-b border-pink-blush">
              <tr>
                <th className="py-3.5 px-6">Service</th>
                <th className="py-3.5 px-6">Category</th>
                <th className="py-3.5 px-6">Pricing</th>
                <th className="py-3.5 px-6">Duration</th>
                <th className="py-3.5 px-6">Badges</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-blush">
              {services.map((srv) => (
                <tr key={srv.id} className="hover:bg-pink-blush/20 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-pink-blush/30 flex-shrink-0">
                        <Image src={srv.image_url} alt={srv.name} fill className="object-cover" />
                      </div>
                      <div>
                        <span className="font-bold text-pink-burgundy block">{srv.name}</span>
                        <span className="text-[11px] text-muted-foreground line-clamp-1 max-w-xs">
                          {srv.short_description}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-6 font-medium text-pink-burgundy">{srv.category_name}</td>

                  <td className="py-4 px-6 font-bold text-pink-primary">{srv.price_display}</td>

                  <td className="py-4 px-6 text-muted-foreground">{srv.duration_minutes} Mins</td>

                  <td className="py-4 px-6">
                    <div className="flex flex-wrap gap-1">
                      {srv.is_featured && (
                        <span className="bg-pink-blush text-pink-burgundy text-[10px] font-bold px-2 py-0.5 rounded-md border border-pink-rose/40">
                          Featured
                        </span>
                      )}
                      {srv.is_bridal_special && (
                        <span className="bg-pink-rose/25 text-pink-deep text-[10px] font-bold px-2 py-0.5 rounded-md border border-pink-rose/40">
                          Bridal
                        </span>
                      )}
                      {srv.is_wellness && (
                        <span className="bg-pink-blush text-pink-berry text-[10px] font-bold px-2 py-0.5 rounded-md border border-pink-rose/40">
                          Wellness
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(srv)}
                        className="p-1.5 text-muted-foreground hover:text-pink-primary rounded-lg hover:bg-pink-blush transition-colors"
                        title="Edit Service"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(srv.id)}
                        className="p-1.5 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                        title="Delete Service"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-pink-burgundy/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-pink-blush animate-fadeIn max-h-[90vh] overflow-y-auto">
            <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-4">
              {editingService ? 'Edit Salon Service' : 'Add New Salon Service'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Service Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Category *
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  >
                    {initialCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Short Summary *
                </label>
                <input
                  type="text"
                  required
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Full Ritual Description
                </label>
                <textarea
                  rows={3}
                  value={fullDesc}
                  onChange={(e) => setFullDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Display Price Text *
                  </label>
                  <input
                    type="text"
                    required
                    value={priceDisplay}
                    onChange={(e) => setPriceDisplay(e.target.value)}
                    placeholder="e.g. Starting at ₹1,499"
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Base Numeric (₹)
                  </label>
                  <input
                    type="number"
                    value={priceNum}
                    onChange={(e) => setPriceNum(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    value={durationMins}
                    onChange={(e) => setDurationMins(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  Image URL (Unsplash or Supabase Storage)
                </label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-pink-burgundy cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="rounded border-pink-blush text-pink-primary focus:ring-pink-primary"
                  />
                  <span>Show in Homepage Featured</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-pink-burgundy cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isBridal}
                    onChange={(e) => setIsBridal(e.target.checked)}
                    className="rounded border-pink-blush text-pink-deep focus:ring-pink-deep"
                  />
                  <span>Bridal Studio Special</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-pink-burgundy cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isWellness}
                    onChange={(e) => setIsWellness(e.target.checked)}
                    className="rounded border-pink-blush text-pink-berry focus:ring-pink-berry"
                  />
                  <span>Holistic Wellness Service</span>
                </label>
              </div>

              <div className="pt-6 flex justify-end gap-3 border-t border-pink-blush">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 border border-pink-blush rounded-full text-xs font-semibold hover:bg-pink-blush text-pink-burgundy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 bg-pink-primary text-white rounded-full text-xs font-semibold hover:bg-pink-deep shadow-luxury"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
