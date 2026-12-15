'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    location: '',
    phone: '',
    bio: '',
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-md mx-auto">
        <Link href="/" className="text-sm text-slate-400 hover:text-white">
          ← Back Home
        </Link>

        <h1 className="mt-6 text-3xl font-bold">Join as a Professional</h1>
        <p className="mt-2 text-slate-400">
          Create your profile so clients can find you and leave honest reviews.
        </p>

        {submitted ? (
          <div className="mt-8 rounded-xl bg-slate-900 border border-emerald-700 p-6">
            <h2 className="text-xl font-semibold text-emerald-400">
              Profile Submitted!
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Thanks, <span className="font-semibold">{formData.name}</span>. Your{' '}
              {formData.role} listing is ready to connect to your database.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href="/professionals"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold"
              >
                View Directory
              </Link>
              <button
                onClick={() => setSubmitted(false)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm"
              >
                Edit Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Full Name</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Adebayo Ogunlesi"
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Profession / Skill
              </label>
              <input
                required
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="e.g. Mechanic, Web Developer, Tailor"
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">City / Location</label>
              <input
                required
                type="text"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                placeholder="e.g. Ijebu Ode, Lagos"
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Phone or WhatsApp
              </label>
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. +234 800 000 0000"
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Short Description of Services
              </label>
              <textarea
                required
                rows={3}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Tell clients what you specialize in..."
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 hover:bg-blue-500 py-3 font-semibold transition"
            >
              Create Professional Profile
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
