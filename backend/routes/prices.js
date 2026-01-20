import express from "express";
import fetch from "node-fetch"; // only needed if Node < 18
const router = express.Router();

// GET /api/prices?city=CityName
router.get("/", async (req, res) => {
  const city = req.query.city;
  const apiKey = process.env.WEATHER_API_KEY;

  if (!city) {
    return res.status(400).json({ error: "City is required" });
  }

  try {
    const weatherUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`;
    const response = await fetch(weatherUrl);
    const data = await response.json();

    if (data.error) {
      return res.status(404).json({ error: data.error.message });
    }

    // Format data for frontend
    const formattedData = {
      location: `${data.location.name}, ${data.location.country}`,
      weather: {
        main: {
          temp: data.current.temp_c,
          humidity: data.current.humidity,
          pressure: data.current.pressure_mb,
        },
        description: data.current.condition.text,
        icon: `https:${data.current.condition.icon}`,
      },
      soil: {
        moisture: 50, // placeholder
      },
    };

    res.json(formattedData);
  } catch (error) {
    console.error("Weather API Error:", error);
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

export default router;
