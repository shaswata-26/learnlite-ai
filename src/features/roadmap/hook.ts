"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { generateRoadmap, getRoadmap } from "./api";

export function useRoadmap(subject = "Mathematics") {
  return useQuery({
    queryKey: ["roadmap", subject],
    queryFn: () => getRoadmap(subject),
    retry: false,
  });
}

export function useGenerateRoadmap() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (subject: string) => generateRoadmap(subject),
    onSuccess: (_, subject) => {
      queryClient.invalidateQueries({ queryKey: ["roadmap", subject] });
      queryClient.invalidateQueries({ queryKey: ["progress", subject] });
    },
  });
}