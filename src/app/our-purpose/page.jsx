import About from '../../views/About';

export const metadata = {
  title: 'Our Purpose & Mission | NIMS Hospital Jaipur',
  description: 'Discover the mission, vision, and patient-first values driving NIMS Hospital Jaipur.',
  alternates: { canonical: '/our-purpose' },
};

export default function Page() {
  return <About initialTab="purpose" />;
}
