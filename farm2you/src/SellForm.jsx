import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./components/styles/AuthPages.css";

function SellForm() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [language, setLanguage] = useState("en"); // page-level language
  const [pop, setPop] = useState(false); // animation state
  const navigate = useNavigate();

  // Translation texts
  const texts = {
    en: {
      title: "Sell Your Crops",
      subtitle: "List your fresh produce and connect with buyers across the region",
      productName: "🌾 Product Name *",
      productNamePlaceholder: "e.g., Wheat, Rice, Maize",
      productType: "🏷️ Product Type *",
      productTypePlaceholder: "e.g., Grain, Vegetable, Fruit",
      quantity: "📦 Quantity (Quintals) *",
      quantityPlaceholder: "Enter quantity",
      price: "💰 Price per Quintal (₹) *",
      pricePlaceholder: "Enter price",
      details: "📝 Additional Details",
      detailsPlaceholder: "Describe your product's quality, harvest date, organic certification, etc.",
      listBtn: "🌱 List for Sale",
      backBtn: "📊 Back to Dashboard",
      listing: "Listing..."
    },
    ka: {
      title: "ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ಮಾರಾಟ ಮಾಡಿರಿ",
      subtitle: "ತಾಜಾ ಉತ್ಪನ್ನಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿ ಮತ್ತು ಖರೀದಿದಾರರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ",
      productName: "🌾 ಉತ್ಪನ್ನದ ಹೆಸರು *",
      productNamePlaceholder: "ಉದಾಹರಣೆ: ಗೋಧಿ, ಅಕ್ಕಿ, ಜೋಳ",
      productType: "🏷️ ಉತ್ಪನ್ನದ ಪ್ರಕಾರ *",
      productTypePlaceholder: "ಉದಾಹರಣೆ: ಧಾನ್ಯ, ತರಕಾರಿ, ಹಣ್ಣು",
      quantity: "📦 ಪ್ರಮಾಣ (ಕ್ವಿಂಟಲ್) *",
      quantityPlaceholder: "ಪ್ರಮಾಣ ನಮೂದಿಸಿ",
      price: "💰 ಪ್ರತಿ ಕ್ವಿಂಟಲ್ ದರ (₹) *",
      pricePlaceholder: "ದರ ನಮೂದಿಸಿ",
      details: "📝 ಹೆಚ್ಚುವರಿ ವಿವರಗಳು",
      detailsPlaceholder: "ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಗುಣಮಟ್ಟ, ಹಣ್ಣಿನ ದಿನಾಂಕ, ಸಸ್ಯರಕ್ಷಣಾ ಪ್ರಮಾಣಪತ್ರವನ್ನು ವಿವರಿಸಿ",
      listBtn: "🌱 ಮಾರಾಟಕ್ಕೆ ಪಟ್ಟಿ ಮಾಡಿ",
      backBtn: "📊 ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      listing: "ಪಟ್ಟಿ ಮಾಡಲಾಗುತ್ತಿದೆ..."
    },
    hi: {
      title: "अपनी फसलें बेचें",
      subtitle: "अपने ताज़ा उत्पादों को सूचीबद्ध करें और खरीदारों से जुड़ें",
      productName: "🌾 उत्पाद का नाम *",
      productNamePlaceholder: "उदा., गेहूं, चावल, मक्का",
      productType: "🏷️ उत्पाद का प्रकार *",
      productTypePlaceholder: "उदा., अनाज, सब्ज़ी, फल",
      quantity: "📦 मात्रा (क्विंटल) *",
      quantityPlaceholder: "मात्रा दर्ज करें",
      price: "💰 प्रति क्विंटल मूल्य (₹) *",
      pricePlaceholder: "मूल्य दर्ज करें",
      details: "📝 अतिरिक्त विवरण",
      detailsPlaceholder: "अपने उत्पाद की गुणवत्ता, कटाई तिथि, ऑर्गेनिक प्रमाणन आदि बताएं",
      listBtn: "🌱 बिक्री के लिए सूचीबद्ध करें",
      backBtn: "📊 डैशबोर्ड पर वापस जाएं",
      listing: "सूची बनाई जा रही है..."
    }
  };

  const t = texts[language];

  const handleSell = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !type || !quantity || !price) {
      setError("Please fill in all required fields");
      return;
    }

    if (quantity <= 0 || price <= 0) {
      setError("Quantity and price must be greater than 0");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/products/add", {
        name,
        type,
        price: parseFloat(price),
        quantity: parseFloat(quantity),
        details,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSuccess("Product added successfully!");
      setName("");
      setType("");
      setQuantity("");
      setPrice("");
      setDetails("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // handle language change with pop animation
  const handleLanguageSwitch = () => {
    setPop(true);
    setLanguage(language === "en" ? "ka" : language === "ka" ? "hi" : "en");
    setTimeout(() => setPop(false), 200); // pop effect duration
  };

  return (
    <div className="auth-page">
      <Container>
        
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

        <Row className="justify-content-center">
          <Col lg={8} md={10}>
            <Card className="auth-card sell-card">
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <div className="sell-icon">🌾</div>
                  <h3 className="sell-title">{t.title}</h3>
                  <p className="sell-subtitle">{t.subtitle}</p>
                </div>

                {error && <Alert variant="danger" className="eco-alert">{error}</Alert>}
                {success && <Alert variant="success" className="eco-alert">{success}</Alert>}

                <Form onSubmit={handleSell}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="form-label-custom">{t.productName}</Form.Label>
                        <Form.Control
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t.productNamePlaceholder}
                          required
                          className="eco-input"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="form-label-custom">{t.productType}</Form.Label>
                        <Form.Control
                          type="text"
                          value={type}
                          onChange={(e) => setType(e.target.value)}
                          placeholder={t.productTypePlaceholder}
                          required
                          className="eco-input"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="form-label-custom">{t.quantity}</Form.Label>
                        <Form.Control
                          type="number"
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          placeholder={t.quantityPlaceholder}
                          min="0.1"
                          step="0.1"
                          required
                          className="eco-input"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="form-label-custom">{t.price}</Form.Label>
                        <Form.Control
                          type="number"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          placeholder={t.pricePlaceholder}
                          min="0.01"
                          step="0.01"
                          required
                          className="eco-input"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-4">
                    <Form.Label className="form-label-custom">{t.details}</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={t.detailsPlaceholder}
                      className="eco-textarea"
                    />
                  </Form.Group>

                  <div className="d-flex gap-3 mt-4">
                    <Button
                      type="submit"
                      variant="success"
                      disabled={loading}
                      className="flex-fill eco-btn-primary"
                    >
                      {loading ? (
                        <>
                          <Spinner size="sm" className="me-2" />
                          {t.listing}
                        </>
                      ) : (
                        t.listBtn
                      )}
                    </Button>
                    <Button
                      variant="outline-secondary"
                      onClick={() => navigate("/dashboard")}
                      className="flex-fill eco-btn-secondary"
                    >
                      {t.backBtn}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default SellForm;
