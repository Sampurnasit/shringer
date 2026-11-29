'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  Send,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { getWhatsAppUrl } from '@/lib/utils';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const whatsappUrl = getWhatsAppUrl(
    '919231276329',
    'Hello New Shringer, I would like to get in touch regarding a salon inquiry.'
  );

  return (
    <div className="bg-pink-bg min-h-screen py-16 md:py-24 text-pink-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Get in Touch"
          title="Visit or Contact New Shringer"
          description="We are delighted to assist you with appointments, bridal queries, Aroma Wonder orders, or holistic wellness sessions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Verified Info Column */}
          <div className="lg:col-span-5 bg-white p-8 sm:p-10 rounded-3xl border border-pink-rose/50 shadow-luxury space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 text-pink-deep text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5 text-pink-primary" />
                <span>Established 1987</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-pink-burgundy">Salon Headquarters</h3>
              <p className="text-xs text-pink-muted mt-1">
                Founded & managed by Mrs. Anjali Basak.
              </p>
            </div>

            <div className="space-y-6 text-sm text-pink-dark">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-blush/80 border border-pink-rose/40 flex items-center justify-center text-pink-primary flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-pink-burgundy font-semibold">Address</strong>
                  <span className="text-pink-muted leading-relaxed block mt-0.5">
                    P-282/C, Narkeldanga Main Road, Near Phool Bagan Metro Station, Opposite Suraksha Diagnostic, Beleghata / Kankurgachi, Kolkata - 700054, West Bengal, India
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-blush/80 border border-pink-rose/40 flex items-center justify-center text-pink-primary flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-pink-burgundy font-semibold">Telephone & WhatsApp</strong>
                  <a href="tel:+919231276329" className="text-pink-muted hover:text-pink-deep block mt-0.5">
                    +91 92312 76329
                  </a>
                  <a href="tel:+919231677569" className="text-pink-muted hover:text-pink-deep block">
                    +91 92316 77569
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-blush/80 border border-pink-rose/40 flex items-center justify-center text-pink-primary flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-pink-burgundy font-semibold">Official Email</strong>
                  <a href="mailto:anjali_basak70@yahoo.com" className="text-pink-muted hover:text-pink-deep block mt-0.5">
                    anjali_basak70@yahoo.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-blush/80 border border-pink-rose/40 flex items-center justify-center text-pink-primary flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-pink-burgundy font-semibold">Business Hours</strong>
                  <span className="text-pink-muted block mt-0.5">
                    Monday – Sunday: 10:00 AM – 8:30 PM (All 7 Days)
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-pink-rose/40">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white py-3 rounded-full text-xs font-semibold shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp Directly</span>
              </a>
            </div>
          </div>

          {/* Right Inquiry Form & Google Map */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-pink-rose/50 shadow-luxury">
              <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-2">Send an Enquiry</h3>
              <p className="text-xs text-pink-muted mb-6">
                Fill in your details below and our team will get back to you promptly.
              </p>

              {submitted ? (
                <div className="p-8 text-center bg-pink-bg rounded-2xl border border-pink-rose/50 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="font-serif text-2xl font-bold text-pink-burgundy">Thank You!</h4>
                  <p className="text-xs sm:text-sm text-pink-muted mt-2 max-w-md mx-auto">
                    Your enquiry has been received. Our team at New Shringer will review your message and contact you via phone or WhatsApp shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs font-semibold text-pink-primary hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sreya Roy"
                        className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98300 00000"
                        className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                        Enquiry Type
                      </label>
                      <select className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary">
                        <option>General Salon Inquiry</option>
                        <option>Bridal Consultation</option>
                        <option>Aroma Wonder Products</option>
                        <option>Upahar Boutique</option>
                        <option>Yoga / "Know Yourself" Wellness</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="How can we assist you?"
                      className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs sm:text-sm font-bold py-3.5 rounded-full transition-colors shadow-pink-glow flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending...' : 'Submit Message'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Google Maps Embed */}
            <div className="h-80 rounded-3xl overflow-hidden shadow-luxury border border-pink-rose/50">
              <iframe
                title="New Shringer Google Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.1485608316824!2d88.3887413!3d22.5735165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027661b17b6dc1%3A0xe54e6012678da47f!2sPhoolbagan%20Metro%20Station!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
