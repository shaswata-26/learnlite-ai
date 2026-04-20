"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getProgress, updateProgress } from "./api";

export function useProgress(subject = "Mathematics") {
  return useQuery({
    queryKey: ["progress", subject],
    queryFn: () => getProgress(subject),
    retry: false,
  });
}

export function useUpdateProgress(subject = "Mathematics") {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProgress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["progress", subject] });
      queryClient.invalidateQueries({ queryKey: ["roadmap", subject] });
    },
  });
}