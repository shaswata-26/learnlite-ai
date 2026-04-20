"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSaveProfile } from "@/src/features/profile/hook";

export default function OnboardingForm() {
  const router = useRouter();
  const saveProfileMutation = useSaveProfile();

  const [form, setForm] = useState({
    classLevel: "",
    preferredLanguage: "English",
    subjects: [] as string[],
    dailyStudyMinutes: 60,
  });

  const [error, setError] = useState("");

  const subjectOptions = ["Mathematics", "Science", "English"];

  function toggleSubject(subject: string) {
    setForm((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((item) => item !== subject)
        : [...prev.subjects, subject],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      await saveProfileMutation.mutateAsync(form);
      toast.success("Profile saved successfully");
      router.push("/dashboard");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save profile";
      setError(message);
      toast.error(message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-2xl font-semibold text-slate-900">Student onboarding</h2>

      <div className="mt-5 grid gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Class / Level
          </label>
          <input
            type="text"
            value={form.classLevel}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, classLevel: e.target.value }))
            }
            placeholder="e.g. Class 10"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-slate-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Preferred Language
          </label>
          <select
            value={form.preferredLanguage}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                preferredLanguage: e.target.value,
              }))
            }
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-slate-500"
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Subjects
          </label>
          <div className="flex flex-wrap gap-2">
            {subjectOptions.map((subject) => {
              const active = form.subjects.includes(subject);

              return (
                <button
                  type="button"
                  key={subject}
                  onClick={() => toggleSubject(subject)}
                  className={`rounded-full border px-4 py-2 text-sm ${
                    active
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {subject}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Daily Study Minutes
          </label>
          <input
            type="number"
            min={15}
            max={600}
            value={form.dailyStudyMinutes}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                dailyStudyMinutes: Number(e.target.value),
              }))
            }
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-slate-500"
          />
        </div>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={saveProfileMutation.isPending}
          className="mt-2 rounded-lg bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
        >
          {saveProfileMutation.isPending ? "Saving..." : "Save and Continue"}
        </button>
      </div>
    </form>
  );
}