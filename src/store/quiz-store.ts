import { create } from "zustand";

type QuizAnswer = {
  questionIndex: number;
  selectedAnswer: string;
};

type QuizState = {
  answers: QuizAnswer[];
  setAnswer: (questionIndex: number, selectedAnswer: string) => void;
  resetQuiz: () => void;
};

export const useQuizStore = create<QuizState>((set) => ({
  answers: [],
  setAnswer: (questionIndex, selectedAnswer) =>
    set((state) => {
      const existing = state.answers.find(
        (item) => item.questionIndex === questionIndex
      );

      if (existing) {
        return {
          answers: state.answers.map((item) =>
            item.questionIndex === questionIndex
              ? { ...item, selectedAnswer }
              : item
          ),
        };
      }

      return {
        answers: [...state.answers, { questionIndex, selectedAnswer }],
      };
    }),
  resetQuiz: () => set({ answers: [] }),
}));