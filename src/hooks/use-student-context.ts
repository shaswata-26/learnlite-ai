"use client";

import { useMemo } from "react";
import { useProfile } from "@/src/features/profile/hook";
import { useStudentStore } from "@/src/store/student-store";

export function useStudentContext() {
  const { data, isLoading, error } = useProfile();
  const { selectedSubject, setSelectedSubject } = useStudentStore();

  const profile = data?.data?.profile;

  const resolvedSubject = useMemo(() => {
    if (selectedSubject) return selectedSubject;
    if (profile?.subjects?.length) return profile.subjects[0];
    return "Mathematics";
  }, [profile?.subjects, selectedSubject]);

  return {
    profile,
    isLoading,
    error,
    subject: resolvedSubject,
    classLevel: profile?.classLevel || "Class 10",
    preferredLanguage: profile?.preferredLanguage || "English",
    availableSubjects: profile?.subjects || [],
    setSelectedSubject,
  };
}