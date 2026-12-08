import Contact from '../../views/Contact';
import JsonLd from '../../components/seo/JsonLd';
import PageFaqSection from '../../components/seo/PageFaqSection';
import { MAIN_SEO, buildMetadataFromSeo } from '../../data/seoData';

const seo = MAIN_SEO['/contact-us'];
export const metadata = buildMetadataFromSeo(seo);

export default function Page() {
  return (
    <>
      <JsonLd data={seo.pageJsonLd} />
      <JsonLd data={seo.faqJsonLd} />
      <Contact />
      <PageFaqSection faqs={seo.faqs} />
    </>
  );
}
