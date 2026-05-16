import { Link } from "react-router-dom";
function Home() {
  return (
  
    <div className="min-h-screen bg-slate-50 px-6 py-16">
      <section className="mx-auto max-w-4xl text-center">
        <h1 className="text-5xl font-bold text-slate-900 mb-6">
          course2career
        </h1>
        
        <p className="text-xl text-slate-600 leading-relaxed mb-8">
          Upload your academic syllabus and discover career roles, industry
          skills, project ideas, and a personalized learning roadmap.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/upload"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Get Started
          </Link>

          <Link
            to="/result"
            className="bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-xl font-semibold"
          >
            View Demo Analysis
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Syllabus Analysis
          </h3>
          <p className="text-slate-600">
            Extracts modules, topics, and concepts from your syllabus using AI.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Career Role Mapping
          </h3>
          <p className="text-slate-600">
            Maps academic topics to roles like Backend Developer, Data Analyst,
            AI Engineer, and DevOps Engineer.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Skill Gap & Roadmap
          </h3>
          <p className="text-slate-600">
            Shows missing industry skills and gives project ideas to become
            job-ready.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;