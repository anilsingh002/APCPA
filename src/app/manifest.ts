import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Abhishek Patel, CPA, PLLC',
    short_name: 'APCPA',
    description:
      'Licensed Texas CPA providing tax preparation, IRS representation, QuickBooks setup, payroll, and accounting services nationwide from Tomball, TX.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fbe9e9',
    theme_color: '#b91c1c',
    icons: [
      {
        src: '/favicon.png',
        sizes: '64x64',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/assets/images/logo.png',
        sizes: '384x384',
        type: 'image/png',
      },
    ],
  };
}
