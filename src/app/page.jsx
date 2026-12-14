import Home from '../views/Home';
import { getDoctorsList } from '../services/doctorService';
import JsonLd from '../components/seo/JsonLd';
import { MAIN_SEO, buildMetadataFromSeo } from '../data/seoData';

const seo = MAIN_SEO['/'];
export const metadata = buildMetadataFromSeo(seo);
export const revalidate = 300;

export default async function Page() {
  const initialDoctors = await getDoctorsList();
  return (
    <>
      <JsonLd data={seo.pageJsonLd} />
      <JsonLd data={seo.faqJsonLd} />
      <Home initialDoctors={initialDoctors} />
    </>
  );
}
