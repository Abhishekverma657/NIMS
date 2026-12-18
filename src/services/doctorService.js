import { cache } from 'react';
import { specialitiesData } from '../data/specialitiesData.js';
import { isDoctorMatch, getDoctorSlug } from '../utils/doctorSlug.js';

export { getDoctorSlug, isDoctorMatch };

function getApiCandidates() {
  const envUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  const isBrowser = typeof window !== 'undefined';
  const isLocal = isBrowser &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  const candidates = [];
  if (envUrl) {
    candidates.push(envUrl);
  }
  if (isLocal && !candidates.includes('http://localhost:5001/api')) {
    candidates.push('http://localhost:5001/api');
  }
  if (!candidates.includes('https://api.nimshospitals.net/api')) {
    candidates.push('https://api.nimshospitals.net/api');
  }
  // Never try localhost in production builds/workers
  if (!isBrowser && process.env.NODE_ENV !== 'production' && !candidates.includes('http://localhost:5001/api')) {
    candidates.push('http://localhost:5001/api');
  }
  return candidates;
}

function buildFetchOptions(options = {}) {
  const isServer = typeof window === 'undefined';
  const nextOptions = isServer && !options.cache && !options.next
    ? { next: { revalidate: 300 } }
    : {};
  const headers = {
    ...(options.headers || {}),
    ...(isServer ? { 'User-Agent': 'Mozilla/5.0' } : {}),
  };
  return { ...nextOptions, ...options, headers };
}

export async function tryFetchWithFallback(path, options = {}) {
  const fetchOptions = buildFetchOptions(options);
  const candidates = getApiCandidates();

  const isBrowser = typeof window !== 'undefined';
  const timeoutMs = isBrowser ? 15000 : 5500;

  for (const base of candidates) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const res = await fetch(`${base}${path}`, {
        ...fetchOptions,
        ...(controller && !options.signal ? { signal: controller.signal } : {}),
      });
      if (timer) clearTimeout(timer);
      if (res.ok) {
        return res;
      }
    } catch (err) {
      if (timer) clearTimeout(timer);
      // try next candidate
    }
  }
  throw new Error(`Failed to fetch from all API endpoints for ${path}`);
}

const DEFAULT_AVATAR = "/assets/icons/doctor-placeholder.svg";

/**
 * Map raw department string to known speciality ID in specialitiesData
 */
export function mapDepartmentToSpecialityId(dept = '') {
  if (!dept) return 'general-medicine';
  const clean = dept.toLowerCase().trim();

  // Direct specialitiesData check
  const exact = specialitiesData.find(s => s.name.toLowerCase() === clean || s.id.toLowerCase() === clean);
  if (exact) return exact.id;

  // Keyword mappings
  if (clean.includes('cardio') || clean.includes('heart')) return 'cardiology';
  if (clean.includes('ctvs') || clean.includes('cardiothoracic')) return 'ctvs';
  if (clean.includes('paediatric') || clean.includes('pediatric')) return 'paediatrics';
  if (clean.includes('neonat')) return 'neonatology';
  if (clean.includes('ortho')) return 'orthopaedics';
  if (clean.includes('neuro-surgery') || clean.includes('neurosurgery') || (clean.includes('neuro') && clean.includes('surg'))) return 'neurosurgery';
  if (clean.includes('neuro')) return 'neurology';
  if (clean.includes('gastro') && clean.includes('surg')) return 'surgical-gastroenterology';
  if (clean.includes('gastro')) return 'gastroenterology';
  if (clean.includes('uro')) return 'urology';
  if (clean.includes('nephro') || clean.includes('renal')) return 'nephrology';
  if (clean.includes('gynae') || clean.includes('obstetric') || clean.includes('women')) return 'obstetrics-gynaecology';
  if (clean.includes('respiratory') || clean.includes('pulmon') || clean.includes('tb & resp') || clean.includes('chest')) return 'tb-resp-diseases';
  if (clean.includes('emergency') || clean.includes('trauma')) return 'emergency-medicine';
  if (clean.includes('general surg') || clean.includes('surgery')) return 'general-surgery';
  if (clean.includes('general med') || clean.includes('medicine')) return 'general-medicine';
  if (clean.includes('ent') || clean.includes('throat') || clean.includes('ear')) return 'ent';
  if (clean.includes('skin') || clean.includes('derma') || clean.includes('v.d')) return 'skin-vd';
  if (clean.includes('eye') || clean.includes('ophthalm')) return 'ophthalmology';
  if (clean.includes('dental') || clean.includes('teeth')) return 'dental';
  if (clean.includes('psychiat')) return 'psychiatry';
  if (clean.includes('endocrin') || clean.includes('diabet')) return 'endocrinology';
  if (clean.includes('plastic')) return 'plastic-surgery';
  if (clean.includes('ivf') || clean.includes('fertil')) return 'ivf';
  if (clean.includes('liver') || clean.includes('hpb')) return 'liver-transplant';
  if (clean.includes('spine')) return 'spine-surgery';
  if (clean.includes('physio')) return 'physiotherapy';
  if (clean.includes('bmt') || clean.includes('marrow')) return 'bmt';
  if (clean.includes('hematol')) return 'clinical-hematology';
  if (clean.includes('onco') && clean.includes('surg')) return 'surgical-oncology';
  if (clean.includes('onco') && clean.includes('rad')) return 'radiation-oncology';
  if (clean.includes('onco')) return 'medical-oncology';

  return 'general-medicine';
}

function asStr(val) {
  return typeof val === 'string' ? val.trim() : '';
}

/**
 * Normalizes a doctor from Backend API (/api/doctors) to match website's doctor shape.
 * Backend API is the single source of truth — never overrides DB fields with static doctorsData.
 */
export function normalizeApiDoctor(apiDoc) {
  if (!apiDoc) return null;

  const rawName = (
    (typeof apiDoc.userId === 'object' && asStr(apiDoc.userId?.name)) ||
    asStr(apiDoc.name) ||
    'Doctor'
  );

  const department = asStr(apiDoc.department) || asStr(apiDoc.dept);
  const specialityId = asStr(apiDoc.specialityId) || (department ? mapDepartmentToSpecialityId(department) : '');
  const doctorId = asStr(apiDoc.doctorId) || `DR-${String(apiDoc._id || '').slice(-4) || 'GEN'}`;
  const id = asStr(apiDoc.id) || doctorId;

  // Parse specialization / expertise (only real data)
  let expertiseList = Array.isArray(apiDoc.expertise) ? apiDoc.expertise : [];
  const rawSpec = apiDoc.specialization || apiDoc.spec;
  if (Array.isArray(rawSpec) && rawSpec.length > 0) {
    expertiseList = rawSpec.map(asStr).filter(Boolean);
  } else if (typeof rawSpec === 'string' && rawSpec.trim()) {
    const fromApi = rawSpec.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
    if (fromApi.length > 0) expertiseList = fromApi;
  }

  // Parse highlights (ONLY real data from database)
  let highlightsList = [];
  if (Array.isArray(apiDoc.highlights) && apiDoc.highlights.length > 0) {
    highlightsList = apiDoc.highlights.map(asStr).filter(Boolean);
  } else if (Array.isArray(apiDoc.bulletPoints) && apiDoc.bulletPoints.length > 0) {
    highlightsList = apiDoc.bulletPoints.map(asStr).filter(Boolean);
  }

  // Qualifications (ONLY real education from database)
  const qualification = asStr(apiDoc.education) || asStr(apiDoc.qualification);
  let detailedQualifications = Array.isArray(apiDoc.detailedQualifications) ? apiDoc.detailedQualifications : [];
  if (detailedQualifications.length === 0 && qualification) {
    const degrees = qualification.split(/[|;,/]+/).map(s => s.trim()).filter(Boolean);
    detailedQualifications = degrees.map(deg => ({
      title: deg,
      year: '',
      org: ''
    }));
  }

  // Experience (ONLY real experience from database)
  let experience = typeof apiDoc.experience === 'number'
    ? `${apiDoc.experience}+ Years Experience`
    : asStr(apiDoc.experience);
  if (!experience) {
    const bioText = asStr(apiDoc.shortBio) || asStr(apiDoc.longBio) || asStr(apiDoc.shortDescription) || asStr(apiDoc.longDescription);
    if (bioText) {
      const expMatch = bioText.match(/(\d+\+?\s*Years?(?:\s+of)?(?:\s+Clinical)?(?:\s+Experience)?)/i);
      if (expMatch) {
        experience = expMatch[1].toLowerCase().includes('experience') ? expMatch[1] : `${expMatch[1]} Experience`;
      }
    }
  }

  // Photo (ensure dummy stock photos are never used as fallbacks)
  const candidateImage = (
    (typeof apiDoc.userId === 'object' && asStr(apiDoc.userId?.avatar)) ||
    asStr(apiDoc.image) ||
    asStr(apiDoc.avatar) ||
    ''
  );
  const isDummyImage = !candidateImage || 
    candidateImage.includes('unsplash') || 
    candidateImage.includes('male-doc') || 
    candidateImage.includes('female-doc');
  const image = isDummyImage ? DEFAULT_AVATAR : candidateImage;

  // Real OPD hours and room locations
  const opdSchedule = asStr(apiDoc.opdOfflineHours) || asStr(apiDoc.opdOffline) || asStr(apiDoc.opdSchedule);
  const roomNo = asStr(apiDoc.room) || asStr(apiDoc.sittingLocation) || asStr(apiDoc.roomNo);
  const block = asStr(apiDoc.block);
  const floor = asStr(apiDoc.floor);

  // About bio (only real bio entered by admin)
  const about = asStr(apiDoc.longBio) || asStr(apiDoc.shortBio) || asStr(apiDoc.longDescription) || asStr(apiDoc.shortDescription) || asStr(apiDoc.about);

  const detailedExperience = Array.isArray(apiDoc.detailedExperience) ? apiDoc.detailedExperience : [];

  const languages = Array.isArray(apiDoc.languages)
    ? apiDoc.languages
    : (typeof apiDoc.languages === 'string' && apiDoc.languages.trim()
        ? apiDoc.languages.split(/[,;]+/).map(s => s.trim()).filter(Boolean)
        : ['English', 'Hindi']);

  const designation = asStr(apiDoc.designation) || asStr(apiDoc.title);

  return {
    _id: apiDoc._id,
    id: id,
    doctorId: doctorId,
    name: rawName,
    title: designation,
    department: department,
    specialityId: specialityId,
    qualification: qualification,
    education: qualification,
    experience: experience,
    opdSchedule: opdSchedule,
    roomNo: roomNo,
    room: asStr(apiDoc.room) || roomNo,
    block: block,
    floor: floor,
    image: image,
    fee: apiDoc.fee ?? null,
    featured: apiDoc.featured ?? designation.toLowerCase().includes('hod'),
    isOpdAvailable: apiDoc.liveStatus ? (apiDoc.liveStatus !== 'Off Duty' && apiDoc.liveStatus !== 'On Leave') : (apiDoc.isOpdAvailable !== false),
    about: about,
    expertise: expertiseList,
    highlights: highlightsList,
    detailedQualifications: detailedQualifications,
    detailedExperience: detailedExperience,
    languages: languages,
    heroQualification: asStr(apiDoc.heroQualification) || qualification,
    heroDesignation: asStr(apiDoc.heroDesignation) || designation,
    heroDepartment: asStr(apiDoc.heroDepartment) || department,
    weeklySchedule: Array.isArray(apiDoc.weeklySchedule) ? apiDoc.weeklySchedule : [],
    opdOnlineHours: asStr(apiDoc.opdOnlineHours),
    liveStatus: apiDoc.liveStatus || '',
    sittingLocation: apiDoc.sittingLocation || roomNo,
    specialization: apiDoc.specialization || apiDoc.spec || '',
    shortBio: apiDoc.shortBio || apiDoc.shortDescription || '',
    longBio: apiDoc.longBio || apiDoc.longDescription || '',
    slotConfig: apiDoc.slotConfig || null,
    socialLinks: apiDoc.socialLinks || null,
    phone: apiDoc.phone || (typeof apiDoc.userId === 'object' && apiDoc.userId?.phone) || '',
    email: apiDoc.email || (typeof apiDoc.userId === 'object' && apiDoc.userId?.email) || '',
    metaTitle: asStr(apiDoc.metaTitle),
    metaDescription: asStr(apiDoc.metaDescription),
    h1: asStr(apiDoc.h1),
    faqs: Array.isArray(apiDoc.faqs)
      ? apiDoc.faqs
          .filter((f) => f && asStr(f.question) && asStr(f.answer))
          .map((f) => ({ question: asStr(f.question), answer: asStr(f.answer) }))
      : [],
    rawBackendData: apiDoc
  };
}

// Cache plain normalized data (never share in-flight Promises across Cloudflare Worker requests)
let cachedDoctorsList = null;
let cachedDoctorsAt = 0;
const DOCTORS_CACHE_TTL_MS = 5 * 60 * 1000;

/**
 * Fetch all doctors from Backend API.
 * Uses plain-data TTL cache (safe for Cloudflare Workers, avoids cross-request I/O errors).
 */
export async function getDoctorsList() {
  const now = Date.now();
  if (cachedDoctorsList && cachedDoctorsList.length > 0 && now - cachedDoctorsAt < DOCTORS_CACHE_TTL_MS) {
    return cachedDoctorsList;
  }

  try {
    const res = await tryFetchWithFallback('/doctors', {
      headers: { 'Accept': 'application/json' }
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch doctors: HTTP ${res.status}`);
    }

    const json = await res.json();
    const rawList = Array.isArray(json.data) ? json.data : (Array.isArray(json) ? json : []);

    if (rawList.length === 0) {
      return cachedDoctorsList || [];
    }

    const normalized = rawList.map(normalizeApiDoctor).filter(Boolean);
    cachedDoctorsList = normalized;
    cachedDoctorsAt = Date.now();
    return normalized;
  } catch (err) {
    console.warn('Backend Doctor API offline or unreachable:', err.message);
    return cachedDoctorsList || [];
  }
}

const cachedDoctorBySlug = new Map();

/**
 * Fetch single doctor by ID or Slug (deduplicated per request + 5-min TTL cache)
 */
export const getDoctorById = cache(async function getDoctorById(idOrSlug) {
  if (!idOrSlug) return null;

  const key = String(idOrSlug).toLowerCase().trim();
  const cached = cachedDoctorBySlug.get(key);
  if (cached && Date.now() - cached.at < DOCTORS_CACHE_TTL_MS) {
    return cached.data;
  }

  // 1. Try fetching from Backend API directly
  try {
    const res = await tryFetchWithFallback(`/doctors/${encodeURIComponent(idOrSlug)}`, {
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      const json = await res.json();
      if (json.data) {
        const normalized = normalizeApiDoctor(json.data);
        if (normalized) {
          cachedDoctorBySlug.set(key, { data: normalized, at: Date.now() });
        }
        return normalized;
      }
    }
  } catch (err) {
    // Continue to fallback
  }

  // 2. If it's a slug or wasn't found by direct API call, check from full list
  try {
    const list = await getDoctorsList();
    const found = list.find(d => isDoctorMatch(d, idOrSlug));
    if (found) {
      cachedDoctorBySlug.set(key, { data: found, at: Date.now() });
      return found;
    }
  } catch (e) {
    // Ignore
  }

  return null;
});

/**
 * Submit an OPD Appointment Booking to Backend API
 */
export async function bookOpdAppointment(bookingPayload) {
  try {
    const res = await tryFetchWithFallback('/opd/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(bookingPayload)
    });

    const json = await res.json();
    return json;
  } catch (err) {
    console.error('Booking API call failed:', err);
    return {
      success: false,
      message: err.message || 'Network error while booking appointment.'
    };
  }
}
