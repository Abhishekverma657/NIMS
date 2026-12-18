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
      // Non-www & .net -> www.nimshospitals.in canonical host redirects
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'nimshospitals.in' }],
        destination: 'https://www.nimshospitals.in/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'nimshospitals.net' }],
        destination: 'https://www.nimshospitals.in/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.nimshospitals.net' }],
        destination: 'https://www.nimshospitals.in/:path*',
        permanent: true,
      },
      // Speciality slug fixes
      {
        source: '/specialities/oncology',
        destination: '/specialities/medical-oncology',
        permanent: true,
      },
      {
        source: '/specialities/gynaecology',
        destination: '/specialities/obstetrics-gynaecology',
        permanent: true,
      },
      // Doctor spelling & duplicate slug redirects
      {
        source: '/doctor/dr-nidhi',
        destination: '/doctor/dr-nidhi-chaturvedi',
        permanent: true,
      },
      {
        source: '/doctor/dr-r-k-jenew',
        destination: '/doctor/dr-r-k-jenaw',
        permanent: true,
      },
      {
        source: '/doctor/dr-r-k-jenaw-r-k-mathur',
        destination: '/doctor/dr-r-k-jenaw',
        permanent: true,
      },
      {
        source: '/doctor/dr-man-praksh-sharma',
        destination: '/doctor/dr-man-prakash-sharma',
        permanent: true,
      },
      {
        source: '/doctor/dr-vandhana-mayaur',
        destination: '/doctor/dr-vandana-mahaur',
        permanent: true,
      },
      {
        source: '/doctor/dr-mohit',
        destination: '/doctor/dr-mohit-roy',
        permanent: true,
      },
      {
        source: '/doctor/dr-ajay-narayan',
        destination: '/doctor/dr-ajay-narayan-sharma',
        permanent: true,
      },
      {
        source: '/doctor/dr-amitesh-agarwal',
        destination: '/doctor/dr-amitesh-nagarwal',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
