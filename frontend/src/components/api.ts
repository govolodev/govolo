import { Destination, Enquiry, Testimonial, TourPackage } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000/api';
const API_ROOT = API_BASE.replace(/\/api\/?$/, '');

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}${path}`, { next: { revalidate: 120 } });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getPackages(): Promise<TourPackage[]> {
  return (await fetchJson<TourPackage[]>('/packages/')) ?? [];
}

export async function getPackageBySlug(slug: string): Promise<TourPackage | null> {
  const list = await fetchJson<TourPackage[]>(`/packages/?slug=${encodeURIComponent(slug)}`);
  return list?.[0] ?? null;
}

export async function getDestinations(): Promise<Destination[]> {
  return (await fetchJson<Destination[]>('/destinations/')) ?? [];
}

export async function getDestinationBySlug(slug: string): Promise<Destination | null> {
  const list = await fetchJson<Destination[]>(`/destinations/?slug=${encodeURIComponent(slug)}`);
  return list?.[0] ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return (await fetchJson<Testimonial[]>('/testimonials/')) ?? [];
}

export async function sendEnquiry(payload: {
  full_name: string;
  email: string;
  phone: string;
  message: string;
  package_slug?: string;
}) {
  const res = await fetch(`${API_BASE}/enquiries/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) throw new Error('Failed to send enquiry');
  return res.json();
}

export async function loginAdmin(username: string, password: string): Promise<{ access: string; refresh: string }> {
  const res = await fetch(`${API_ROOT}/api/auth/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) {
    throw new Error('Invalid username or password');
  }
  return res.json();
}

async function fetchAdminJson<T>(path: string, token: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`
    },
    cache: 'no-store'
  });
  if (!res.ok) {
    throw new Error('Unauthorized or failed request');
  }
  return res.json();
}

export function getAdminEnquiries(token: string): Promise<Enquiry[]> {
  return fetchAdminJson<Enquiry[]>('/enquiries/', token);
}
