require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function analyzeWithAI(syllabusText) {
  const prompt = `
You are an AI career consultant and market analyst.

Analyze the following academic syllabus.

Return ONLY valid JSON.
Do not return markdown.
Do not use \`\`\`json.
Do not add explanation outside JSON.

Use exactly this structure:

{
  "course_title": "string",
  "summary": "string",
  "modules": [
    {
      "module_name": "string",
      "topics": ["string"],
      "career_roles": ["string"],
      "industry_skills": ["string"],
      "project_ideas": ["string"],
      "market_gap": "string",
      "roadmap": ["string"]
    }
  ]
}

Syllabus:
${syllabusText}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  let text = response.text;

  console.log("RAW AI RESPONSE:", text);

  text = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");

  if (firstBrace === -1 || lastBrace === -1) {
    throw new Error("AI did not return JSON");
  }

  const jsonText = text.slice(firstBrace, lastBrace + 1);

  return JSON.parse(jsonText);
}

module.exports = analyzeWithAI;