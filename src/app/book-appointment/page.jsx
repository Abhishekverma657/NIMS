import BookAppointment from '../../views/BookAppointment';

export const metadata = {
  title: 'Book OPD Appointment Online',
  description:
    'Book an OPD doctor appointment online at NIMS Hospital Jaipur across 30+ super-speciality departments and 500+ specialists.',
  alternates: { canonical: '/book-appointment' },
};

export default function Page() {
  return <BookAppointment />;
}
