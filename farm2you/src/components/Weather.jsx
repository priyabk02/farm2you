import React, { useState } from "react";
import { Container, Row, Col, Card, Spinner, Button, Alert } from "react-bootstrap";
import "./styles/Weather.css";

function Weather() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    try {
      console.log('Fetching weather for city:', city);

      const response = await fetch(`/api/prices?city=${encodeURIComponent(city)}`);
      console.log('Response status:', response.status);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('City not found. Please check the city name and try again.');
        } else {
          throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
      }

      const data = await response.json();
      console.log('Weather data received:', data);
      setWeatherData(data);

    } catch (error) {
      console.error('Weather fetch error:', error);
      setError(error.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchWeather();
    }
  };

  const translations = {
  en: {
    title: "🌤️ Weather Information",
    placeholder: "Enter city name (e.g., London, New York)",
    search: "🔍 Search",
    humidity: "Humidity",
    pressure: "Pressure",
    errorPrefix: "Error:"
  },
  ka: {
    title: "🌤️ ಹವಾಮಾನ ಮಾಹಿತಿ",
    placeholder: "ನಗರದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    search: "🔍 ಹುಡುಕಿ",
    humidity: "ಆರ್ದ್ರತೆ",
    pressure: "ಒತ್ತಡ",
    errorPrefix: "ದೋಷ:"
  },
  hi: {
    title: "🌤️ मौसम की जानकारी",
    placeholder: "शहर का नाम दर्ज करें",
    search: "🔍 खोजें",
    humidity: "नमी",
    pressure: "दबाव",
    errorPrefix: "त्रुटि:"
  }
};

const [language, setLanguage] = useState("en");
const t = translations[language];


  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="eco-card shadow">
            <Card.Body className="text-center">
              <h2 className="mb-4">{t.title}</h2>

              {/* Input */}
              <div className="mb-4">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder={t.placeholder}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                  <Button
                    variant="success"
                    size="lg"
                    onClick={fetchWeather}
                    disabled={loading}
                  >
                    {t.search}
                  </Button>
                </div>
              </div>

              {/* Loading */}
              {loading && (
                <div className="d-flex justify-content-center py-4">
                  <Spinner animation="border" variant="success" />
                </div>
              )}

              {/* Error */}
              {error && (
                <Alert variant="danger" className="mb-4">
                  <strong>{t.errorPrefix}</strong> {error}
                </Alert>
              )}

              {/* ===== Compact Language Toggle ===== */}
<div
  className="lang-toggle"
  onClick={() =>
    setLanguage(
      language === "en" ? "ka" : language === "ka" ? "hi" : "en"
    )
  }
>
  {language === "en" && "EN"}
  {language === "ka" && "ಕನ್ನಡ"}
  {language === "hi" && "हिंदी"}
</div>


              {/* Weather Data */}
              {weatherData && (
                <div className="weather-display">
                  <h3 className="mb-3">{weatherData.location}</h3>

                  <div className="mb-3">
                    <img
                      src={weatherData.weather.icon}
                      alt={weatherData.weather.description}
                      className="weather-icon"
                    />
                  </div>

                  <h1 className="display-4 mb-2 text-success">
                    {weatherData.weather.main.temp}°C
                  </h1>

                  <h5 className="text-capitalize mb-4">
                    {weatherData.weather.description}
                  </h5>

                  <Row className="text-center">
                    <Col>
                      <div className="weather-detail">
                        <strong>{t.humidity}</strong>
                        <p>{weatherData.weather.main.humidity}%</p>
                      </div>
                    </Col>
                    <Col>
                      <div className="weather-detail">
                        <strong>{t.pressure}</strong>
                        <p>{weatherData.weather.main.pressure} mb</p>
                      </div>
                    </Col>
                  </Row>
                </div>
                
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Weather;
