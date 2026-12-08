import DoctorProfile from '../../../views/DoctorProfile';
import { getDoctorSlug } from '../../../utils/doctorSlug';
import { getDoctorById } from '../../../services/doctorService';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const doc = await getDoctorById(id);

  if (!doc) {
    return {
      title: 'Doctor Profile',
      description: 'Consult experienced super-specialists and surgeons at NIMS Hospital Jaipur.',
    };
  }

  const slug = getDoctorSlug(doc);
  return {
    title: `${doc.name} — ${doc.title || doc.designation || doc.department || 'Specialist'}`,
    description: `${doc.name} (${doc.qualification || ''}) at NIMS Hospital Jaipur. ${doc.experience || ''} experience in ${doc.department || 'Super Speciality'}. Book OPD appointment online.`,
    alternates: {
      canonical: `/doctor/${slug}`,
    },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const initialDoctor = await getDoctorById(id);
  return <DoctorProfile initialDoctor={initialDoctor} />;
}
