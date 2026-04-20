"use client";

import { useUpdateProgress } from "@/src/features/progress/hooks";

type DailyPlanItem = {
  day: number;
  topic: string;
  goal: string;
  estimatedMinutes: number;
  status: "pending" | "completed";
};

type Props = {
  roadmapId: string;
  dailyPlan: DailyPlanItem[];
  subject?: string;
};

export default function DailyPlanList({
  roadmapId,
  dailyPlan,
  subject = "Mathematics",
}: Props) {
  const updateProgressMutation = useUpdateProgress(subject);

  function toggleStatus(day: number, currentStatus: "pending" | "completed") {
    updateProgressMutation.mutate({
      roadmapId,
      day,
      status: currentStatus === "completed" ? "pending" : "completed",
    });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">7-Day Plan</h2>

      <div className="mt-5 space-y-4">
        {dailyPlan.map((item) => (
          <div
            key={item.day}
            className="rounded-xl border border-slate-200 p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Day {item.day}</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  {item.topic}
                </h3>
                <p className="mt-1 text-slate-600">{item.goal}</p>
                <p className="mt-2 text-sm text-slate-500">
                  Estimated time: {item.estimatedMinutes} minutes
                </p>
              </div>

              <button
                onClick={() => toggleStatus(item.day, item.status)}
                disabled={updateProgressMutation.isPending}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  item.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {item.status === "completed" ? "Completed" : "Mark Complete"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}