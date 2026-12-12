import { notFound } from 'next/navigation';
import DoctorProfile from '../../../views/DoctorProfile';
import { getDoctorSlug } from '../../../utils/doctorSlug';
import { getDoctorById, getDoctorsList } from '../../../services/doctorService';
import JsonLd from '../../../components/seo/JsonLd';

export const dynamicParams = false;

export async function generateStaticParams() {
  const doctors = await getDoctorsList();
  const slugs = new Set();
  for (const doc of Array.isArray(doctors) ? doctors : []) {
    const slug = getDoctorSlug(doc);
    if (slug) slugs.add(slug);
  }
  return Array.from(slugs).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const doc = await getDoctorById(id);

  if (!doc) {
    notFound();
  }

  const slug = getDoctorSlug(doc);
  const title = doc.metaTitle
    ? { absolute: doc.metaTitle }
    : `${doc.name} — ${doc.title || doc.designation || doc.department || 'Specialist'}`;
  const description =
    doc.metaDescription ||
    `${doc.name} (${doc.qualification || ''}) at NIMS Hospital Jaipur. ${doc.experience || ''} experience in ${doc.department || 'Super Speciality'}. Book OPD appointment online.`;

  return {
    title,
    description,
    robots: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
    alternates: {
      canonical: `/doctor/${slug}`,
    },
    openGraph: {
      title: doc.metaTitle || `${doc.name} | NIMS Hospital Jaipur`,
      description,
      url: `https://www.nimshospitals.in/doctor/${slug}`,
      siteName: 'NIMS Hospital Jaipur',
      locale: 'en_IN',
      type: 'profile',
    },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const initialDoctor = await getDoctorById(id);

  if (!initialDoctor) {
    notFound();
  }

  const slug = getDoctorSlug(initialDoctor);
  const canonicalUrl = `https://www.nimshospitals.in/doctor/${slug}`;

  const physicianJsonLd = initialDoctor
    ? {
        '@context': 'https://schema.org',
        '@type': 'Physician',
        name: initialDoctor.name,
        url: canonicalUrl,
        ...(initialDoctor.department ? { medicalSpecialty: initialDoctor.department } : {}),
        ...(initialDoctor.title ? { jobTitle: initialDoctor.title } : {}),
        worksFor: {
          '@type': 'Hospital',
          '@id': 'https://www.nimshospitals.in/#hospital',
          name: 'NIMS Hospital Jaipur',
        },
      }
    : null;

  const faqJsonLd =
    initialDoctor?.faqs?.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: initialDoctor.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <JsonLd data={physicianJsonLd} />
      <JsonLd data={faqJsonLd} />
      <DoctorProfile initialDoctor={initialDoctor} />
    </>
  );
}
