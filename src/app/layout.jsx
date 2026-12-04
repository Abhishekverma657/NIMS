import Script from 'next/script';
import { Roboto, Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/index.css';
import AppShell from '../components/layout/AppShell';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-roboto',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://www.nimshospitals.in'),
  title: {
    default: 'NIMS Hospital Jaipur | 2,400-Bed Super-Speciality Hospital',
    template: '%s | NIMS Hospital Jaipur',
  },
  description:
    "NIMS Hospital Jaipur - One of India's largest 2,400-bed super-speciality hospitals with NABH accreditation, 500+ specialists and 24x7 emergency care on NH-11C, Jaipur.",
  keywords: [
    'NIMS Hospital Jaipur',
    'NIMS Hospital',
    'NIMS Tatkaal Seva',
    'ICU Bed Booking Jaipur',
    'Emergency Hospital Jaipur',
    'Super Speciality Hospital Jaipur',
    'Best Hospital in Jaipur',
  ],
  openGraph: {
    title: 'NIMS Hospital Jaipur | 2,400-Bed Super-Speciality Hospital',
    description:
      'NIMS Hospital Jaipur - 2,400-Bed Quaternary Care Hospital with 24x7 Emergency, ICU Bed Booking, 500+ Doctors & Organ Transplant Facilities.',
    url: 'https://www.nimshospitals.in',
    siteName: 'NIMS Hospital Jaipur',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/assets/slider/slider3.png',
        width: 1672,
        height: 941,
        alt: 'NIMS Hospital Jaipur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NIMS Hospital Jaipur | 2,400-Bed Super-Speciality Hospital',
    description:
      "One of India's largest 2,400-bed super-speciality hospitals with NABH accreditation and 24x7 emergency care.",
    images: ['/assets/slider/slider3.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'j6QcYQETpP-ilnXj5v1bN831FnIK4mQHdIbuO65m5Zs',
  },
  alternates: {
    canonical: '/',
  },
};

const hospitalJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Hospital',
  name: 'NIMS Hospital Jaipur',
  url: 'https://www.nimshospitals.in',
  logo: 'https://www.nimshospitals.in/favicon-192x192.png',
  telephone: '+91-141-2388999',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Dr. B.S. Tomar City, NH-11C, Jaipur-Delhi Highway',
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    postalCode: '303121',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${roboto.variable} ${plusJakarta.variable}`}>
      <body>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2008365666525669');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=2008365666525669&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
