const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const headers = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json',
  Prefer: 'return=representation',
};

export interface DbProfessional {
  id: string;
  name: string;
  role: string;
  location: string;
  phone: string;
  bio: string;
  created_at: string;
}

export interface DbReview {
  id: string;
  professional_id: string;
  author: string;
  rating: number;
  comment: string;
  created_at: string;
}

export async function getProfessionals(): Promise<DbProfessional[]> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return [];
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/professionals?select=*&order=created_at.desc`,
    { headers, cache: 'no-store' }
  );
  if (!res.ok) return [];
  return res.json();
}

export async function getProfessionalById(id: string): Promise<DbProfessional | null> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/professionals?id=eq.${id}&select=*`,
    { headers, cache: 'no-store' }
  );
  if (!res.ok) return null;
  const data = await res.json();
  return data[0] || null;
}

export async function createProfessional(input: {
  name: string;
  role: string;
  location: string;
  phone: string;
  bio: string;
}): Promise<{ data: DbProfessional | null; error: string | null }> {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return {
      data: null,
      error: 'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel.',
    };
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/professionals`, {
      method: 'POST',
      headers,
      body: JSON.stringify(input),
    });

    if (!res.ok) {
      const errText = await res.text();
      return { data: null, error: `Supabase (${res.status}): ${errText}` };
    }

    const data = await res.json();
    return { data: data[0] || null, error: null };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Network error';
    return { data: null, error: `Request failed: ${message}` };
  }
}

export async function getReviewsForProfessional(professionalId: string): Promise<DbReview[]> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return [];
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/reviews?professional_id=eq.${professionalId}&select=*&order=created_at.desc`,
    { headers, cache: 'no-store' }
  );
  if (!res.ok) return [];
  return res.json();
}

export async function createReview(input: {
  professional_id: string;
  author: string;
  rating: number;
  comment: string;
}): Promise<{ data: DbReview | null; error: string | null }> {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return {
      data: null,
      error: 'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel.',
    };
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/reviews`, {
      method: 'POST',
      headers,
      body: JSON.stringify(input),
    });

    if (!res.ok) {
      const errText = await res.text();
      return { data: null, error: `Supabase (${res.status}): ${errText}` };
    }

    const data = await res.json();
    return { data: data[0] || null, error: null };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Network error';
    return { data: null, error: `Request failed: ${message}` };
  }
}

