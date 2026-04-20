import { gemini } from "./gemini";
import {
  buildLessonPrompt,
  buildPracticePrompt,
  buildQuizAnalysisPrompt,
  buildRoadmapPrompt,
} from "./prompts";
import { safeParseJSON } from "./parsers";
import type {
  LessonGenerationResult,
  PracticeGenerationResult,
  QuizAnalysisResult,
  RoadmapGenerationResult,
} from "./types";

const MODEL =
  process.env.GEMINI_MODEL || "gemini-3.1-flash-lite-preview";

export async function analyzeQuizWithGemini(payload: {
  subject: string;
  classLevel: string;
  score: number;
  totalQuestions: number;
  topicBreakdown: { topic: string; correct: number; total: number }[];
}): Promise<QuizAnalysisResult> {
  const response = await gemini.models.generateContent({
    model: MODEL,
    contents: buildQuizAnalysisPrompt(payload),
  });

  const text = response.text ?? "";
  return safeParseJSON<QuizAnalysisResult>(text);
}

export async function generateRoadmapWithGemini(payload: {
  subject: string;
  classLevel: string;
  preferredLanguage: string;
  dailyStudyMinutes: number;
  level: "beginner" | "intermediate" | "advanced";
  weakTopics: string[];
  strongTopics: string[];
}): Promise<RoadmapGenerationResult> {
  const response = await gemini.models.generateContent({
    model: MODEL,
    contents: buildRoadmapPrompt(payload),
  });

  const text = response.text ?? "";
  return safeParseJSON<RoadmapGenerationResult>(text);
}

export async function generateLessonWithGemini(payload: {
  subject: string;
  topic: string;
  classLevel: string;
  preferredLanguage: string;
  level: "beginner" | "intermediate" | "advanced";
}): Promise<LessonGenerationResult> {
  const response = await gemini.models.generateContent({
    model: MODEL,
    contents: buildLessonPrompt(payload),
  });

  const text = response.text ?? "";
  return safeParseJSON<LessonGenerationResult>(text);
}

export async function generatePracticeWithGemini(payload: {
  subject: string;
  topic: string;
  classLevel: string;
  preferredLanguage: string;
  level: "beginner" | "intermediate" | "advanced";
}): Promise<PracticeGenerationResult> {
  const response = await gemini.models.generateContent({
    model: MODEL,
    contents: buildPracticePrompt(payload),
  });

  const text = response.text ?? "";
  return safeParseJSON<PracticeGenerationResult>(text);
}