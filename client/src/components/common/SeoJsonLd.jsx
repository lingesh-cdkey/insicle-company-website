import React from 'react';
import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../../data/siteConfig';

export default function SeoJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.company.name,
    legalName: siteConfig.company.legalName,
    description: siteConfig.company.shortBlurb,
    url: typeof window !== 'undefined' ? window.location.origin : 'https://insicle.com',
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 42, Anna Nagar East, 2nd Avenue',
      addressLocality: 'Chennai',
      addressRegion: 'TN',
      postalCode: '600102',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.contact.mapLat,
      longitude: siteConfig.contact.mapLng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    sameAs: siteConfig.socials.map((s) => s.href),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
