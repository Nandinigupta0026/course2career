import { useNavigate } from "react-router-dom";

function History() {
  const navigate = useNavigate();

  const history =
    JSON.parse(localStorage.getItem("analysisHistory")) || [];

  const viewAnalysis = (item) => {
    localStorage.setItem(
      "latestAnalysis",
      JSON.stringify(item.result)
    );

    navigate("/result");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">
          Analysis History
        </h1>

        <p className="text-slate-600 mb-8">
          View your previously analyzed syllabi.
        </p>

        {history.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <p className="text-slate-600">
              No analysis history found.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {history.map((item) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-2xl shadow"
              >
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  {item.result.course_title}
                </h2>

                <p className="text-slate-600 mb-2">
                  Date: {item.date}
                </p>

                <p className="text-slate-600 mb-4">
                  Modules Found:{" "}
                  {item.result.modules.length}
                </p>

                <button
                  onClick={() => viewAnalysis(item)}
                  className="bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold"
                >
                  View Analysis
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default History;