import { specialitiesData } from '../data/specialitiesData';
import { doctorsData } from '../data/doctorsData';
import { getDoctorSlug } from '../utils/doctorSlug';

const BASE_URL = 'https://www.nimshospitals.in';

export default function sitemap() {
  const staticPaths = [
    '',
    '/about',
    '/book-appointment',
    '/founder-and-chancellor',
    '/our-purpose',
    '/specialities',
    '/health-packages',
    '/photo-gallery',
    '/loyalty-card',
    '/patient-portal',
    '/vacancies',
    '/contact-us',
    '/reviews',
    '/feedback',
    '/privacy-policy',
    '/terms-and-conditions',
    '/disclaimer',
    '/tatkaal-booking',
    '/help',
    '/medical-tourism',
  ];

  const staticEntries = staticPaths.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'daily' : 'weekly',
    priority: path === '' ? 1.0 : 0.8,
  }));

  const specialityEntries = specialitiesData.map((s) => ({
    url: `${BASE_URL}/specialities/${s.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const doctorEntries = doctorsData.map((d) => ({
    url: `${BASE_URL}/doctor/${getDoctorSlug(d)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [...staticEntries, ...specialityEntries, ...doctorEntries];
}
