// import PracticeGenerator from "@/components/practice/practice-generator";
import PracticeGenerator from "@/src/components/practice/practice-generator";


export default function PracticePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <PracticeGenerator />
      </div>
    </main>
  );
}