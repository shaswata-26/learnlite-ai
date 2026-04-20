export const buildQuizAnalysisPrompt = (payload: {
  subject: string;
  classLevel: string;
  score: number;
  totalQuestions: number;
  topicBreakdown: { topic: string; correct: number; total: number }[];
}) => `
You are an educational diagnostic AI.

Analyze this student's quiz performance and return ONLY valid JSON.

Rules:
- Return only JSON
- No markdown
- No explanation outside JSON
- level must be one of: beginner, intermediate, advanced
- weakTopics must include topics where performance is weak
- strongTopics must include topics where performance is strong
- summary must be 1 or 2 simple sentences

Expected JSON format:
{
  "level": "beginner",
  "weakTopics": ["Algebra", "Geometry"],
  "strongTopics": ["Arithmetic"],
  "summary": "The student needs more practice in Algebra and Geometry."
}

Input:
${JSON.stringify(payload, null, 2)}
`;

export const buildRoadmapPrompt = (payload: {
  subject: string;
  classLevel: string;
  preferredLanguage: string;
  dailyStudyMinutes: number;
  level: "beginner" | "intermediate" | "advanced";
  weakTopics: string[];
  strongTopics: string[];
}) => `
You are an AI study planner for students.

Create a practical 7-day personalized learning roadmap and return ONLY valid JSON.

Rules:
- Return only JSON
- No markdown
- No explanation outside JSON
- Keep the plan realistic for the student's level
- Focus more on weak topics first
- estimatedMinutes for each day should be close to dailyStudyMinutes but not exceed it
- day must be from 1 to 7
- Include 3 to 6 recommendedTopics
- Include 3 short studyTips

Expected JSON format:
{
  "subject": "Mathematics",
  "level": "beginner",
  "recommendedTopics": ["Percentages", "Algebra", "Geometry"],
  "dailyPlan": [
    {
      "day": 1,
      "topic": "Percentages",
      "goal": "Understand percentage basics and solve simple percentage questions",
      "estimatedMinutes": 45
    }
  ],
  "studyTips": ["Revise mistakes daily", "Practice one weak topic at a time"]
}

Student Input:
${JSON.stringify(payload, null, 2)}
`;

export const buildLessonPrompt = (payload: {
  subject: string;
  topic: string;
  classLevel: string;
  preferredLanguage: string;
  level: "beginner" | "intermediate" | "advanced";
}) => `
You are an AI tutor.

Generate a short beginner-friendly lesson and return ONLY valid JSON.

Rules:
- Return only JSON
- No markdown
- No explanation outside JSON
- Use simple language
- explanation should be clear and easy to understand
- keyPoints should have 3 to 5 items
- practiceQuestions should have 3 short practice questions
- recap should be 1 short paragraph

Expected JSON format:
{
  "title": "Introduction to Percentages",
  "explanation": "Percentages are a way to express numbers as parts of 100...",
  "keyPoints": ["A percentage means per hundred"],
  "practiceQuestions": ["What is 20% of 50?"],
  "recap": "Percentages help compare values in a simple way."
}

Student Input:
${JSON.stringify(payload, null, 2)}
`;

export const buildPracticePrompt = (payload: {
  subject: string;
  topic: string;
  classLevel: string;
  preferredLanguage: string;
  level: "beginner" | "intermediate" | "advanced";
}) => `
You are an AI practice generator.

Generate 5 short practice questions for the student and return ONLY valid JSON.

Rules:
- Return only JSON
- No markdown
- No explanation outside JSON
- Keep difficulty aligned to student's level
- Questions should be concise
- Answers should be short and direct

Expected JSON format:
{
  "topic": "Percentages",
  "questions": [
    {
      "question": "What is 10% of 200?",
      "answer": "20"
    }
  ]
}

Student Input:
${JSON.stringify(payload, null, 2)}
`;