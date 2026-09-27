import { generateAIResponse } from "../services/geminiService.js";

export const askAI = async (req, res) => {
  try {

    const {
      question,
      diagnosis = "",
      language = "English",
      page = "general"
    } = req.body;

    let prompt = "";

    if (page === "leaf") {

      prompt = `
You are an expert agriculture scientist.

The farmer has already analyzed a crop.

Diagnosis:

${diagnosis}

Farmer Question:

${question}

Rules:

- Reply ONLY in ${language}
- Explain simply.
- Give practical advice.
- Keep answer under 150 words.
- End with one useful farming tip.
`;

    } else {

      prompt = `
You are KisanAI.

Answer the following question.

Question:
${question}

Rules:

- Reply ONLY in ${language}
- Keep the answer short.
- Explain simply.
`;

    }

    const answer = await generateAIResponse(prompt);

    res.json({
      success: true,
      answer
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "AI Service Unavailable"
    });

  }
};