"use client";

import Link from "next/link";
import { useStudentContext } from "@/src/hooks/use-student-context";
import UserMenu from "./user-menu";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const {
    subject,
    availableSubjects,
    setSelectedSubject,
    profile,
  } = useStudentContext();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Link href="/dashboard" className="text-xl font-bold text-slate-900">
                LearnLite AI
              </Link>
              <p className="text-sm text-slate-500">
                {profile?.classLevel || "Student"} · {profile?.preferredLanguage || "English"}
              </p>
            </div>

            <UserMenu />
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <select
              value={subject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none"
            >
              {availableSubjects.length ? (
                availableSubjects.map((item: string) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))
              ) : (
                <option value="Mathematics">Mathematics</option>
              )}
            </select>

            <nav className="flex flex-wrap gap-3 text-sm">
              <Link href="/dashboard" className="text-slate-700 hover:text-slate-900">
                Dashboard
              </Link>
              <Link href="/quiz" className="text-slate-700 hover:text-slate-900">
                Quiz
              </Link>
              <Link href="/roadmap" className="text-slate-700 hover:text-slate-900">
                Roadmap
              </Link>
              <Link href="/lessons" className="text-slate-700 hover:text-slate-900">
                Lessons
              </Link>
              <Link href="/practice" className="text-slate-700 hover:text-slate-900">
                Practice
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div>{children}</div>
    </div>
  );
}