import Reviews from '../../views/Reviews';

export const metadata = {
  title: 'Patient Reviews & Testimonials | NIMS Hospital Jaipur',
  description: 'Read verified patient stories, recovery journeys, and reviews of NIMS Hospital Jaipur.',
  alternates: { canonical: '/reviews' },
};

export default function Page() {
  return <Reviews />;
}
