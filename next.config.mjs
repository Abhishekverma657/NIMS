/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/booking',
        destination: '/book-appointment',
        permanent: true,
      },
      {
        source: '/careers',
        destination: '/vacancies',
        permanent: true,
      },
      {
        source: '/careers/:slug',
        destination: '/vacancies/:slug',
        permanent: true,
      },
      {
        source: '/patient-relief',
        destination: '/help',
        permanent: true,
      },
      {
        source: '/patient-relief/:id',
        destination: '/help/:id',
        permanent: true,
      },
      {
        source: '/donate',
        destination: '/help',
        permanent: true,
      },
      {
        source: '/donate/:id',
        destination: '/help/:id',
        permanent: true,
      },
      {
        source: '/medicaltourism',
        destination: '/medical-tourism',
        permanent: true,
      },
      {
        source: '/international-patient-care',
        destination: '/medical-tourism',
        permanent: true,
      },
      {
        source: '/privacypolicy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/patient-feedback',
        destination: '/feedback',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
