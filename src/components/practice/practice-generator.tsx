"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useGeneratePractice } from "@/src/features/practice/hooks";
import { useStudentContext } from "@/src/hooks/use-student-context";
import { useRoadmap } from "@/src/features/roadmap/hook";
import EmptyState from "@/src/components/common/empty-state";
import PracticeCard from "./practice-card";

export default function PracticeGenerator() {
  const { subject } = useStudentContext();
  const { data: roadmapData } = useRoadmap(subject);
  const generatePracticeMutation = useGeneratePractice();

  const roadmap = roadmapData?.data?.roadmap;
  const [topic, setTopic] = useState("");

  useEffect(() => {
    const nextTopic =
      roadmap?.dailyPlan?.find((item: { status: string }) => item.status === "pending")
        ?.topic || roadmap?.recommendedTopics?.[0] || "";

    if (nextTopic) {
      setTopic(nextTopic);
    }
  }, [roadmap]);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!topic) return;

    try {
      await generatePracticeMutation.mutateAsync({
        subject,
        topic,
      });

      toast.success("Practice set generated");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to generate practice");
    }
  }

  const practice = generatePracticeMutation.data?.data.practice;

  if (!roadmap) {
    return (
      <EmptyState
        title="No roadmap available"
        description="Generate a roadmap first so the app can suggest the best practice topic."
      />
    );
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleGenerate}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h1 className="text-2xl font-semibold text-slate-900">AI Practice Generator</h1>
        <p className="mt-2 text-slate-600">
          Generate short practice questions for your current topic.
        </p>

        <div className="mt-5 grid gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Subject
            </label>
            <input
              value={subject}
              readOnly
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-slate-600"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Topic
            </label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Enter topic name"
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-slate-500"
            />
          </div>

          <button
            type="submit"
            disabled={generatePracticeMutation.isPending || !topic}
            className="rounded-lg bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {generatePracticeMutation.isPending ? "Generating..." : "Generate Practice"}
          </button>
        </div>
      </form>

      {practice ? (
        <PracticeCard topic={practice.topic} questions={practice.questions} />
      ) : (
        <EmptyState
          title="No practice generated yet"
          description="Choose a topic and generate practice questions for revision."
        />
      )}
    </div>
  );
}