import LoyaltyCard from '../../views/LoyaltyCard';

export const metadata = {
  title: 'Cashless Schemes & Loyalty Card | NIMS Hospital Jaipur',
  description: 'Check empanelled cashless insurance TPAs, RGHS, Maa Yojana, PM-JAY, ESIC, ECHS, and NIMS Loyalty Card benefits.',
  alternates: { canonical: '/loyalty-card' },
};

export default function Page() {
  return <LoyaltyCard />;
}
