"use client";

import { useMutation } from "@tanstack/react-query";
import { generateLesson } from "./api";

export function useGenerateLesson() {
  return useMutation({
    mutationFn: generateLesson,
  });
}