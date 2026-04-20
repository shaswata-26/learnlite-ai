"use client";

import { useGenerateRoadmap, useRoadmap } from "@/src/features/roadmap/hook";
import { useProgress } from "@/src/features/progress/hooks";
import { useStudentContext } from "@/src/hooks/use-student-context";
import RoadmapCard from "./roadmap-card";
import DailyPlanList from "./daily-plan-list";
import EmptyState from "@/src/components/common/empty-state";
import SectionLoader from "@/src/components/common/section-loader";

export default function RoadmapView() {
  const { subject } = useStudentContext();
  const { data, isLoading, error } = useRoadmap(subject);
  const { data: progressData } = useProgress(subject);
  const generateMutation = useGenerateRoadmap();

  const roadmap = data?.data.roadmap;
  const progress = progressData?.data?.progress;

  async function handleGenerate() {
    try {
      await generateMutation.mutateAsync(subject);
    } catch {
      // handled in ui
    }
  }

  if (isLoading) {
    return <SectionLoader label="Loading roadmap..." />;
  }

  if (!roadmap) {
    return (
      <EmptyState
        title="No roadmap yet"
        description={`Generate a personalized roadmap for ${subject} after completing the diagnostic quiz.`}
        actionLabel={generateMutation.isPending ? "Generating..." : "Generate Roadmap"}
        onAction={handleGenerate}
      />
    );
  }

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error instanceof Error ? error.message : "Unable to fetch roadmap"}
        </div>
      ) : null}

      {progress ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Progress</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Total Days</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {progress.totalDays}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Completed</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {progress.completedDays}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Pending</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {progress.pendingDays}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Completion</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {progress.completionPercentage}%
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <RoadmapCard
        subject={roadmap.subject}
        level={roadmap.level}
        recommendedTopics={roadmap.recommendedTopics}
        weakTopics={roadmap.weakTopics}
        strongTopics={roadmap.strongTopics}
        studyTips={roadmap.studyTips}
      />

      <DailyPlanList
        roadmapId={roadmap._id}
        dailyPlan={roadmap.dailyPlan}
        subject={roadmap.subject}
      />
    </div>
  );
}