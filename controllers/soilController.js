import { generateAIResponse } from "../services/geminiService.js";

export const analyzeSoil = async (req, res) => {

    try {

        const {
            ph,
            nitrogen,
            phosphorus,
            potassium,
            moisture,
            temperature,
            organicMatter,
            crop,
            language
        } = req.body;

        const prompt = `
You are an Agriculture Soil Expert.

Reply ONLY in ${language} language.

Analyze the following soil data.

pH : ${ph}

Nitrogen : ${nitrogen} kg/ha

Phosphorus : ${phosphorus} kg/ha

Potassium : ${potassium} kg/ha

Moisture : ${moisture} %

Temperature : ${temperature} °C

Organic Matter : ${organicMatter} %

Target Crop : ${crop}

Return ONLY JSON.

{
"healthScore":0,
"status":"",
"description":"",
"analysis":[
{
"name":"",
"status":""
}
],
"recommendations":[
{
"title":"",
"description":""
}
],
"suitableCrops":[
"",
"",
"",
"",
""
],
"nextTest":""
}

`;

        const answer = await generateAIResponse(prompt);

        res.json({
            success: true,
            result: JSON.parse(answer)
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success:false,
            message:"AI Service Unavailable"
        });

    }

};