import dummyResult from "../data/dummyResult";

function Result() {
  const storedResult = localStorage.getItem("latestAnalysis");
  const result = storedResult ? JSON.parse(storedResult) : dummyResult;

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow mb-8">
          <p className="text-blue-600 font-semibold mb-2">AI Analysis Result</p>

          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {result.course_title}
          </h1>

          <p className="text-slate-600 leading-relaxed">{result.summary}</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {result.modules.map((module, index) => (
            <div key={index} className="bg-white p-7 rounded-2xl shadow">
              <h2 className="text-2xl font-bold text-slate-900 mb-5">
                {module.module_name}
              </h2>

              <Section title="Topics" items={module.topics} />

              <Section title="Career Roles" items={module.career_roles} />

              <Section title="Industry Skills" items={module.industry_skills} />

              <Section title="Project Ideas" items={module.project_ideas} />

              <div className="mb-5">
                <h3 className="font-bold text-slate-800 mb-2">Market Gap</h3>
                <p className="text-slate-600 bg-slate-50 p-4 rounded-xl">
                  {module.market_gap}
                </p>
              </div>

              <Section title="Learning Roadmap" items={module.roadmap} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Section({ title, items }) {
  return (
    <div className="mb-5">
      <h3 className="font-bold text-slate-800 mb-2">{title}</h3>

      <div className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <span
            key={index}
            className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Result;