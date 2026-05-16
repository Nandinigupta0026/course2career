require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function testAI() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Explain DBMS in one line",
  });

  console.log(response.text);
}

testAI();