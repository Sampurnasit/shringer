import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/common/WhatsAppButton';
import SchemaJsonLd from '@/components/common/SchemaJsonLd';
import { getSettings } from '@/lib/data/store';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: {
      default: `${settings.salon_name} | Ladies Beauty Salon & Holistic Wellness, Kolkata`,
      template: `%s | ${settings.salon_name}`,
    },
    description: `Established in 1987 in Phoolbagan, Kolkata. ${settings.salon_name} offers premium hair care, skin treatments, royal Bengali bridal makeup, Aroma Wonder herbal products, Upahar boutique, and holistic wellness.`,
    keywords: [
      'New Shringer',
      'Ladies salon Kolkata',
      'Beauty parlour Phoolbagan',
      'Bengali bridal makeup Kolkata',
      'Aroma Wonder Kolkata',
      'Holistic wellness for women Kolkata',
      'Hydra facial Kolkata',
      'Upahar gift shop Phoolbagan',
    ],
    authors: [{ name: 'Mrs. Anjali Basak' }],
    creator: 'New Shringer',
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: 'https://www.newshringer.in/',
      siteName: settings.salon_name,
      title: `${settings.salon_name} | Timeless Beauty & Holistic Wellness (Est. 1987)`,
      description: 'Rediscover the Beauty of Being You. 38+ years of beauty excellence in Phoolbagan, Kolkata.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&q=80&w=1200',
          width: 1200,
          height: 630,
          alt: 'New Shringer Bridal & Beauty Salon Kolkata',
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-pink-bg text-pink-dark antialiased selection:bg-pink-primary/20 selection:text-pink-burgundy font-sans">
        <SchemaJsonLd />
        <Navbar settings={settings} />
        <main className="flex-grow">{children}</main>
        <Footer settings={settings} />
        <WhatsAppButton phoneNumber={settings.whatsapp_number} />
      </body>
    </html>
  );
}
