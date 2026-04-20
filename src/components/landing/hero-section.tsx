import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="rounded-full bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700">
            LearnLite AI
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            Personalized learning powered by AI
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            LearnLite AI helps students discover weak topics, generate smart study
            roadmaps, learn with AI lessons, and practice with personalized questions.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="rounded-lg bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-slate-800"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-slate-300 px-5 py-3 font-medium text-slate-900 transition hover:bg-slate-100"
            >
              Login
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="font-medium text-slate-900">Diagnostic Quiz</p>
              <p className="mt-1 text-sm text-slate-600">
                Understand the student’s current level
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="font-medium text-slate-900">AI Roadmap</p>
              <p className="mt-1 text-sm text-slate-600">
                Create a personalized 7-day plan
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="font-medium text-slate-900">AI Lessons</p>
              <p className="mt-1 text-sm text-slate-600">
                Generate simple topic explanations
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="font-medium text-slate-900">Practice Generator</p>
              <p className="mt-1 text-sm text-slate-600">
                Revise with targeted question sets
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}