import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const MODELS = [
  "gemini-flash-latest",
  "gemini-flash-lite-latest",
  "gemini-3.5-flash",
  "gemini-pro-latest",
];

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function generateAIResponse(prompt, imageFile = null) {
  let lastError;

  for (const model of MODELS) {
    try {
      let contents;

      if (imageFile) {
        contents = [
          {
            inlineData: {
              mimeType: imageFile.mimetype,
              data: imageFile.buffer.toString("base64"),
            },
          },
          {
            text: prompt,
          },
        ];
      } else {
        contents = prompt;
      }

      const response = await ai.models.generateContent({
        model,
        contents,
      });

      return response.text;
    } catch (err) {
      lastError = err;

      if ([404, 429, 503].includes(err.status)) {
        continue;
      }

      throw err;
    }
  }

  throw lastError;
}