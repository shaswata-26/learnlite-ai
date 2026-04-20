type Props = {
  topic: string;
  questions: {
    question: string;
    answer: string;
  }[];
};

export default function PracticeCard({ topic, questions }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">
        Practice: {topic}
      </h2>

      <div className="mt-5 space-y-4">
        {questions.map((item, index) => (
          <div key={`${item.question}-${index}`} className="rounded-xl border border-slate-200 p-4">
            <p className="font-medium text-slate-900">
              {index + 1}. {item.question}
            </p>
            <p className="mt-2 text-sm text-slate-600">
              <span className="font-medium text-slate-800">Answer:</span> {item.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}