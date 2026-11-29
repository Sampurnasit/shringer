'use client';

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/utils';

interface WhatsAppButtonProps {
  phoneNumber: string;
}

export default function WhatsAppButton({ phoneNumber }: WhatsAppButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMessage =
    'Hello New Shringer! I would like to inquire about your salon services and book a consultation.';

  const chatUrl = getWhatsAppUrl(phoneNumber, defaultMessage);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Popover Callout */}
      {isOpen && (
        <div className="mb-3 w-72 bg-white rounded-2xl shadow-luxury p-4 border border-pink-rose/50 animate-slideUp text-pink-dark">
          <div className="flex justify-between items-center pb-2 border-b border-pink-rose/30">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold text-xs text-pink-burgundy">New Shringer Helpdesk</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-pink-muted hover:text-pink-primary"
              aria-label="Close WhatsApp chat popup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-3 text-xs text-pink-muted leading-relaxed font-normal">
            Welcome to New Shringer! How may we assist you today? We can answer questions on bridal packages, facials, Aroma Wonder, or Upahar.
          </div>

          <a
            href={chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white py-2 px-3 rounded-xl text-xs font-bold shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>
      )}

      {/* Main Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 focus:outline-none"
        aria-label="Contact New Shringer on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-600" />
        </span>
      </button>
    </div>
  );
}
