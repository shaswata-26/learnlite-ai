type Props = {
  subject: string;
  level: string;
  recommendedTopics: string[];
  weakTopics: string[];
  strongTopics: string[];
  studyTips: string[];
};

export default function RoadmapCard({
  subject,
  level,
  recommendedTopics,
  weakTopics,
  strongTopics,
  studyTips,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">{subject} Roadmap</h2>
      <p className="mt-2 text-slate-600">
        Personalized plan for your current level:{" "}
        <span className="font-medium capitalize text-slate-900">{level}</span>
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Recommended Topics</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {recommendedTopics.map((topic) => (
              <span
                key={topic}
                className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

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
              <span className="text-sm text-slate-500">None</span>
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
              <span className="text-sm text-slate-500">None</span>
            )}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-slate-700">Study Tips</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-600">
            {studyTips.map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}