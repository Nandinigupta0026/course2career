
const fs = require("fs");
const pdfParse = require("pdf-parse/lib/pdf-parse"); 

async function extractPdfText(filePath) {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text;
}

module.exports = extractPdfText;