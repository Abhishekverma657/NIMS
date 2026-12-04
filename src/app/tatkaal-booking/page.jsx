import TatkaalBooking from '../../views/TatkaalBooking';

export const metadata = {
  title: 'NIMS Tatkaal Seva | Instant ICU Bed & Ambulance Booking',
  description: 'Book ICU beds, emergency ambulances, and urgent care online with NIMS Tatkaal Seva.',
  alternates: { canonical: '/tatkaal-booking' },
};

export default function Page() {
  return <TatkaalBooking />;
}
