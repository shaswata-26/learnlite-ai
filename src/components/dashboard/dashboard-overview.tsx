"use client";

import Link from "next/link";
import { useProgress } from "@/src/features/progress/hooks";
import { useRoadmap } from "@/src/features/roadmap/hook";
import { useStudentContext } from "@/src/hooks/use-student-context";

export default function DashboardOverview() {
  const { subject, profile, availableSubjects } = useStudentContext();
  const { data: roadmapData } = useRoadmap(subject);
  const { data: progressData } = useProgress(subject);

  const roadmap = roadmapData?.data?.roadmap;
  const progress = progressData?.data?.progress;

  const nextPendingDay = roadmap?.dailyPlan?.find(
    (item: { status: string }) => item.status === "pending"
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Student Profile</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Class Level</p>
            <p className="mt-1 font-medium text-slate-900">
              {profile?.classLevel || "Not set"}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Preferred Language</p>
            <p className="mt-1 font-medium text-slate-900">
              {profile?.preferredLanguage || "English"}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Subjects</p>
            <p className="mt-1 font-medium text-slate-900">
              {availableSubjects.length ? availableSubjects.join(", ") : "None"}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Active Subject</p>
            <p className="mt-1 font-medium text-slate-900">{subject}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Diagnostic Quiz</h2>
          <p className="mt-2 text-slate-600">
            Start or retake your {subject} quiz to understand your current level.
          </p>
          <Link
            href="/quiz"
            className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800"
          >
            Go to Quiz
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Roadmap</h2>

          {roadmap ? (
            <>
              <p className="mt-2 text-slate-600">
                Your {subject} roadmap is ready.
              </p>
              <p className="mt-3 font-medium text-slate-900">
                {nextPendingDay
                  ? `Day ${nextPendingDay.day}: ${nextPendingDay.topic}`
                  : "All days completed"}
              </p>

              <p className="mt-3 text-sm text-slate-500">
                Completion: {progress?.completionPercentage ?? 0}%
              </p>

              <Link
                href="/roadmap"
                className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800"
              >
                View Roadmap
              </Link>
            </>
          ) : (
            <>
              <p className="mt-2 text-slate-600">
                Generate your personalized roadmap after completing the quiz.
              </p>
              <Link
                href="/roadmap"
                className="mt-4 inline-block rounded-lg border border-slate-300 px-4 py-2.5 font-medium text-slate-900 transition hover:bg-slate-100"
              >
                Open Roadmap
              </Link>
            </>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">AI Lessons</h2>
          <p className="mt-2 text-slate-600">
            Generate a topic explanation for {subject} using Gemini.
          </p>
          <Link
            href="/lessons"
            className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800"
          >
            Open Lessons
          </Link>
        </div>
      </div>
    </div>
  );
}