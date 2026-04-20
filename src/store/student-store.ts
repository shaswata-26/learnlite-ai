import { create } from "zustand";

type StudentContextState = {
  selectedSubject: string | null;
  setSelectedSubject: (subject: string | null) => void;
};

export const useStudentStore = create<StudentContextState>((set) => ({
  selectedSubject: null,
  setSelectedSubject: (selectedSubject) => set({ selectedSubject }),
}));