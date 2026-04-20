import { z } from "zod";

export const studentProfileSchema = z.object({
  classLevel: z.string().min(1, "Class level is required"),
  preferredLanguage: z.string().min(1, "Preferred language is required"),
  subjects: z.array(z.string()).min(1, "Select at least one subject"),
  dailyStudyMinutes: z
    .number()
    .min(15, "Minimum 15 minutes")
    .max(600, "Maximum 600 minutes"),
});