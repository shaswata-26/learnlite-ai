"use client";

import { useMemo, useState } from "react";
import { useQuizStore } from "@/src/store/quiz-store";
import { useStartQuiz, useSubmitQuiz } from "@/src/features/quiz/hooks";
import QuizResultCard from "./quiz-result-card";
import { useStudentContext } from "@/src/hooks/use-student-context";
import Link from "next/link";

export default function QuizForm() {
  const { subject, classLevel, isLoading: profileLoading } = useStudentContext();
  const { data, isLoading, error } = useStartQuiz(subject, classLevel);
  const submitMutation = useSubmitQuiz();
  const { answers, setAnswer, resetQuiz } = useQuizStore();

  const [submitError, setSubmitError] = useState("");

  const quiz = data?.data.quiz;

  const answerMap = useMemo(() => {
    return new Map(answers.map((item) => [item.questionIndex, item.selectedAnswer]));
  }, [answers]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError("");

    if (!quiz) return;

    try {
      await submitMutation.mutateAsync({
        quizId: quiz._id,
        subject: quiz.subject,
        answers,
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to submit quiz");
    }
  }

  function handleReset() {
    resetQuiz();
    submitMutation.reset();
  }

  if (profileLoading || isLoading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-slate-600">Loading quiz...</p>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
        <p className="text-red-600">
          {error instanceof Error ? error.message : "Failed to load quiz"}
        </p>
        <p className="mt-3 text-sm text-slate-500">
          Add quiz data for the selected subject/level or use Mathematics/Class 10 first.
        </p>
      </div>
    );
  }

  const result = submitMutation.data?.data.attempt;

  if (result) {
    return (
      <div className="space-y-6">
        <QuizResultCard
          score={result.score}
          totalQuestions={result.totalQuestions}
          level={result.level}
          weakTopics={result.weakTopics}
          strongTopics={result.strongTopics}
          summary={result.summary}
        />

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleReset}
            className="rounded-lg bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800"
          >
            Retake Quiz
          </button>

          <Link
            href="/roadmap"
            className="rounded-lg border border-slate-300 px-4 py-2.5 font-medium text-slate-900 transition hover:bg-slate-100"
          >
            Go to Roadmap
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">{quiz.title}</h1>
        <p className="mt-1 text-slate-600">
          Subject: {quiz.subject} · Level: {quiz.classLevel}
        </p>
      </div>

      <div className="space-y-6">
        {quiz.questions.map((question, index) => (
          <div key={question._id || index} className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-base font-medium text-slate-900">
                {index + 1}. {question.question}
              </h2>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                {question.topic}
              </span>
            </div>

            <div className="mt-4 grid gap-3">
              {question.options.map((option) => {
                const selected = answerMap.get(index) === option;

                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition ${
                      selected
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={selected}
                      onChange={() => setAnswer(index, option)}
                      className="hidden"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {submitError ? <p className="mt-4 text-sm text-red-600">{submitError}</p> : null}

      <button
        type="submit"
        disabled={submitMutation.isPending || answers.length !== quiz.questions.length}
        className="mt-6 rounded-lg bg-slate-900 px-5 py-2.5 font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
      >
        {submitMutation.isPending ? "Submitting..." : "Submit Quiz"}
      </button>
    </form>
  );
}