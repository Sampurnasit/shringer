'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Phone,
  User,
  Mail,
  FileText,
  MessageCircle,
  Copy,
  Check,
} from 'lucide-react';
import { initialServices, initialCategories } from '@/lib/data/initialData';
import { Service, Appointment } from '@/types/database';
import { getWhatsAppUrl } from '@/lib/utils';

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
];

function BookingContent() {
  const searchParams = useSearchParams();
  const preSelectedServiceParam = searchParams.get('service');

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');

  // Customer Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Auto-select service if passed via URL parameter
  useEffect(() => {
    if (preSelectedServiceParam) {
      const found = initialServices.find(
        (s) => s.name.toLowerCase() === preSelectedServiceParam.toLowerCase() ||
               s.slug.toLowerCase() === preSelectedServiceParam.toLowerCase()
      );
      if (found) {
        setSelectedService(found);
      }
    }
  }, [preSelectedServiceParam]);

  // Set min date to today and max date to 60 days in future
  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const filteredServices =
    selectedCategory === 'all'
      ? initialServices
      : initialServices.filter((s) => s.category_id === selectedCategory);

  const handleNextStep = () => {
    setSubmissionError(null);
    if (currentStep === 1 && !selectedService) {
      setSubmissionError('Please select a salon or wellness service to proceed.');
      return;
    }
    if (currentStep === 2 && !selectedDate) {
      setSubmissionError('Please select your preferred appointment date.');
      return;
    }
    if (currentStep === 3 && !selectedTimeSlot) {
      setSubmissionError('Please select an available time slot.');
      return;
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setSubmissionError(null);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setSubmissionError('Name and phone number are required.');
      return;
    }

    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          service_id: selectedService?.id,
          service_name: selectedService?.name,
          category_name: selectedService?.category_name,
          preferred_date: selectedDate,
          preferred_time_slot: selectedTimeSlot,
          notes: customerNotes,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to submit booking request.');
      }

      setConfirmedBooking(result.data);
      setCurrentStep(5); // Move to Step 5: Confirmation
    } catch (err: any) {
      setSubmissionError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyReference = () => {
    if (confirmedBooking) {
      navigator.clipboard.writeText(confirmedBooking.booking_reference);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  };

  // WhatsApp confirmation message
  const whatsappMsg = confirmedBooking
    ? `Hello New Shringer! I have submitted an appointment request (Ref: ${confirmedBooking.booking_reference}) for ${confirmedBooking.service_name} on ${confirmedBooking.preferred_date} at ${confirmedBooking.preferred_time_slot}. Please confirm availability.`
    : '';

  const whatsappUrl = getWhatsAppUrl('919231276329', whatsappMsg);

  return (
    <div className="bg-pink-bg min-h-screen py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Stepper */}
        <div className="mb-12">
          <div className="text-center mb-6">
            <span className="text-xs font-semibold text-pink-deep uppercase tracking-[0.25em]">
              Online Booking
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-pink-burgundy mt-1">
              Book Your Salon Appointment
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Follow 4 simple steps to request your preferred treatment and time.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { num: 1, title: 'Service' },
              { num: 2, title: 'Date' },
              { num: 3, title: 'Time Slot' },
              { num: 4, title: 'Details' },
            ].map((step) => {
              const isActive = currentStep === step.num;
              const isCompleted = currentStep > step.num || currentStep === 5;
              return (
                <div key={step.num} className="flex flex-col items-center">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isCompleted
                        ? 'bg-emerald-600 text-white'
                        : isActive
                        ? 'bg-pink-burgundy text-white border-2 border-pink-primary shadow-sm'
                        : 'bg-white text-muted-foreground border border-pink-blush'
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : step.num}
                  </div>
                  <span
                    className={`text-[11px] font-semibold mt-1.5 hidden sm:block ${
                      isActive ? 'text-pink-burgundy font-bold' : 'text-muted-foreground'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Error Notification */}
        {submissionError && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{submissionError}</span>
          </div>
        )}

        {/* Step Container Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-pink-rose/50 shadow-luxury">
          {/* ================= STEP 1: SELECT SERVICE ================= */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="border-b border-pink-rose/40 pb-4">
                <h3 className="font-serif text-2xl font-bold text-pink-burgundy">
                  Step 1: Choose Your Service
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Select a category or browse all available treatments.
                </p>
              </div>

              {/* Category selector */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`text-xs px-4 py-2 rounded-full font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === 'all'
                      ? 'bg-pink-burgundy text-white shadow-sm'
                      : 'bg-pink-blush text-pink-burgundy hover:bg-pink-rose/30 border border-pink-rose/40'
                  }`}
                >
                  All Categories
                </button>
                {initialCategories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCategory(c.id)}
                    className={`text-xs px-4 py-2 rounded-full font-semibold transition-colors whitespace-nowrap ${
                      selectedCategory === c.id
                        ? 'bg-pink-burgundy text-white shadow-sm'
                        : 'bg-pink-blush text-pink-burgundy hover:bg-pink-rose/30 border border-pink-rose/40'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>

              {/* Services List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[420px] overflow-y-auto pr-2">
                {filteredServices.map((service) => {
                  const isSelected = selectedService?.id === service.id;
                  return (
                    <div
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-2 border-pink-primary bg-pink-blush/60 shadow-md'
                          : 'border border-pink-rose/40 bg-white hover:border-pink-primary shadow-sm'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-serif font-bold text-pink-burgundy text-base">{service.name}</h4>
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                            isSelected ? 'bg-pink-primary border-pink-primary text-white' : 'border-pink-rose/50'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
                        {service.short_description}
                      </p>

                      <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-pink-rose/40">
                        <span className="text-pink-primary font-bold">{service.price_display}</span>
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3 text-pink-primary" />
                          {service.duration_minutes} Mins
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-pink-rose/40 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!selectedService}
                  className="bg-pink-primary hover:bg-pink-deep disabled:opacity-50 text-pink-dark hover:text-white text-xs sm:text-sm font-bold px-8 py-3 rounded-full transition-colors flex items-center gap-2 shadow-luxury"
                >
                  <span>Select Date</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 2: SELECT DATE ================= */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="border-b border-pink-rose/40 pb-4">
                <h3 className="font-serif text-2xl font-bold text-pink-burgundy">
                  Step 2: Choose Preferred Date
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Selected Service: <strong className="text-pink-burgundy">{selectedService?.name}</strong>
                </p>
              </div>

              <div className="max-w-md mx-auto py-6">
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-2">
                  Appointment Date *
                </label>
                <div className="relative">
                  <input
                    type="date"
                    min={today}
                    max={maxDate}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-sm font-medium focus:outline-none focus:border-pink-primary text-pink-burgundy"
                  />
                  <CalendarIcon className="w-5 h-5 text-pink-primary absolute right-4 top-3.5 pointer-events-none" />
                </div>

                <div className="mt-6 p-4 rounded-xl bg-pink-blush/50 border border-pink-rose/40 text-xs text-muted-foreground space-y-1">
                  <p className="font-semibold text-pink-burgundy">Salon Hours:</p>
                  <p>• Open Monday through Sunday: 10:00 AM – 8:30 PM (All 7 Days)</p>
                  <p>• Bookings can be scheduled up to 60 days in advance.</p>
                </div>
              </div>

              <div className="pt-6 border-t border-pink-rose/40 flex justify-between">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="border border-pink-rose/40 hover:bg-pink-blush text-pink-burgundy text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!selectedDate}
                  className="bg-pink-primary hover:bg-pink-deep disabled:opacity-50 text-pink-dark hover:text-white text-xs sm:text-sm font-bold px-8 py-3 rounded-full transition-colors flex items-center gap-2 shadow-luxury"
                >
                  <span>Select Time Slot</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 3: SELECT TIME ================= */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="border-b border-pink-rose/40 pb-4">
                <h3 className="font-serif text-2xl font-bold text-pink-burgundy">
                  Step 3: Select Time Slot
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Preferred Date: <strong className="text-pink-burgundy">{selectedDate}</strong>
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 py-4">
                {TIME_SLOTS.map((slot) => {
                  const isSelected = selectedTimeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`py-3 px-2 rounded-xl text-xs font-semibold border transition-all flex flex-col items-center gap-1 ${
                        isSelected
                          ? 'bg-pink-burgundy text-white border-2 border-pink-primary shadow-md scale-105'
                          : 'bg-white text-pink-burgundy border border-pink-rose/40 hover:bg-pink-blush/60 shadow-sm'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 text-pink-primary" />
                      <span>{slot}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-pink-rose/40 flex justify-between">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="border border-pink-rose/40 hover:bg-pink-blush text-pink-burgundy text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!selectedTimeSlot}
                  className="bg-pink-primary hover:bg-pink-deep disabled:opacity-50 text-pink-dark hover:text-white text-xs sm:text-sm font-bold px-8 py-3 rounded-full transition-colors flex items-center gap-2 shadow-luxury"
                >
                  <span>Enter Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 4: CUSTOMER DETAILS ================= */}
          {currentStep === 4 && (
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              <div className="border-b border-pink-rose/40 pb-4">
                <h3 className="font-serif text-2xl font-bold text-pink-burgundy">
                  Step 4: Your Contact Information
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  We will use these details to contact you and confirm your visit.
                </p>
              </div>

              {/* Booking Summary Box */}
              <div className="p-4 rounded-2xl bg-pink-blush/60 border border-pink-rose/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                <div>
                  <span className="font-bold text-pink-burgundy block">{selectedService?.name}</span>
                  <span className="text-muted-foreground">
                    {selectedDate} at {selectedTimeSlot} ({selectedService?.duration_minutes} Mins)
                  </span>
                </div>
                <span className="bg-pink-burgundy text-white px-3 py-1 rounded-full font-semibold">
                  {selectedService?.price_display}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                    Your Full Name *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Madhurima Sen"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
                    />
                    <User className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98300 12345"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
                    />
                    <Phone className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                  Email Address (Optional)
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="madhurima@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
                  />
                  <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1.5">
                  Special Notes or Skin/Hair Concerns (Optional)
                </label>
                <div className="relative">
                  <textarea
                    rows={3}
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="Any sensitivity, event timing, or specific requests..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-pink-rose/40 bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
                  />
                  <FileText className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div className="pt-6 border-t border-pink-rose/40 flex justify-between">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={isSubmitting}
                  className="border border-pink-rose/40 hover:bg-pink-blush text-pink-burgundy text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs sm:text-sm font-bold px-8 py-3 rounded-full transition-colors shadow-luxury flex items-center gap-2"
                >
                  <span>{isSubmitting ? 'Submitting Request...' : 'Confirm Appointment Request'}</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* ================= STEP 5: CONFIRMATION ================= */}
          {currentStep === 5 && confirmedBooking && (
            <div className="text-center py-8 space-y-6 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-pink-burgundy bg-pink-blush px-3.5 py-1 rounded-full border border-pink-rose/50">
                  Status: Pending Approval
                </span>
                <h3 className="font-serif text-3xl font-bold text-pink-burgundy mt-3">
                  Appointment Request Received
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-2 max-w-lg mx-auto">
                  Thank you, <strong className="text-pink-burgundy">{confirmedBooking.customer_name}</strong>. Your
                  appointment request has been logged in our system. Our team at New Shringer will review slot
                  availability and confirm with you via phone or WhatsApp.
                </p>
              </div>

              {/* Reference Card */}
              <div className="max-w-md mx-auto p-6 bg-pink-blush/40 rounded-2xl border border-pink-rose/50 text-left space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-pink-rose/40">
                  <span className="text-xs text-muted-foreground">Booking Reference:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-pink-burgundy">
                      {confirmedBooking.booking_reference}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyReference}
                      className="text-pink-primary hover:text-pink-deep"
                      aria-label="Copy booking reference"
                    >
                      {copiedRef ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="text-xs space-y-1.5 text-pink-burgundy/90">
                  <p>
                    <span className="text-muted-foreground">Service:</span> {confirmedBooking.service_name}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Date:</span> {confirmedBooking.preferred_date}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Time Slot:</span> {confirmedBooking.preferred_time_slot}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Contact Phone:</span> {confirmedBooking.customer_phone}
                  </p>
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Confirmation on WhatsApp</span>
                </a>

                <Link
                  href="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center border border-pink-rose/40 hover:bg-pink-blush text-pink-burgundy px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Return to Homepage</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-pink-bg flex items-center justify-center p-8 text-xs font-semibold text-pink-burgundy">Loading booking calendar...</div>}>
      <BookingContent />
    </Suspense>
  );
}
