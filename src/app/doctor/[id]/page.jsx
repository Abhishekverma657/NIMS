import DoctorProfile from '../../../views/DoctorProfile';
import { doctorsData } from '../../../data/doctorsData';
import { isDoctorMatch, getDoctorSlug } from '../../../utils/doctorSlug';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const doc = doctorsData.find((d) => isDoctorMatch(d, id));

  if (!doc) {
    return {
      title: 'Doctor Profile',
      description: 'Consult experienced super-specialists and surgeons at NIMS Hospital Jaipur.',
    };
  }

  const slug = getDoctorSlug(doc);
  return {
    title: `${doc.name} — ${doc.designation || doc.department || 'Specialist'}`,
    description: `${doc.name} (${doc.qualification || ''}) at NIMS Hospital Jaipur. ${doc.experience || ''} experience in ${doc.department || 'Super Speciality'}. Book OPD appointment online.`,
    alternates: {
      canonical: `/doctor/${slug}`,
    },
  };
}

export default function Page() {
  return <DoctorProfile />;
}
