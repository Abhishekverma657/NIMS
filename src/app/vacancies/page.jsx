import Vacancies from '../../views/Vacancies';

export const metadata = {
  title: 'Careers & Medical Vacancies | NIMS Hospital Jaipur',
  description: 'Explore doctor, nursing, paramedical, and administrative job openings at NIMS Hospital Jaipur.',
  alternates: { canonical: '/vacancies' },
};

export default function Page() {
  return <Vacancies />;
}
