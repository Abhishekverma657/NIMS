import Home from '../views/Home';
import JsonLd from '../components/seo/JsonLd';
import { MAIN_SEO, buildMetadataFromSeo } from '../data/seoData';

const seo = MAIN_SEO['/'];
export const metadata = buildMetadataFromSeo(seo);

const homeVideosJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'VideoObject',
      name: 'Patient Recovery Story from Tajikistan at NIMS Hospital Jaipur',
      description: 'International patient from Tajikistan shares her successful treatment and recovery experience at NIMS Hospital Jaipur.',
      thumbnailUrl: 'https://i.ytimg.com/vi/W7zAMIkgXS4/hqdefault.jpg',
      embedUrl: 'https://www.youtube-nocookie.com/embed/W7zAMIkgXS4',
      contentUrl: 'https://www.youtube.com/watch?v=W7zAMIkgXS4',
    },
    {
      '@type': 'VideoObject',
      name: 'Vision Restoration Story — Pradeep Kumar Ji at NIMS Hospital Jaipur',
      description: 'Patient Pradeep Kumar shares how his vision was restored by the Ophthalmology team at NIMS Hospital Jaipur.',
      thumbnailUrl: 'https://i.ytimg.com/vi/IsJftPBRMJI/hqdefault.jpg',
      embedUrl: 'https://www.youtube-nocookie.com/embed/IsJftPBRMJI',
      contentUrl: 'https://www.youtube.com/watch?v=IsJftPBRMJI',
    },
    {
      '@type': 'VideoObject',
      name: 'Life-Saving Voice Recovery Story — 37-Year-Old Patient at NIMS Hospital Jaipur',
      description: 'A 37-year-old patient shares his recovery and voice restoration journey at NIMS Hospital Jaipur.',
      thumbnailUrl: 'https://i.ytimg.com/vi/RTCHBjV_AnI/hqdefault.jpg',
      embedUrl: 'https://www.youtube-nocookie.com/embed/RTCHBjV_AnI',
      contentUrl: 'https://www.youtube.com/watch?v=RTCHBjV_AnI',
    },
    {
      '@type': 'VideoObject',
      name: 'Ventilator to Recovery — Shahrukh CKD Patient Story at NIMS Hospital Jaipur',
      description: 'Patient Shahrukh shares his recovery from critical kidney disease (CKD) at NIMS Hospital Jaipur.',
      thumbnailUrl: 'https://i.ytimg.com/vi/UTpXcQHd0xo/hqdefault.jpg',
      embedUrl: 'https://www.youtube-nocookie.com/embed/UTpXcQHd0xo',
      contentUrl: 'https://www.youtube.com/watch?v=UTpXcQHd0xo',
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={seo.pageJsonLd} />
      <JsonLd data={seo.faqJsonLd} />
      <JsonLd data={homeVideosJsonLd} />
      <Home faqs={seo.faqs} />
    </>
  );
}
