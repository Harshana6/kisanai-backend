
import axios from "axios";

export const getWeatherData = async (city) => {
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
        throw new Error("OpenWeather API key is missing in backend .env");
    }

    try {
        // Current Weather
        const current = await axios.get(
            "https://api.openweathermap.org/data/2.5/weather",
            {
                params: {
                    q: city,
                    units: "metric",
                    appid: apiKey
                },
                timeout: 10000
            }
        );

        // 5 Day Forecast
        const forecast = await axios.get(
            "https://api.openweathermap.org/data/2.5/forecast",
            {
                params: {
                    q: city,
                    units: "metric",
                    appid: apiKey
                },
                timeout: 10000
            }
        );

        return {
            current: current.data,
            forecast: forecast.data
        };

    } catch (error) {
        console.error("Weather API error:", {
            message: error.message,
            code: error.code,
            status: error.response?.status,
            response: error.response?.data?.message
        });

        throw new Error(
            error.response?.data?.message ||
            "Unable to fetch weather data. Please try again later."
        );
    }
};