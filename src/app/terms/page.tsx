import React from 'react';
import SectionHeading from '@/components/common/SectionHeading';

export const metadata = {
  title: 'Terms & Conditions | New Shringer',
};

export default function TermsConditionsPage() {
  return (
    <div className="bg-pink-bg min-h-screen py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Salon Guidelines"
          title="Terms & Conditions"
          description="Last updated: November 2024"
        />

        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-pink-blush shadow-sm text-xs sm:text-sm text-pink-burgundy leading-relaxed space-y-6">
          <section>
            <h3 className="font-serif text-lg font-bold text-pink-burgundy mb-2">1. Salon Operating Guidelines</h3>
            <p className="text-muted-foreground">
              New Shringer is an exclusive ladies' beauty salon and wellness centre located in Phoolbagan, Kolkata.
              All visits and treatment suites are reserved for female clients and accompanied family members.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-lg font-bold text-pink-burgundy mb-2">2. Appointments & Scheduling</h3>
            <p className="text-muted-foreground">
              Submissions through the website booking tool constitute an appointment request. Confirmed bookings will
              be acknowledged via phone or WhatsApp confirmation. Please arrive 10 minutes prior to your scheduled
              time. If you need to reschedule or cancel, please give us at least 4 hours' notice.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-lg font-bold text-pink-burgundy mb-2">3. Bridal Bookings & Consultations</h3>
            <p className="text-muted-foreground">
              Bridal makeup packages require pre-booking and consultation. Booking dates during peak wedding seasons
              are secured upon mutual confirmation.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-lg font-bold text-pink-burgundy mb-2">4. Holistic Wellness & Non-Medical Scope</h3>
            <p className="text-muted-foreground">
              Yoga, meditation, and "Know Yourself" counselling sessions are holistic well-being practices intended
              for stress relief and lifestyle balance. They are not medical treatments or psychiatric diagnoses.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
