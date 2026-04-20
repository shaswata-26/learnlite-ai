// import LessonGenerator from "@/components/lessons/lesson-generator";
import LessonGenerator from "@/src/components/lessons/lesson-generator";


export default function LessonsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <LessonGenerator />
      </div>
    </main>
  );
}