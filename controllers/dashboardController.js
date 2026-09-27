import { generateAIResponse } from "../services/geminiService.js";
const recommendations = await generateAIResponse(prompt);