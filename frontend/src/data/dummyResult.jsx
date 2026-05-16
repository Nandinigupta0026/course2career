const dummyResult = {
  course_title: "Database Management Systems",
  summary:
    "This syllabus covers database design, SQL, transactions, normalization, indexing, and concurrency. These topics are highly relevant for backend development, data engineering, and database administration roles.",
  modules: [
    {
      module_name: "Relational Model and SQL",
      topics: ["Tables", "Keys", "SQL Queries", "Joins"],
      career_roles: ["Backend Developer", "Database Developer"],
      industry_skills: ["SQL", "PostgreSQL", "Schema Design"],
      project_ideas: ["Student Management System", "Ticket Booking System"],
      market_gap:
        "The syllabus covers SQL theory but lacks real-world query optimization and API integration.",
      roadmap: [
        "Learn SQL basics",
        "Practice joins",
        "Use PostgreSQL",
        "Build REST APIs",
      ],
    },
    {
      module_name: "Transactions and Concurrency",
      topics: ["ACID", "Serializability", "Deadlocks"],
      career_roles: ["Backend Engineer", "System Engineer"],
      industry_skills: [
        "Transaction Handling",
        "Concurrency Control",
        "Database Locks",
      ],
      project_ideas: ["Banking Transaction Simulator"],
      market_gap:
        "Students learn transaction theory but usually lack practical exposure to concurrent systems.",
      roadmap: [
        "Understand ACID",
        "Learn locking",
        "Simulate transactions",
        "Handle race conditions",
      ],
    },
  ],
};

export default dummyResult;