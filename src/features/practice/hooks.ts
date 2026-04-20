"use client";

import { useMutation } from "@tanstack/react-query";
import { generatePractice } from "./api";

export function useGeneratePractice() {
  return useMutation({
    mutationFn: generatePractice,
  });
}