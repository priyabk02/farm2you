import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner, Button, Table } from "react-bootstrap";
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import { useNavigate } from "react-router-dom";
import WeatherCard from "../components/WeatherCard";
import "./styles/Dashboard.css";

function Dashboard() {
  const [loadingPrices, setLoadingPrices] = useState(false);
  const [prices, setPrices] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [language, setLanguage] = useState("en");

  const texts = {
  en: {
    title: "🌱 Farm2You Dashboard",
    subtitle: "All your agricultural insights at a glance",
    buy: "🛒 Buy Crops",
    sell: "💰 Sell Crops",
    prices: "📈 Live Crop Prices (₹/Quintal)",
    noPrices: "No price data available",
    products: "🛒 Available Products",
    noProducts: "No products available",
    viewAll: "View All Products & Buy",
    trends: "📊 Market Trends",
    trendsDesc: "Stay updated with the latest agricultural market trends and forecasts.",
    viewTrends: "View Trends",
    table: {
      product: "Product",
      type: "Type",
      price: "Price (₹/Quintal)",
      qty: "Available Qty",
      seller: "Seller",
      unknown: "Unknown"
    }
  },
  ka: {
    title: "🌱 ಫಾರ್ಮ್2ಯು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    subtitle: "ನಿಮ್ಮ ಕೃಷಿ ಮಾಹಿತಿಯ ಸಂಪೂರ್ಣ ಚಿತ್ರ",
    buy: "🛒 ಬೆಳೆ ಖರೀದಿ",
    sell: "💰 ಬೆಳೆ ಮಾರಾಟ",
    prices: "📈 ನೇರ ಬೆಳೆ ಬೆಲೆಗಳು (₹/ಕ್ವಿಂಟಲ್)",
    noPrices: "ಬೆಲೆ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ",
    products: "🛒 ಲಭ್ಯವಿರುವ ಉತ್ಪನ್ನಗಳು",
    noProducts: "ಯಾವುದೇ ಉತ್ಪನ್ನಗಳು ಲಭ್ಯವಿಲ್ಲ",
    viewAll: "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    trends: "📊 ಮಾರುಕಟ್ಟೆ ಪ್ರವೃತ್ತಿಗಳು",
    trendsDesc: "ಇತ್ತೀಚಿನ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಪ್ರವೃತ್ತಿಗಳನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ.",
    viewTrends: "ಪ್ರವೃತ್ತಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    table: {
      product: "ಉತ್ಪನ್ನ",
      type: "ಪ್ರಕಾರ",
      price: "ಬೆಲೆ (₹/ಕ್ವಿಂಟಲ್)",
      qty: "ಲಭ್ಯ ಪ್ರಮಾಣ",
      seller: "ಮಾರಾಟಗಾರ",
      unknown: "ಅಜ್ಞಾತ"
    }
  },
  hi: {
    title: "🌱 फार्म2यू डैशबोर्ड",
    subtitle: "आपकी कृषि जानकारी एक नज़र में",
    buy: "🛒 फसल खरीदें",
    sell: "💰 फसल बेचें",
    prices: "📈 लाइव फसल कीमतें (₹/क्विंटल)",
    noPrices: "कोई मूल्य डेटा उपलब्ध नहीं",
    products: "🛒 उपलब्ध उत्पाद",
    noProducts: "कोई उत्पाद उपलब्ध नहीं",
    viewAll: "सभी उत्पाद देखें और खरीदें",
    trends: "📊 बाजार रुझान",
    trendsDesc: "नवीनतम कृषि बाजार रुझानों से अपडेट रहें।",
    viewTrends: "रुझान देखें",
    table: {
      product: "उत्पाद",
      type: "प्रकार",
      price: "कीमत (₹/क्विंटल)",
      qty: "उपलब्ध मात्रा",
      seller: "विक्रेता",
      unknown: "अज्ञात"
    }
  }
};

const t = texts[language];

  // Default cities for weather cards
  const cities = [
    "Hubli-Dharwad, Karnataka",
    "Bengaluru, Karnataka",
    "Mumbai, Maharashtra",
    "Delhi, Delhi",
    "Kolkata, West Bengal",
  ];

  // Fetch crop prices from backend
  const fetchPrices = async () => {
    setLoadingPrices(true);
    try {
      const res = await fetch("http://localhost:5000/api/crop/prices");
      const data = await res.json();
      setPrices(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching prices:", err);
      setPrices([]);
    } finally {
      setLoadingPrices(false);
    }
  };

  // Fetch products from backend
  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  // Fetch initially and auto-refresh prices every 10 seconds
  useEffect(() => {
    fetchPrices();
    fetchProducts();

    const interval = setInterval(fetchPrices, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, []);

  // Prepare chart data safely
  const priceData = Array.isArray(prices)
    ? prices.slice(0, 5).map(item => ({
        crop: item.crop || "Unknown",
        price: typeof item.price === "number" ? item.price : 0
      }))
    : [];

  return (
    <div className="dashboard-container py-4">
      <Container fluid>
        {/* Dashboard Header */}
        <div className="dashboard-header text-center mb-5">
         <h2>{t.title}</h2>
<p className="text-muted">{t.subtitle}</p>

        </div>

        {/* Navigation Buttons */}
        <Row className="mb-4 justify-content-center">
          <Col xs="auto">
            <Button variant="success" size="lg" className="me-3" onClick={() => navigate("/buy")}>
              {t.buy}
            </Button>
          </Col>
          <Col xs="auto">
            <Button variant="primary" size="lg" onClick={() => navigate("/sell")}>
              {t.sell}
            </Button>
          </Col>
        </Row>

        {/* Crop Prices & Weather */}
        <Row className="g-4">
          {/* Crop Prices Chart */}
          <Col lg={6} md={12}>
            <Card className="eco-card h-100 shadow-sm">
              <Card.Body>
                <h5 className="mb-3">{t.prices}</h5>
                {loadingPrices ? (
                  <div className="d-flex justify-content-center py-5">
                    <Spinner animation="border" />
                  </div>
                ) : priceData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={priceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0f2f1" />
                      <XAxis dataKey="crop" tick={{ fill: "#1b5e20" }} />
                      <YAxis tick={{ fill: "#1b5e20" }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#f0f8f0",
                          border: "1px solid #4caf50",
                          borderRadius: "10px",
                        }}
                      />
                      <Bar dataKey="price" fill="#4caf50" radius={[5, 5, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-center py-4">{t.noPrices}</p>
                )}
              </Card.Body>
            </Card>
          </Col>

          {/* Weather Cards */}
          <Col lg={6} md={12}>
            <div className="weather-scroll-container">
              {cities.map(city => (
                <div className="weather-card-wrapper" key={city}>
                  <WeatherCard city={city} />
                </div>
              ))}
            </div>
          </Col>
        </Row>

        {/* Available Products */}
        <Row className="g-4 mt-4">
          <Col lg={12}>
            <Card className="eco-card shadow-sm">
              <Card.Body>
                <h5>{t.products}</h5>
                {loadingProducts ? (
                  <div className="d-flex justify-content-center py-5">
                    <Spinner animation="border" />
                  </div>
                ) : products.length > 0 ? (
                  <Table striped bordered hover responsive className="eco-table mt-3">
                    <thead>
                      <tr>
                      <th>{t.table.product}</th>
                      <th>{t.table.type}</th>
                      <th>{t.table.price}</th>
                      <th>{t.table.qty}</th>
                      <th>{t.table.seller}</th>

                      </tr>
                    </thead>
                    <tbody>
                      {products.slice(0, 5).map(product => (
                        <tr key={product._id}>
                          <td>{product.name}</td>
                          <td>{product.type}</td>
                          <td>₹{product.price}</td>
                          <td>{product.quantity} qt</td>
                          <td>{product.seller?.name || t.table.unknown}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                ) : (
                  <p className="text-center py-4">No products available</p>
                )}
                <div className="text-center mt-3">
                  <Button variant="success" onClick={() => navigate("/buy")}>
                    {t.viewAll}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Market Trends */}
        <Row className="g-4 mt-4">
          <Col md={12}>
            <Card className="eco-card shadow-sm">
              <Card.Body className="text-center">
                <h5>{t.marketTrends}</h5>
                <p className="text-muted">
                  Stay updated with the latest agricultural market trends and forecasts.
                </p>
                <Button
                  variant="outline-primary"
                  onClick={() => window.open("https://agmarknet.gov.in", "_blank")}
                >
                  View Trends
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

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

      </Container>
    </div>
  );
}

export default Dashboard;
