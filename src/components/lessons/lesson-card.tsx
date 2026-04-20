type Props = {
  title: string;
  explanation: string;
  keyPoints: string[];
  practiceQuestions: string[];
  recap: string;
};

export default function LessonCard({
  title,
  explanation,
  keyPoints,
  practiceQuestions,
  recap,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>

      <div className="mt-5">
        <p className="text-sm font-medium text-slate-700">Explanation</p>
        <p className="mt-2 leading-7 text-slate-600">{explanation}</p>
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium text-slate-700">Key Points</p>
        <ul className="mt-2 space-y-2 text-slate-600">
          {keyPoints.map((point) => (
            <li key={point}>• {point}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium text-slate-700">Practice Questions</p>
        <ul className="mt-2 space-y-2 text-slate-600">
          {practiceQuestions.map((question) => (
            <li key={question}>• {question}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-xl bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-700">Recap</p>
        <p className="mt-2 text-slate-600">{recap}</p>
      </div>
    </div>
  );
}