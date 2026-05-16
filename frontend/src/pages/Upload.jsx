import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Upload() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAnalyze = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();

      if (file) {
        formData.append("file", file);
      }

      if (text.trim()) {
        formData.append("text", text);
      }

      const res = await axios.post(
        "http://localhost:5000/api/analyze",
        formData
      );

    localStorage.setItem("latestAnalysis", JSON.stringify(res.data));

const oldHistory =
  JSON.parse(localStorage.getItem("analysisHistory")) || [];

const newItem = {
  id: Date.now(),
  date: new Date().toLocaleDateString(),
  result: res.data,
};

localStorage.setItem(
  "analysisHistory",
  JSON.stringify([newItem, ...oldHistory])
);
      navigate("/result");
    } catch (error) {
      alert("Analysis failed. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-14">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Upload Your Syllabus
        </h1>

        <p className="text-slate-600 mb-8">
          Upload a PDF syllabus or paste syllabus text. Our AI will map it to
          career roles, industry skills, project ideas, and a roadmap.
        </p>

        <form onSubmit={handleAnalyze} className="space-y-6">
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full border border-slate-300 rounded-xl p-3 bg-slate-50"
          />

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows="8"
            placeholder="Or paste syllabus text here"
            className="w-full border border-slate-300 rounded-xl p-4 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 disabled:bg-slate-400"
          >
            {loading ? "Analyzing..." : "Analyze Syllabus"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Upload;