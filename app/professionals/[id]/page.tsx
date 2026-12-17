'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import {
  DbProfessional,
  DbReview,
  getProfessionalById,
  getReviewsForProfessional,
  createReview,
} from '../../lib/supabase';

export default function ProfessionalProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [professional, setProfessional] = useState<DbProfessional | null>(null);
  const [reviews, setReviews] = useState<DbReview[]>([]);
  const [loading, setLoading] = useState(true);

  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);


  useEffect(() => {
    async function loadData() {
      const [proData, reviewData] = await Promise.all([
        getProfessionalById(id),
        getReviewsForProfessional(id),
      ]);
      setProfessional(proData);
      setReviews(reviewData);
      setLoading(false);
    }
    loadData();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white p-6 flex items-center justify-center">
        <p className="text-slate-400">Loading profile...</p>
      </main>
    );
  }

  if (!professional) {
    return (
      <main className="min-h-screen bg-slate-950 text-white p-6 flex flex-col items-center justify-center">
        <p className="text-slate-400">Professional not found.</p>
        <Link
          href="/professionals"
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold"
        >
          Back to Directory
        </Link>
      </main>
    );
  }

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
        ).toFixed(1)
      : 'New';

  async function handleAddReview(e: React.FormEvent) {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    setSubmitting(true);

    const { data: saved, error: submitError } = await createReview({
      professional_id: id,
      author: author.trim(),
      rating,
      comment: comment.trim(),
    });

    setSubmitting(false);

    if (submitError || !saved) {
      setErrorMsg(submitError || 'Could not submit review.');
      return;
    }

    setReviews([saved, ...reviews]);
    setAuthor('');
    setRating(5);
    setComment('');

  }

  const cleanPhone = professional.phone.replace(/[^0-9]/g, '');

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/professionals"
          className="text-sm text-slate-400 hover:text-white"
        >
          ← Back to Professionals
        </Link>

        {/* Profile Header Card */}
        <div className="mt-6 rounded-xl bg-slate-900 border border-slate-800 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">{professional.name}</h1>
              <p className="mt-1 text-blue-400 font-medium">
                {professional.role} • {professional.location}
              </p>
            </div>
            <span className="rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-semibold text-amber-400 shrink-0">
              ★ {averageRating} ({reviews.length})
            </span>
          </div>

          <p className="mt-4 text-slate-300 text-sm leading-relaxed">
            {professional.bio}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${cleanPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-sm font-semibold transition"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${professional.phone}`}
              className="rounded-lg border border-slate-700 hover:border-slate-500 px-4 py-2.5 text-sm font-semibold transition"
            >
              Call {professional.phone}
            </a>
          </div>
        </div>

        {/* Write a Review Form */}
        <form
          onSubmit={handleAddReview}
          className="mt-8 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold">Leave an Honest Review</h2>

          <div>
            <label className="block text-sm text-slate-300 mb-1">Your Name</label>
            <input
              required
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Tunde A."
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold border transition ${
                    rating >= star
                      ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                      : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}
                >
                  ★ {star}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Your Experience
            </label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share how the service went..."
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
            />
          </div>
              {errorMsg && (
                <p className="mb-3 text-sm text-red-400">{errorMsg}</p>
              )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 py-3 font-semibold transition"
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>

        {/* Reviews List */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">
            Client Reviews ({reviews.length})
          </h2>

          {reviews.length === 0 ? (
            <p className="text-sm text-slate-400">
              No reviews yet. Be the first to review {professional.name}!
            </p>
          ) : (
            <div className="space-y-4">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl bg-slate-900 border border-slate-800 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm">{rev.author}</span>
                    <span className="text-xs text-slate-500">
                      {new Date(rev.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 text-amber-400 text-sm">
                    {'★'.repeat(rev.rating)}
                    <span className="text-slate-700">
                      {'★'.repeat(5 - rev.rating)}
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-slate-300">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
