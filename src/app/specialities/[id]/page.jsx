import SpecialityDetail from '../../../views/SpecialityDetail';
import { specialitiesData } from '../../../data/specialitiesData';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const spec = specialitiesData.find((s) => s.id === id);

  if (!spec) {
    return {
      title: 'Speciality Details',
      description: 'Explore super-speciality departments and doctors at NIMS Hospital Jaipur.',
    };
  }

  return {
    title: `${spec.name} | NIMS Hospital Jaipur`,
    description:
      spec.description ||
      `Advanced ${spec.name} care, expert specialists, and 24x7 emergency support at NIMS Hospital Jaipur.`,
    alternates: {
      canonical: `/specialities/${spec.id}`,
    },
  };
}

export default function Page() {
  return <SpecialityDetail />;
}
