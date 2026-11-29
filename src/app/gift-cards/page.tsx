'use client';

import React, { useState } from 'react';
import { Gift, Sparkles, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { getWhatsAppUrl } from '@/lib/utils';

const PRESET_AMOUNTS = [1000, 2500, 5000, 10000];

export default function GiftCardsPage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [personalMessage, setPersonalMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const finalAmount = customAmount ? Number(customAmount) : selectedAmount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderPhone || !recipientName || !finalAmount) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/gift-cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_name: senderName,
          sender_phone: senderPhone,
          recipient_name: recipientName,
          amount: finalAmount,
          personal_message: personalMessage,
        }),
      });

      const res = await response.json();
      if (!res.success) throw new Error(res.error || 'Failed to submit gift card request');
      setIsSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappInquiryUrl = getWhatsAppUrl(
    '919231276329',
    `Hello New Shringer, I would like to purchase a Digital Gift Voucher of ₹${finalAmount} for ${recipientName || 'a loved one'}. Please guide me on payment and confirmation.`
  );

  return (
    <div className="bg-pink-bg min-h-screen py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Celebrations & Care"
          title="Digital Gift Vouchers"
          description="Gift the experience of peaceful holistic care, herbal facials, or hair therapies to someone special in Kolkata."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-pink-rose/50 shadow-luxury">
            {isSubmitted ? (
              <div className="text-center py-8 space-y-4 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-2xl font-bold text-pink-burgundy">
                  Gift Voucher Request Received
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
                  Thank you, <strong className="text-pink-burgundy">{senderName}</strong>. Your gift card inquiry for ₹{finalAmount} has been created. To finalize payment and receive the printable digital certificate, please reach out via WhatsApp or visit our salon counter.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3 rounded-full text-xs font-semibold shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Complete Purchase on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-2">
                    1. Select Voucher Value *
                  </label>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {PRESET_AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amt);
                          setCustomAmount('');
                        }}
                        className={`py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                          selectedAmount === amt && !customAmount
                            ? 'bg-pink-burgundy text-white border-2 border-pink-primary shadow-sm'
                            : 'bg-white text-pink-burgundy border border-pink-rose/40 hover:bg-pink-blush/50 shadow-sm'
                        }`}
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>

                  <input
                    type="number"
                    placeholder="Or enter custom amount in ₹"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                      Your Name (Sender) *
                    </label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Priyadarshini Sen"
                      className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                      Your Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="+91 98300 00000"
                      className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                    Recipient Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g. Moumita Sen"
                    className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                    Personal Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={personalMessage}
                    onChange={(e) => setPersonalMessage(e.target.value)}
                    placeholder="Wishing you peace and radiance on your special day..."
                    className="w-full px-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs sm:text-sm font-bold py-3.5 rounded-full transition-colors shadow-luxury flex items-center justify-center gap-2"
                  >
                    <Gift className="w-4 h-4" />
                    <span>{isSubmitting ? 'Creating Gift Voucher...' : 'Generate Gift Voucher Preview & Inquire'}</span>
                  </button>
                  <p className="text-[11px] text-muted-foreground text-center mt-2">
                    Note: Payment is finalized securely with salon management via UPI, card, or cash.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Live Luxury Card Preview */}
          <div className="lg:col-span-5 sticky top-24 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-burgundy block">
              Live Gift Card Preview:
            </span>

            <div className="relative rounded-3xl p-8 bg-gradient-to-br from-pink-burgundy via-pink-berry to-pink-deep text-white border-2 border-pink-primary/40 shadow-2xl overflow-hidden min-h-[300px] flex flex-col justify-between">
              {/* Pink decorative watermark */}
              <div className="absolute top-0 right-0 -mr-10 -mt-10 w-44 h-44 rounded-full bg-pink-primary/20 pointer-events-none blur-xl" />

              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-serif text-2xl font-bold tracking-tight text-white">
                      New Shringer
                    </span>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-pink-blush/80">
                      Ladies Salon & Wellness • Est. 1987
                    </p>
                  </div>
                  <Gift className="w-6 h-6 text-pink-blush" />
                </div>

                <div className="mt-8">
                  <span className="text-[11px] uppercase tracking-widest text-pink-blush/80 block">
                    GIFT VOUCHER VALUE
                  </span>
                  <p className="font-serif text-4xl font-bold text-white mt-0.5">
                    ₹{finalAmount ? finalAmount.toLocaleString('en-IN') : '0'}
                  </p>
                </div>
              </div>

              <div>
                <div className="border-t border-white/20 pt-4 flex justify-between items-end">
                  <div>
                    <span className="text-[10px] uppercase text-pink-blush/70 block">FOR</span>
                    <p className="text-sm font-semibold text-white">
                      {recipientName || 'Recipient Name'}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase text-pink-blush/70 block">FROM</span>
                    <p className="text-sm font-semibold text-pink-rose">
                      {senderName || 'Your Name'}
                    </p>
                  </div>
                </div>

                {personalMessage && (
                  <p className="mt-3 text-[11px] text-white/90 italic line-clamp-2 border-t border-white/10 pt-2">
                    "{personalMessage}"
                  </p>
                )}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-pink-blush text-xs text-muted-foreground">
              <p className="font-semibold text-pink-burgundy mb-1">Voucher Terms:</p>
              <p>• Redeemable across all salon services, Aroma Wonder products, and Upahar items.</p>
              <p>• Valid for 12 months from the date of issue.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
