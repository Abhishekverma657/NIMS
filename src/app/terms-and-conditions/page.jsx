import PrivacyPolicy from '../../views/PrivacyPolicy';

export const metadata = {
  title: 'Terms & Conditions | NIMS Hospital Jaipur',
  description: 'Read the terms and conditions governing NIMS Hospital Jaipur online services and bookings.',
  alternates: { canonical: '/terms-and-conditions' },
};

export default function Page() {
  return <PrivacyPolicy initialTab="terms" />;
}
