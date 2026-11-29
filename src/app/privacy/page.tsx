import React from 'react';
import SectionHeading from '@/components/common/SectionHeading';

export const metadata = {
  title: 'Privacy Policy | New Shringer',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-pink-bg min-h-screen py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Client Trust"
          title="Privacy Policy"
          description="Last updated: November 2024"
        />

        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-pink-blush shadow-sm text-xs sm:text-sm text-pink-burgundy leading-relaxed space-y-6">
          <section>
            <h3 className="font-serif text-lg font-bold text-pink-burgundy mb-2">1. Introduction</h3>
            <p className="text-muted-foreground">
              New Shringer Ladies Salon & Holistic Wellness ("New Shringer", "we", "our") values the privacy of our
              patrons. This Privacy Policy outlines how we collect, store, and utilize your personal information
              when you use our website or visit our salon in Phoolbagan, Kolkata.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-lg font-bold text-pink-burgundy mb-2">2. Information We Collect</h3>
            <p className="text-muted-foreground">
              When scheduling appointments, completing beauty quiz assessments, or making product inquiries, we may collect:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
              <li>Contact details: Name, mobile phone number, WhatsApp number, and optional email address.</li>
              <li>Booking details: Selected service, preferred date, preferred time slot, and special notes.</li>
              <li>Customer history: Frequency of visits, membership tier, and loyalty points.</li>
            </ul>
          </section>

          <section>
            <h3 className="font-serif text-lg font-bold text-pink-burgundy mb-2">3. How Information is Used</h3>
            <p className="text-muted-foreground">
              Your details are exclusively used to confirm salon bookings, deliver customized aesthetic treatments,
              process digital gift card previews, and provide customer support. We never sell or license personal client
              information to external marketing firms.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-lg font-bold text-pink-burgundy mb-2">4. Data Security</h3>
            <p className="text-muted-foreground">
              We employ strict access controls, HTTPS encryption, and secure administrative authorization to safeguard
              customer records from unauthorized access.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-lg font-bold text-pink-burgundy mb-2">5. Contact Us</h3>
            <p className="text-muted-foreground">
              If you have inquiries regarding your personal records, contact us at:{' '}
              <strong className="text-pink-burgundy">anjali_basak70@yahoo.com</strong> or call{' '}
              <strong className="text-pink-burgundy">+91 92312 76329</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
