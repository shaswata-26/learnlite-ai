export type StudentProfilePayload = {
  classLevel: string;
  preferredLanguage: string;
  subjects: string[];
  dailyStudyMinutes: number;
};

export type StudentProfile = StudentProfilePayload & {
  _id: string;
  userId: string;
};