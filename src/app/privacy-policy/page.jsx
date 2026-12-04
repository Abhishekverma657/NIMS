import PrivacyPolicy from '../../views/PrivacyPolicy';

export const metadata = {
  title: 'Privacy Policy | NIMS Hospital Jaipur',
  description: 'Read the privacy policy for NIMS Hospital Jaipur website and NIMS Tatkaal Seva services.',
  alternates: { canonical: '/privacy-policy' },
};

export default function Page() {
  return <PrivacyPolicy initialTab="privacy" />;
}
