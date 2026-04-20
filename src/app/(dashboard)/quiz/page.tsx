// import QuizForm from "@/components/quiz/quiz-form";
// import SubjectQuizStatus from "@/components/quiz/subject-quiz-status";
import QuizForm from "@/src/components/quiz/quiz-form";
import SubjectQuizStatus from "@/src/components/quiz/subject-quiz-status";


export default function QuizPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <SubjectQuizStatus />
        <QuizForm />
      </div>
    </main>
  );
}