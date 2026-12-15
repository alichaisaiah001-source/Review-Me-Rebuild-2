'use client';

import { useState } from 'react';
import Link from 'next/link';

const SAMPLE_PROFESSIONALS = [
  {
    id: '1',
    name: 'Adebayo Ogunlesi',
    role: 'Electrical Engineer',
    location: 'Ijebu Ode',
    rating: 4.9,
    reviews: 24,
    bio: 'Residential and commercial wiring, solar inverter installations, and fault diagnostics.',
  },
  {
    id: '2',
    name: 'Chidinma Okafor',
    role: 'UI/UX & Web Designer',
    location: 'Lagos',
    rating: 4.8,
    reviews: 19,
    bio: 'Clean, fast websites and mobile app interfaces for growing businesses.',
  },
  {
    id: '3',
    name: 'Tunde Bakare',
    role: 'Plumbing & Water Systems',
    location: 'Ibadan',
    rating: 4.7,
    reviews: 15,
    bio: 'Borehole maintenance, pipe fitting, and emergency leak repairs.',
  },
];

export default function ProfessionalsPage() {
  const [query, setQuery] = useState('');

  const filtered = SAMPLE_PROFESSIONALS.filter(
    (pro) =>
      pro.name.toLowerCase().includes(query.toLowerCase()) ||
      pro.role.toLowerCase().includes(query.toLowerCase()) ||
      pro.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="text-sm text-slate-400 hover:text-white">
            ← Back Home
          </Link>
          <Link
            href="/join"
            className="text-sm rounded-lg bg-blue-600 px-3 py-1.5 font-medium"
          >
            + Join
          </Link>
        </div>

        <h1 className="text-3xl font-bold">Find a Professional</h1>
        <p className="mt-2 text-slate-400">
          Search verified professionals by name, skill, or location.
        </p>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search e.g. Electrician, Designer, Lagos..."
          className="mt-6 w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />

        <div className="mt-6 space-y-4">
          {filtered.length === 0 ? (
            <p className="text-slate-400 text-center py-8">
              No professionals match "{query}".
            </p>
          ) : (
            filtered.map((pro) => (
              <div
                key={pro.id}
                className="rounded-xl bg-slate-900 border border-slate-800 p-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">{pro.name}</h2>
                    <p className="text-sm text-blue-400">
                      {pro.role} • {pro.location}
                    </p>
                  </div>
                  <span className="rounded-md bg-slate-800 px-2.5 py-1 text-sm font-medium text-amber-400">
                    ★ {pro.rating} ({pro.reviews})
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-300">{pro.bio}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
