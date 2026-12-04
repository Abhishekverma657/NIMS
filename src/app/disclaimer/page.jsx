import PrivacyPolicy from '../../views/PrivacyPolicy';

export const metadata = {
  title: 'Medical & Legal Disclaimer | NIMS Hospital Jaipur',
  description: 'Read the official medical and legal disclaimer for NIMS Hospital Jaipur.',
  alternates: { canonical: '/disclaimer' },
};

export default function Page() {
  return <PrivacyPolicy initialTab="disclaimer" />;
}
