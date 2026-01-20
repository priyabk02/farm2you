// src/components/WeatherCard.jsx
import React, { useEffect, useState, useCallback } from "react";
import { Card, Spinner, Alert } from "react-bootstrap";

function WeatherCard({ city }) {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeatherData = useCallback(async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/prices?city=${encodeURIComponent(city)}`);
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, [city]);

  useEffect(() => {
    fetchWeatherData();

    // Auto-refresh every 10 minutes (600000 ms)
    const interval = setInterval(fetchWeatherData, 600000);
    return () => clearInterval(interval);
  }, [fetchWeatherData]);

  return (
    <Card className="eco-card mb-3">
      <Card.Body className="text-center">
        <h6>🌤️ {city}</h6>
        {loading ? (
          <Spinner animation="border" />
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : weatherData ? (
          <>
            <img
              src={weatherData.weather.icon}
              alt={weatherData.weather.description}
              className="mb-2"
            />
            <h5>{weatherData.weather.main.temp}°C</h5>
            <p className="text-capitalize">{weatherData.weather.description}</p>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </Card.Body>
    </Card>
  );
}

export default WeatherCard;
