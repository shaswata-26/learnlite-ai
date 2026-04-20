"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { startQuiz, submitQuiz } from "./api";

export function useStartQuiz(subject = "Mathematics", classLevel = "Class 10") {
  return useQuery({
    queryKey: ["quiz", subject, classLevel],
    queryFn: () => startQuiz(subject, classLevel),
    retry: false,
  });
}

export function useSubmitQuiz() {
  return useMutation({
    mutationFn: submitQuiz,
  });
}