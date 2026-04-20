import { z } from "zod";

export const generateRoadmapSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
});