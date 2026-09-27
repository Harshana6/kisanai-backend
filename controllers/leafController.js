import { generateAIResponse } from "../services/geminiService.js";

export const diagnoseLeaf = async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image."
      });
    }
const language = req.body.language || "en";
const languageMap = {
    en: "English",
    gu: "Gujarati",
    hi: "Hindi",
    ta: "Tamil",
    te: "Telugu"
};
const languageName = languageMap[language] || "English";
    const prompt = `
You are an expert agricultural scientist.

Analyze the uploaded crop leaf image.

Respond completely in ${languageName}.

Return ONLY valid JSON.

{
  "disease":"",
  "confidence":0,
  "severity":"",
  "description":"",
  "affectedArea":"",
  "urgency":"",
  "recommendations":[
    "",
    "",
    ""
  ]
}

Do not write markdown.
Do not use \`\`\`.
Do not write any explanation.
Return JSON only.
`;

    const answer = await generateAIResponse(prompt, req.file);

    console.log("Gemini Response:");
    console.log(answer);

    // Remove markdown if Gemini returns ```json
    const cleaned = answer
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let diagnosis;

    try {
      diagnosis = JSON.parse(cleaned);
    } catch (e) {
      console.log("Invalid JSON from Gemini");
      console.log(cleaned);

      return res.status(500).json({
        success: false,
        message: "AI returned invalid JSON."
      });
    }

    res.json({
      success: true,
      ...diagnosis
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "AI Service Unavailable"
    });
  }
};