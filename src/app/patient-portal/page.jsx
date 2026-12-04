import PatientPortal from '../../views/PatientPortal';

export const metadata = {
  title: 'Patient Portal & Reports | NIMS Hospital Jaipur',
  description: 'Access your OPD appointments, lab reports, and patient services online at NIMS Hospital Jaipur.',
  alternates: { canonical: '/patient-portal' },
};

export default function Page() {
  return <PatientPortal />;
}
