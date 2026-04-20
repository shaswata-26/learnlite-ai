export type ProgressOverview = {
  totalDays: number;
  completedDays: number;
  pendingDays: number;
  completionPercentage: number;
};

export type UpdateProgressPayload = {
  roadmapId: string;
  day: number;
  status: "pending" | "completed";
};