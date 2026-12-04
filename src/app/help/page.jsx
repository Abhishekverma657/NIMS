import PatientFundHelp from '../../views/PatientFundHelp';

export const metadata = {
  title: 'Patient Relief Fund & Donate | NIMS Hospital Jaipur',
  description: 'Support underprivileged patients at NIMS Hospital Jaipur through verified medical relief campaigns.',
  alternates: { canonical: '/help' },
};

export default function Page() {
  return <PatientFundHelp />;
}
