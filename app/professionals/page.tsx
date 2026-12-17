import Link from 'next/link';
import { getProfessionals } from '../lib/supabase';

export const dynamic = 'force-dynamic';

export default async function ProfessionalsDirectoryPage() {
  const professionals = await getProfessionals();

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-sm text-slate-400 hover:text-white">
            ← Back Home
          </Link>
          <Link
            href="/join"
            className="rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-semibold transition"
          >
            + Join as a Professional
          </Link>
        </div>

        <h1 className="mt-6 text-3xl font-bold">Professionals Directory</h1>
        <p className="mt-2 text-slate-400">
          Browse registered professionals and view their profiles and reviews.
        </p>

        {professionals.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-slate-300">
            <p>No professionals found yet.</p>
            <Link
              href="/join"
              className="mt-3 inline-block text-sm font-semibold text-blue-400 hover:text-blue-300"
            >
              Be the first to create a profile →
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {professionals.map((pro) => (
              <Link
                key={pro.id}
                href={`/professionals/${pro.id}`}
                className="block rounded-xl border border-slate-800 bg-slate-900 p-5 hover:border-blue-500/60 transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-semibold text-white">{pro.name}</h2>
                    <p className="text-sm text-blue-400">{pro.role}</p>
                  </div>
                  {pro.location && (
                    <span className="text-xs text-slate-400 shrink-0">{pro.location}</span>
                  )}
                </div>
                {pro.bio && (
                  <p className="mt-3 text-sm text-slate-300 line-clamp-3">{pro.bio}</p>
                )}
                <p className="mt-4 text-xs font-medium text-slate-400">
                  View profile & reviews →
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
