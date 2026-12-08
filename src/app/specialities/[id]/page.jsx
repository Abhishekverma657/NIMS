import { notFound } from 'next/navigation';
import SpecialityDetail from '../../../views/SpecialityDetail';
import { specialitiesData } from '../../../data/specialitiesData';
import JsonLd from '../../../components/seo/JsonLd';
import PageFaqSection from '../../../components/seo/PageFaqSection';
import { SPECIALITIES_SEO, buildMetadataFromSeo } from '../../../data/seoData';

export function generateStaticParams() {
  return specialitiesData.map((spec) => ({ id: spec.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const seo = SPECIALITIES_SEO[id];
  if (seo) {
    return buildMetadataFromSeo(seo);
  }

  const spec = specialitiesData.find((s) => s.id === id);
  if (!spec) {
    return {
      title: 'Speciality Details',
      description: 'Explore super-speciality departments and doctors at NIMS Hospital Jaipur.',
    };
  }

  return {
    title: { absolute: `${spec.name} | NIMS Hospital Jaipur` },
    description:
      spec.description ||
      `Advanced ${spec.name} care, expert specialists, and 24x7 emergency support at NIMS Hospital Jaipur.`,
    alternates: {
      canonical: `/specialities/${spec.id}`,
    },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const seo = SPECIALITIES_SEO[id];
  const spec = specialitiesData.find((s) => s.id === id);

  if (!spec && !seo) {
    notFound();
  }

  return (
    <>
      <JsonLd data={seo?.pageJsonLd} />
      <JsonLd data={seo?.faqJsonLd} />
      <SpecialityDetail />
      {seo?.faqs?.length > 0 && (
        <PageFaqSection
          faqs={seo.faqs}
          title={`${seo.department || spec?.name || 'Department'} — Frequently Asked Questions`}
          subtitle="Common patient questions, treatments, and appointment information."
        />
      )}
    </>
  );
}
