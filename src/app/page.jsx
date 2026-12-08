import Home from '../views/Home';
import { getDoctorsList } from '../services/doctorService';

export const metadata = {
  title: 'NIMS Hospital Jaipur | 2,400-Bed Super-Speciality Hospital',
  description: "NIMS Hospital Jaipur - One of India's largest 2,400-bed super-speciality hospitals with NABH accreditation, 500+ specialists and 24x7 emergency care on NH-11C, Jaipur.",
  alternates: { canonical: '/' },
};

export default async function Page() {
  const initialDoctors = await getDoctorsList();
  return <Home initialDoctors={initialDoctors} />;
}
