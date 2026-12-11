import { specialitiesData } from '../data/specialitiesData';
import { getDoctorsList } from '../services/doctorService';
import { getDoctorSlug } from '../utils/doctorSlug';

const BASE_URL = 'https://www.nimshospitals.in';

export const revalidate = 3600;

const MAIN_PAGES = [
  '/',
  '/about',
  '/founder-and-chancellor',
  '/our-purpose',
  '/specialities',
  '/health-packages',
  '/medical-tourism',
  '/photo-gallery',
  '/loyalty-card',
  '/contact-us',
  '/reviews',
  '/vacancies',
  '/tatkaal-booking',
  '/help',
  '/privacy-policy',
  '/terms-and-conditions',
  '/disclaimer',
];

export default async function sitemap() {
  const doctors = await getDoctorsList();

  const mainEntries = MAIN_PAGES.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '/' ? 'daily' : 'weekly',
    priority: path === '/' ? 1.0 : 0.8,
  }));

  const specialityEntries = specialitiesData.map((s) => ({
    url: `${BASE_URL}/specialities/${s.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const REDIRECTING_SLUGS = new Set([
    'dr-nidhi',
    'dr-r-k-jenew',
    'dr-r-k-jenaw-r-k-mathur',
    'dr-man-praksh-sharma',
    'dr-vandhana-mayaur',
    'dr-vinod',
  ]);

  const doctorEntries = (Array.isArray(doctors) ? doctors : [])
    .filter((d) => d && (d.name || d.id))
    .map((d) => ({
      slug: getDoctorSlug(d),
      doc: d,
    }))
    .filter(({ slug }) => slug && !REDIRECTING_SLUGS.has(slug))
    .map(({ slug, doc }) => ({
      url: `${BASE_URL}/doctor/${slug}`,
      lastModified: doc.rawBackendData?.updatedAt
        ? new Date(doc.rawBackendData.updatedAt)
        : new Date(),
      changeFrequency: 'weekly',
      priority: 0.75,
    }));

  const seen = new Set();
  return [...mainEntries, ...specialityEntries, ...doctorEntries].filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
