import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold tracking-tight">
        REVIEW ME
      </h1>

      <p className="mt-4 text-center text-slate-300 max-w-md">
        Discover trusted professionals.
        Share your experience.
        Make better decisions.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/professionals"
          className="rounded-lg bg-blue-600 hover:bg-blue-500 px-6 py-3 font-semibold transition"
        >
          Find a Professional
        </Link>

        <Link
          href="/join"
          className="rounded-lg border border-slate-600 hover:border-slate-400 px-6 py-3 font-semibold transition"
        >
          Join as a Professional
        </Link>
      </div>

      <p className="mt-12 text-sm text-slate-500">
        Trust starts with honest reviews.
      </p>
    </main>
  );
}
