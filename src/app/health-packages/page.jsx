import HealthPackages from '../../views/HealthPackages';

export const metadata = {
  title: 'Preventive Health Checkup Packages | NIMS Hospital Jaipur',
  description: 'Book affordable full-body health checkup packages, cardiac screening, and diagnostic tests at NIMS Hospital Jaipur.',
  alternates: { canonical: '/health-packages' },
};

export default function Page() {
  return <HealthPackages />;
}
