import React from 'react';

export default function SchemaJsonLd() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'New Shringer',
    alternateName: 'New Shringer Ladies Salon & Beauty Parlour',
    description:
      'Established in 1987 in Kolkata. Ladies beauty salon, Bengali bridal makeup, Aroma Wonder herbal products, Upahar boutique, and holistic wellness.',
    url: 'https://www.newshringer.in/',
    telephone: '+91 92312 76329',
    email: 'anjali_basak70@yahoo.com',
    foundingDate: '1987',
    founder: {
      '@type': 'Person',
      name: 'Mrs. Anjali Basak',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'P-282/C, Narkeldanga Main Road, Near Phool Bagan Metro Station',
      addressLocality: 'Beleghata, Kankurgachi',
      addressRegion: 'Kolkata, West Bengal',
      postalCode: '700054',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '22.5735165',
      longitude: '88.3887413',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '10:00',
        closes: '20:30',
      },
    ],
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, UPI',
    hasMap: 'https://maps.google.com/?cid=16523315757913349247',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
