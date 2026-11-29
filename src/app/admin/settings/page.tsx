'use client';

import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { WebsiteSettings } from '@/types/database';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setSettings(data.data);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setIsSaving(true);
    setIsSaved(false);

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (data.success) {
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (!settings) return <div className="p-8 text-center text-xs">Loading settings...</div>;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-serif text-3xl font-bold text-pink-burgundy">Business Information & Site Settings</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Configure verified contact info, salon opening hours, WhatsApp helpline, and announcement banner.
        </p>
      </div>

      {isSaved && (
        <div className="p-4 bg-emerald-50 text-emerald-800 text-xs rounded-2xl border border-emerald-200 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>Business settings updated successfully.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-10 rounded-3xl border border-pink-rose/40 shadow-sm space-y-6">
        <h3 className="font-serif text-xl font-bold text-pink-burgundy border-b border-pink-rose/40 pb-3">
          1. Brand & Founder Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
              Salon Name
            </label>
            <input
              type="text"
              value={settings.salon_name}
              onChange={(e) => setSettings({ ...settings, salon_name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
              Founder & Director
            </label>
            <input
              type="text"
              value={settings.founder_name}
              onChange={(e) => setSettings({ ...settings, founder_name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
            />
          </div>
        </div>

        <h3 className="font-serif text-xl font-bold text-pink-burgundy border-b border-pink-rose/40 pb-3 pt-4">
          2. Verified Contact Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
              Primary Phone
            </label>
            <input
              type="text"
              value={settings.primary_phone}
              onChange={(e) => setSettings({ ...settings, primary_phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
              Secondary Phone
            </label>
            <input
              type="text"
              value={settings.secondary_phone}
              onChange={(e) => setSettings({ ...settings, secondary_phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
              WhatsApp Helpline (Numeric)
            </label>
            <input
              type="text"
              value={settings.whatsapp_number}
              onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
            Official Email Address
          </label>
          <input
            type="email"
            value={settings.email}
            onChange={(e) => setSettings({ ...settings, email: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
          />
        </div>

        <h3 className="font-serif text-xl font-bold text-pink-burgundy border-b border-pink-blush pb-3 pt-4">
          3. Physical Location & Hours
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
              Address Line 1
            </label>
            <input
              type="text"
              value={settings.address_line1}
              onChange={(e) => setSettings({ ...settings, address_line1: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
              Address Line 2 (Landmark)
            </label>
            <input
              type="text"
              value={settings.address_line2}
              onChange={(e) => setSettings({ ...settings, address_line2: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
              Operating Days Text
            </label>
            <input
              type="text"
              value={settings.days_open}
              onChange={(e) => setSettings({ ...settings, days_open: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                Opens At
              </label>
              <input
                type="text"
                value={settings.opening_time}
                onChange={(e) => setSettings({ ...settings, opening_time: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                Closes At
              </label>
              <input
                type="text"
                value={settings.closing_time}
                onChange={(e) => setSettings({ ...settings, closing_time: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
              />
            </div>
          </div>
        </div>

        <h3 className="font-serif text-xl font-bold text-pink-burgundy border-b border-pink-blush pb-3 pt-4">
          4. Homepage Announcement Banner
        </h3>

        <div>
          <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
            Announcement Text
          </label>
          <input
            type="text"
            value={settings.announcement_banner || ''}
            onChange={(e) => setSettings({ ...settings, announcement_banner: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
          />
        </div>

        <div className="pt-6 border-t border-pink-blush flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="bg-pink-primary hover:bg-pink-deep text-white text-xs sm:text-sm font-semibold px-8 py-3.5 rounded-full transition-colors shadow-luxury flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving Changes...' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
