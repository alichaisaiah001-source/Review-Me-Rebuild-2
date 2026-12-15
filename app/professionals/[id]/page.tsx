'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { PROFESSIONALS, Review } from '../../data/professionals';

export default function ProfessionalProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const professional = PROFESSIONALS.find((p) => p.id === id);

  const [reviews, setReviews] = useState<Review[]>(
    professional ? professional.reviews : []
  );
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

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
      : professional.rating.toFixed(1);

  function handleAddReview(e: React.FormEvent) {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: Date.now().toString(),
      author: author.trim(),
      rating,
      comment: comment.trim(),
      date: 'Just now',
    };

    setReviews([newReview, ...reviews]);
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

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 hover:bg-blue-500 py-3 font-semibold transition"
          >
            Submit Review
          </button>
        </form>

        {/* Reviews List */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">
            Client Reviews ({reviews.length})
          </h2>

          <div className="space-y-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl bg-slate-900 border border-slate-800 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{rev.author}</span>
                  <span className="text-xs text-slate-500">{rev.date}</span>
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
        </div>
      </div>
    </main>
  );
}
