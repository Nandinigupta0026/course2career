const fs = require("fs");
const extractPdfText = require("../utils/extractPdfText");
const analyzeWithAI = require("../utils/aiAnalyzer");

async function analyzeSyllabus(req, res) {
  try {
    let syllabusText = "";

    if (req.file) {
      syllabusText = await extractPdfText(req.file.path);
      fs.unlinkSync(req.file.path);
    } else if (req.body.text) {
      syllabusText = req.body.text;
    }

    if (!syllabusText) {
      return res.status(400).json({
        message: "Please upload a valid syllabus PDF or enter syllabus text.",
      });
    }

    const cleanedText = syllabusText.replace(/\s+/g, " ").trim().slice(0, 15000);

    const analysis = await analyzeWithAI(cleanedText);

    res.status(200).json(analysis);
  } catch (error) {
    console.log("ANALYSIS ERROR:", error.message);

    res.status(500).json({
      message: error.message || "Failed to analyze syllabus.",
    });
  }
}


module.exports = {
  analyzeSyllabus,
};