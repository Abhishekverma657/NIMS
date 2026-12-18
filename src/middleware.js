import { NextResponse } from 'next/server';

const REDIRECTING_DOCTOR_SLUGS = new Set([
  'dr-nidhi',
  'dr-r-k-jenew',
  'dr-r-k-jenaw-r-k-mathur',
  'dr-man-praksh-sharma',
  'dr-vandhana-mayaur',
  'dr-mohit',
  'dr-ajay-narayan',
  'dr-amitesh-agarwal',
]);

const slugCheckCache = new Map();
const SLUG_CACHE_TTL_MS = 5 * 60 * 1000;

const REDIRECTING_SPECIALITY_SLUGS = new Set([
  'oncology',
  'gynaecology',
]);

const VALID_SPECIALITY_SLUGS = new Set([
  'bmt',
  'cardiology',
  'clinical-hematology',
  'clinical-psychology',
  'ctvs',
  'dental',
  'emergency-medicine',
  'endocrinology',
  'ent',
  'gastroenterology',
  'general-medicine',
  'general-surgery',
  'interventional-radiology',
  'ivf',
  'liver-transplant',
  'medical-oncology',
  'neonatology',
  'nephrology',
  'neurology',
  'neurosurgery',
  'nuclear-medicine',
  'obstetrics-gynaecology',
  'ophthalmology',
  'orthopaedics',
  'paediatrics',
  'physiotherapy',
  'plastic-surgery',
  'psychiatry',
  'radiation-oncology',
  'skin-vd',
  'spine-surgery',
  'surgical-gastroenterology',
  'surgical-oncology',
  'tb-resp-diseases',
  'urology',
]);

const NOT_FOUND_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>404 — Page Not Found | NIMS Hospital Jaipur</title>
  <meta name="robots" content="noindex, nofollow" />
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #172a34; display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 1.5rem; box-sizing: border-box; }
    .card { max-width: 580px; width: 100%; background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 2.5rem 2rem; text-align: center; box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08); }
    .badge { display: inline-block; padding: 0.35rem 1rem; border-radius: 9999px; background: rgba(189, 23, 28, 0.1); color: #bd171c; font-weight: 800; font-size: 0.85rem; margin-bottom: 1rem; }
    h1 { font-size: 2rem; font-weight: 800; margin: 0 0 0.75rem; }
    p { color: #475569; line-height: 1.65; margin: 0 0 1.75rem; }
    .actions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; }
    a { padding: 0.75rem 1.4rem; border-radius: 10px; font-weight: 700; font-size: 0.92rem; text-decoration: none; }
    .primary { background: #bd171c; color: #fff; }
    .secondary { background: #172a34; color: #fff; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">ERROR 404</div>
    <h1>Page Not Found</h1>
    <p>The page you are looking for could not be found or may have moved.</p>
    <div class="actions">
      <a href="/" class="primary">Back to Home</a>
      <a href="/specialities" class="secondary">Explore Specialities</a>
    </div>
  </div>
</body>
</html>`;

function notFoundResponse() {
  return new NextResponse(NOT_FOUND_HTML, {
    status: 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/specialities/')) {
    const slug = pathname.replace(/^\/specialities\//, '').replace(/\/+$/, '').toLowerCase();
    if (!slug) return NextResponse.next();
    if (slug.includes('/') || (!VALID_SPECIALITY_SLUGS.has(slug) && !REDIRECTING_SPECIALITY_SLUGS.has(slug))) {
      return notFoundResponse();
    }
    return NextResponse.next();
  }

  if (!pathname.startsWith('/doctor/')) {
    return NextResponse.next();
  }

  const slug = pathname.replace(/^\/doctor\//, '').replace(/\/+$/, '').toLowerCase();
  if (
    !slug ||
    slug.includes('/') ||
    REDIRECTING_DOCTOR_SLUGS.has(slug) ||
    slug.startsWith('dr-vinod-')
  ) {
    return NextResponse.next();
  }

  const cached = slugCheckCache.get(slug);
  if (cached && Date.now() - cached.at < SLUG_CACHE_TTL_MS) {
    return cached.exists ? NextResponse.next() : notFoundResponse();
  }

  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.nimshospitals.in/api';

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${apiBase}/doctors/${encodeURIComponent(slug)}`, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Mozilla/5.0',
      },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.status === 404) {
      slugCheckCache.set(slug, { exists: false, at: Date.now() });
      return notFoundResponse();
    }
    if (res.ok) {
      slugCheckCache.set(slug, { exists: true, at: Date.now() });
    }
  } catch {
    // On API timeout/error, let Next.js page handle normally
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/doctor/:path*', '/specialities/:path*'],
};
