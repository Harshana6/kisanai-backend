import db from "../config/db.js";
import { getWeatherData } from "../services/weatherService.js";
import { generateAIResponse } from "../services/geminiService.js";

export const getWeather = async (req, res) => {
  try {

    const language = req.query.language || "en";

    // Logged in user
    const userId = req.user.id;

    db.query(
      "SELECT location FROM users WHERE id = ?",
      [userId],
      async (err, result) => {

        if (err) {
          return res.status(500).json({
            success: false,
            message: "Database Error"
          });
        }

        if (result.length === 0) {
          return res.status(404).json({
            success: false,
            message: "User not found"
          });
        }

        const city = result[0].location;

        const weather = await getWeatherData(city);

        const prompt = `
You are an agriculture expert.

Weather Data

Temperature : ${weather.current.main.temp}

Humidity : ${weather.current.main.humidity}

Wind Speed : ${weather.current.wind.speed}

Rain Chance : ${weather.forecast.list[0].pop}

Return ONLY JSON.

{
"alerts":[
{
"title":"",
"description":""
}
],

"irrigation":{
"title":"",
"description":"",
"waterSaving":""
},

"spraying":{
"title":"",
"description":""
},

"diseaseRisk":{
"risk":"",
"description":""
}

}

Respond in ${language}.
`;

        const aiText = await generateAIResponse(prompt);

        const ai = JSON.parse(aiText);

        res.json({

    success: true,

    location: city,

    current: weather.current,

    forecast: weather.forecast,

    ai

});

      }
    );

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};