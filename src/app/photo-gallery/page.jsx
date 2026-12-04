import PhotoGallery from '../../views/PhotoGallery';

export const metadata = {
  title: 'Campus & Hospital Photo Gallery | NIMS Hospital Jaipur',
  description: "View photos of NIMS Hospital Jaipur's 2,400-bed campus, modular OTs, ICUs, and patient care facilities.",
  alternates: { canonical: '/photo-gallery' },
};

export default function Page() {
  return <PhotoGallery />;
}
