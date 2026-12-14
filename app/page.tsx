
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

      <div className="mt-8 flex gap-4">
        <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold">
          Find a Professional
        </button>

        <button className="rounded-lg border border-slate-600 px-6 py-3 font-semibold">
          Join as a Professional
        </button>
      </div>

      <p className="mt-12 text-sm text-slate-500">
        Trust starts with honest reviews.
      </p>
    </main>
  );
}
