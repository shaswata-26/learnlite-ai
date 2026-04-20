"use client";

import { useStudentContext } from "@/src/hooks/use-student-context";

export default function SubjectQuizStatus() {
  const { subject, classLevel, preferredLanguage } = useStudentContext();

  return (
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Current Learning Context</h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Subject</p>
          <p className="mt-1 font-medium text-slate-900">{subject}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Class Level</p>
          <p className="mt-1 font-medium text-slate-900">{classLevel}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Language</p>
          <p className="mt-1 font-medium text-slate-900">{preferredLanguage}</p>
        </div>
      </div>
    </div>
  );
}