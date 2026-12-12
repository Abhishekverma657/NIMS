import Link from 'next/link';

export const metadata = {
  title: '404 — Page Not Found',
  description: 'The page you are looking for could not be found on NIMS Hospital Jaipur.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '72vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.25rem',
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
      }}
    >
      <div
        style={{
          maxWidth: '640px',
          width: '100%',
          textAlign: 'center',
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '24px',
          padding: '3rem 2rem',
          boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08)',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '0.35rem 1rem',
            borderRadius: '9999px',
            background: 'rgba(189, 23, 28, 0.1)',
            color: '#bd171c',
            fontWeight: 800,
            fontSize: '0.85rem',
            letterSpacing: '0.06em',
            marginBottom: '1rem',
          }}
        >
          ERROR 404
        </div>
        <h1
          style={{
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            fontWeight: 800,
            color: '#172a34',
            margin: '0 0 0.75rem 0',
            lineHeight: 1.15,
          }}
        >
          Page Not Found
        </h1>
        <p
          style={{
            fontSize: '1rem',
            color: '#475569',
            lineHeight: 1.65,
            margin: '0 0 2rem 0',
          }}
        >
          The page you are looking for may have been moved, renamed, or is temporarily unavailable.
          You can return to the homepage or explore our hospital services below.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            justifyContent: 'center',
            marginBottom: '1.75rem',
          }}
        >
          <Link
            href="/"
            style={{
              background: '#bd171c',
              color: '#ffffff',
              padding: '0.8rem 1.5rem',
              borderRadius: '10px',
              fontWeight: 700,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Back to Home
          </Link>
          <Link
            href="/specialities"
            style={{
              background: '#172a34',
              color: '#ffffff',
              padding: '0.8rem 1.5rem',
              borderRadius: '10px',
              fontWeight: 700,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Explore Specialities
          </Link>
          <Link
            href="/book-appointment"
            style={{
              background: '#f1f5f9',
              color: '#0f172a',
              border: '1px solid #cbd5e1',
              padding: '0.8rem 1.5rem',
              borderRadius: '10px',
              fontWeight: 700,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Book Appointment
          </Link>
        </div>

        <div style={{ fontSize: '0.88rem', color: '#64748b' }}>
          Need urgent medical help? Call 24×7 Emergency:{' '}
          <a
            href="tel:0141-2388999"
            style={{ color: '#bd171c', fontWeight: 700, textDecoration: 'none' }}
          >
            0141-23 88 999
          </a>
        </div>
      </div>
    </section>
  );
}
