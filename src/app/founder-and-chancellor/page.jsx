import About from '../../views/About';

export const metadata = {
  title: 'Founder & Chancellor | Prof. (Dr.) Balvir S. Tomar | NIMS Hospital',
  description: 'Meet Prof. (Dr.) Balvir S. Tomar, Founder & Chancellor of Nims University Rajasthan & NIMS Hospital Jaipur.',
  alternates: { canonical: '/founder-and-chancellor' },
};

export default function Page() {
  return <About initialTab="founder" />;
}
