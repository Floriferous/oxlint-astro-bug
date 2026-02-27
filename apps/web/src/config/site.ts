const siteUrlFromEnv = process.env.SITE_URL;
let website = 'https://example-business.ch';

if (typeof siteUrlFromEnv === 'string' && siteUrlFromEnv !== '') {
  website = siteUrlFromEnv;
}

export const siteConfig = {
  brandMark: 'NO',
  contact: {
    address: 'Bahnhofstrasse 10, 8001 Zurich, Switzerland',
    email: 'hello@example-business.ch',
    formEndpoint: '',
    phone: '+41 44 000 00 00',
  },
  cta: {
    href: '/contact/',
    label: 'Book a Discovery Call',
  },
  description:
    'Northstar Ops helps small and medium businesses run stable, secure, and efficient websites and internal systems without enterprise overhead.',
  legal: {
    commercialRegisterNumber: 'CHE-000.000.000',
    commercialRegisterOffice: 'Canton of Zurich Commercial Register',
    companyName: 'Northstar Ops GmbH',
    managingDirector: 'Max Muster',
    vatNumber: 'CHE-000.000.000 MWST',
  },
  location: {
    countryCode: 'CH',
    locality: 'Zurich',
    postalCode: '8001',
    streetAddress: 'Bahnhofstrasse 10',
  },
  name: 'Northstar Ops',
  nav: [
    { href: '/', label: 'Home' },
    { href: '/about/', label: 'About' },
    { href: '/services/', label: 'Services' },
    { href: '/blog/', label: 'Blog' },
    { href: '/contact/', label: 'Contact' },
  ],
  openingHours: [
    { closes: '18:00', dayOfWeek: 'Monday', opens: '09:00' },
    { closes: '18:00', dayOfWeek: 'Tuesday', opens: '09:00' },
    { closes: '18:00', dayOfWeek: 'Wednesday', opens: '09:00' },
    { closes: '18:00', dayOfWeek: 'Thursday', opens: '09:00' },
    { closes: '18:00', dayOfWeek: 'Friday', opens: '09:00' },
  ],
  serviceArea: ['Zurich Metro', 'Basel Metro', 'Remote Support Across Switzerland'],
  social: [
    {
      href: 'https://www.linkedin.com/company/example-business',
      label: 'LinkedIn',
    },
  ],
  tagline: 'Reliable digital operations for growing businesses',
  website,
} as const;
