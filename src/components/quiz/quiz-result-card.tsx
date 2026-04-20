type Props = {
  score: number;
  totalQuestions: number;
  level: string;
  weakTopics: string[];
  strongTopics: string[];
  summary: string;
};

export default function QuizResultCard({
  score,
  totalQuestions,
  level,
  weakTopics,
  strongTopics,
  summary,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Quiz Result</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Score</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {score}/{totalQuestions}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Level</p>
          <p className="mt-1 text-2xl font-bold capitalize text-slate-900">
            {level}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-slate-700">Summary</p>
        <p className="mt-1 text-slate-600">{summary}</p>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Weak Topics</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {weakTopics.length ? (
              weakTopics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700"
                >
                  {topic}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">No weak topics found</span>
            )}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-slate-700">Strong Topics</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {strongTopics.length ? (
              strongTopics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700"
                >
                  {topic}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">No strong topics found</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}