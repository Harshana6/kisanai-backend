
import db from "../config/db.js";
import { getWeatherData } from "../services/weatherService.js";
import { generateAIResponse } from "../services/geminiService.js";

export const getWeather = async (req, res) => {
  try {
    const language = req.query.language || "en";
    const userId = req.user.id;

    // Get user's location from database
    const [result] = await db.promise().query(
      "SELECT location FROM users WHERE id = ?",
      [userId]
    );

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const city = result[0].location;

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "Please update your location in settings.",
      });
    }

    // Fetch weather information
    const weather = await getWeatherData(city);

    if (!weather?.current || !weather?.forecast?.list?.length) {
      throw new Error("Incomplete weather data received");
    }

    // Prepare AI prompt
    const prompt = `
You are an agriculture expert.

Weather Data

Temperature: ${weather.current.main.temp}
Humidity: ${weather.current.main.humidity}
Wind Speed: ${weather.current.wind.speed}
Rain Chance: ${weather.forecast.list[0].pop}

Return ONLY valid JSON in this structure:

{
  "alerts": [
    {
      "title": "",
      "description": ""
    }
  ],
  "irrigation": {
    "title": "",
    "description": "",
    "waterSaving": ""
  },
  "spraying": {
    "title": "",
    "description": ""
  },
  "diseaseRisk": {
    "risk": "",
    "description": ""
  }
}

Respond in ${language}.
`;

    // Generate AI recommendations
    const aiText = await generateAIResponse(prompt);

    // Parse AI response
    const cleanedText = aiText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const ai = JSON.parse(cleanedText);

    // Send response
    return res.json({
      success: true,
      location: city,
      current: weather.current,
      forecast: weather.forecast,
      ai,
    });

  } catch (err) {
    console.error("❌ WEATHER API ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch weather information",
      error: err.message,
    });
  }
};
