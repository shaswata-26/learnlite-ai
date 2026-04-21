"use client";

import { useMemo } from "react";
import { useProfile } from "@/src/features/profile/hook";
import { useStudentStore } from "@/src/store/student-store";

function normalizeClassLevel(value?: string) {
  if (!value) return "Class 10";

  const trimmed = value.trim();

  if (trimmed === "10") return "Class 10";
  if (trimmed.toLowerCase() === "class 10") return "Class 10";

  return trimmed;
}

export function useStudentContext() {
  const { data, isLoading, error } = useProfile();
  const { selectedSubject, setSelectedSubject } = useStudentStore();

  const profile = data?.data?.profile;

  const resolvedSubject = useMemo(() => {
    if (selectedSubject) return selectedSubject;
    if (profile?.subjects?.length) return profile.subjects[0];
    return "Mathematics";
  }, [selectedSubject, profile?.subjects]);

  return {
    profile,
    isLoading,
    error,
    subject: resolvedSubject,
    classLevel: normalizeClassLevel(profile?.classLevel),
    preferredLanguage: profile?.preferredLanguage || "English",
    availableSubjects: profile?.subjects || [],
    setSelectedSubject,
  };
}