import Feedback from '../../views/Feedback';

export const metadata = {
  title: 'Patient Feedback | NIMS Hospital Jaipur',
  description: 'Share your experience and feedback to help NIMS Hospital Jaipur serve you better.',
  alternates: { canonical: '/feedback' },
};

export default function Page() {
  return <Feedback />;
}
