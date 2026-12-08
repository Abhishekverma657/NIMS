import PrivacyPolicy from '../../views/PrivacyPolicy';
import JsonLd from '../../components/seo/JsonLd';
import { MAIN_SEO, buildMetadataFromSeo } from '../../data/seoData';

const seo = MAIN_SEO['/terms-and-conditions'];
export const metadata = buildMetadataFromSeo(seo);

export default function Page() {
  return (
    <>
      <JsonLd data={seo.pageJsonLd} />
      <JsonLd data={seo.faqJsonLd} />
      <PrivacyPolicy initialTab="terms" />
    </>
  );
}
