import DeleteUserAccount from '../../views/DeleteUserAccount';

export const metadata = {
  title: 'Delete User Account | NIMS Hospital Jaipur',
  description: 'Request account deletion for your NIMS Hospital / Tatkaal Seva user account.',
  alternates: { canonical: '/deleteuseraccount' },
};

export default function Page() {
  return <DeleteUserAccount />;
}
