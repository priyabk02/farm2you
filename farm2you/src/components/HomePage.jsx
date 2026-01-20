import React, { useEffect, useMemo, useState } from "react";
import {
  Container,
  Button,
  Carousel,
  Row,
  Col,
  Card
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import ParticlesBackground from "./ParticlesBackground";
import CounterBox from "./CounterBox";
import { initScrollReveal } from "./ScrollAnimation";
import "./styles/HomePage.css";
import "./styles/Particles.css";
import "./styles/CounterBox.css";

function HomePage() {
  const [darkMode] = useState(false);
  const [language,setLanguage] = useState("en");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const navigate = useNavigate();

  const texts = useMemo(
    () => ({
      en: {
        hero: [
          { title: "Fresh Harvests", subtitle: "Bringing farms closer with sustainable practices" },
          { title: "Healthy Crops", subtitle: "Better yields with eco-friendly techniques" },
          { title: "Sustainable Future", subtitle: "Join the green revolution in agriculture" },
        ],
        quotes: [
          "Farming is the backbone of our nation 🌾",
          "Healthy soil, healthy life 🌱",
          "Grow food, grow future 🌍",
          "Sow today, reap tomorrow 🌿",
        ],
        features: [
          { title: "Crop Prices", text: "Interactive crop price chart.", icon: "📊" },
          { title: "Marketplace", text: "Buy & sell crops easily.", icon: "🛒" },
          { title: "Sustainable Farming", text: "Learn eco-friendly practices.", icon: "🌱" },
        ],
        stats: [
          { label: "Farmers Connected", value: 48200, suffix: "+" },
          { label: "Crop Listings", value: 3750, suffix: "+" },
          { label: "Successful Trades", value: 27900, suffix: "+" },
          { label: "Markets Linked", value: 510, suffix: "+" },
        ],
        darkMode: "☀ Light Mode",
        lightMode: "🌙 Dark Mode",
        langName: "🌐 English"
      },
      ka: {
        hero: [
          { title: "ತುಸು ತಾಜಾ ಬೆಳೆಗಳು", subtitle: "ಸಂಸ್ಥಾನದ ಹಸಿರು ಕ್ರಾಂತಿಯನ್ನು ಹತ್ತಿರಗೆ ತರುವ ಕೃಷಿ" },
          { title: "ಆರೋಗ್ಯಕರ ಬೆಳೆಗಳು", subtitle: "ಪರಿಸರ ಸ್ನೇಹಿ ತಂತ್ರಜ್ಞಾನಗಳ ಮೂಲಕ ಉತ್ತಮ ಉತ್ಪಾದನೆ" },
          { title: "ಸತತ ಭವಿಷ್ಯ", subtitle: "ಕೃಷಿಯಲ್ಲಿ ಹಸಿರು ಕ್ರಾಂತಿಗೆ ಸೇರಿ" },
        ],
        quotes: [
          "ಕೃಷಿ ನಮ್ಮ ದೇಶದ ಬೆನ್ನೆಲುಬು 🌾",
          "ಆರೋಗ್ಯಕರ ಮಣ್ಣು, ಆರೈಕೆಯ ಜೀವ 🌱",
          "ಅನ್ನ ಬೆಳೆ, ಭವಿಷ್ಯ ಬೆಳೆ 🌍",
          "ಇಂದು ಬಿತ್ತಿದರೆ ನಾಳೆ ಬೆಳೆ 🌿",
        ],
        features: [
          { title: "ಬೆಳೆ ಬೆಲೆಗಳು", text: "ಸಂಬಂಧಿತ ಬೆಳೆ ಬೆಲೆ ಚಾರ್ಟ್.", icon: "📊" },
          { title: "ಮಾರ್ಕೆಟ್", text: "ಬೆಳೆ ಖರೀದಿ ಮತ್ತು ಮಾರಾಟ ಸುಲಭ.", icon: "🛒" },
          { title: "ಸತತ ಕೃಷಿ", text: "ಪರಿಸರ ಸ್ನೇಹಿ ಕೃಷಿ ವಿಧಾನಗಳು.", icon: "🌱" },
        ],
        stats: [
          { label: "ಸಂಪರ್ಕಿಸಿದ ರೈತರು", value: 48200, suffix: "+" },
          { label: "ಬೆಳೆ ಪಟ್ಟಿ", value: 3750, suffix: "+" },
          { label: "ಯಶಸ್ವಿ ವ್ಯವಹಾರಗಳು", value: 27900, suffix: "+" },
          { label: "ಸಂಪರ್ಕಿಸಿದ ಮಾರುಕಟ್ಟೆಗಳು", value: 510, suffix: "+" },
        ],
        darkMode: "☀ ಲೈಟ್ ಮೋಡ್",
        lightMode: "🌙 ಡಾರ್ಕ್ ಮೋಡ್",
        langName: "🌐 ಕನ್ನಡ"
      },
      hi: {
        hero: [
          { title: "ताज़ी फसलें", subtitle: "सस्टेनेबल खेती के साथ खेतों को करीब लाना" },
          { title: "स्वस्थ फ़सलें", subtitle: "ईको-फ्रेंडली तकनीकों से बेहतर उत्पादन" },
          { title: "सतत भविष्य", subtitle: "कृषि में हरित क्रांति से जुड़ें" },
        ],
        quotes: [
          "किसान हमारे देश की रीढ़ हैं 🌾",
          "स्वस्थ मिट्टी, स्वस्थ जीवन 🌱",
          "अन्न उगाओ, भविष्य बनाओ 🌍",
          "आज बोओ, कल पाओ 🌿",
        ],
        features: [
          { title: "फसल कीमतें", text: "इंटरैक्टिव फसल मूल्य चार्ट.", icon: "📊" },
          { title: "मार्केटप्लेस", text: "आसानी से खरीदें और बेचें.", icon: "🛒" },
          { title: "सस्टेनेबल खेती", text: "पर्यावरण-अनुकूल तकनीकें सीखें.", icon: "🌱" },
        ],
        stats: [
          { label: "जुड़े किसान", value: 48200, suffix: "+" },
          { label: "फसल लिस्टिंग", value: 3750, suffix: "+" },
          { label: "सफल ट्रेड्स", value: 27900, suffix: "+" },
          { label: "जुड़ी मार्केट्स", value: 510, suffix: "+" },
        ],
        darkMode: "☀ लाइट मोड",
        lightMode: "🌙 डार्क मोड",
        langName: "🌐 हिंदी"
      },
    }),
    []
  );

  const langTexts = texts[language];

  useEffect(() => {
    const interval = setInterval(
      () => setQuoteIndex((p) => (p + 1) % langTexts.quotes.length),
      5000
    );
    return () => clearInterval(interval);
  }, [langTexts.quotes.length]);

  useEffect(() => initScrollReveal(document), []);

  const heroImages = [
    `${process.env.PUBLIC_URL}/images/OIP.jpg`,
    `${process.env.PUBLIC_URL}/images/OIP (3).jpg`,
    `${process.env.PUBLIC_URL}/images/leaf-pattern.png`,
  ];

  return (
    <div className={`homepage-page ${darkMode ? "dark-mode" : ""}`} style={{ position: "relative" }}>
      <ParticlesBackground count={1} />


      <main className="main-content">
        {/* HERO SECTION */}
        <section className="hero-section reveal">
          <Container fluid className="px-3">
            <Row className="align-items-center justify-content-center">
              <Col lg={8} className="mx-auto">
                <Carousel indicators={false} controls interval={6500}>
                  {heroImages.map((src, idx) => (
                    <Carousel.Item key={idx}>
                      <img className="d-block w-100 hero-img" src={src} alt={`hero-${idx}`} />
                      <Carousel.Caption className="carousel-caption">
                        <h1>{langTexts.hero[idx].title}</h1>
                        <p>{langTexts.hero[idx].subtitle}</p>
                      </Carousel.Caption>
                    </Carousel.Item>
                  ))}
                </Carousel>
              </Col>
            </Row>
          </Container>
        </section>

        {/* NEW CENTER CTA */}
        <section className="new-cta-section reveal">
          <Container>
            <div className="cta-card">
              <h1 className="cta-title">
                🌍 {language === "en" ? "Start Your Farming Journey Today" :
                     language === "ka" ? "ಇಂದು ನಿಮ್ಮ ಕೃಷಿ ಪಯಣ ಪ್ರಾರಂಭಿಸಿ" :
                     "आज ही अपनी खेती की यात्रा शुरू करें"}
              </h1>
              <p className="cta-desc">
                {language === "en" ? 
                  "Connect with crop markets, farmers and smart farming tools at your fingertips." :
                 language === "ka" ?
                  "ಬೆಳೆ ಮಾರುಕಟ್ಟೆ, ರೈತರು ಮತ್ತು ಸುಜ್ಞಾನ ಕೃಷಿ ಸಾಧನಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ." :
                  "फसल मार्केट, किसानों और स्मार्ट फ़ार्मिंग टूल्स से जुड़े।"}
              </p>
              <Button
                className="cta-btn"
                size="lg"
                onClick={() => navigate("/login")}
              >
                🚀 {language === "en" ? "Get Started" :
                     language === "ka" ? "ಪ್ರಾರಂಭಿಸಿ" :
                     "शुरू करें"}
              </Button>
            </div>
          </Container>
        </section>

        {/* STATS SECTION */}
        <section className="stats-section reveal">
          <Container>
            <Row className="justify-content-center text-center g-4">
              {langTexts.stats.map((s, i) => (
                <Col key={i} md={3}>
                  <CounterBox end={s.value} suffix={s.suffix} label={s.label} />
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        {/* QUOTES */}
        <section className="quotes-section reveal">
          <Container>
            <p className="quote-text text-center">💚 {langTexts.quotes[quoteIndex]}</p>
          </Container>
        </section>

        {/* FEATURES */}
        <section className="features-section reveal">
          <Container>
            <Row className="g-4">
              {langTexts.features.map((f, i) => (
                <Col lg={4} md={6} key={i}>
                  <Card className="feature-card">
                    <Card.Body>
                      <div className="feature-icon">{f.icon}</div>
                      <Card.Title>{f.title}</Card.Title>
                      <Card.Text>{f.text}</Card.Text>
                      <Button variant="outline-success" onClick={() => navigate("/dashboard")}>
                        Explore
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>
        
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




        {/* ===== PROFESSIONAL FARM INSIGHTS (Concise + Attractive) ===== */}
<section className="bottom-insights-section reveal">
  <Container className="text-center">
    <div className="insights-header">
      <div className="insights-icon">🌾</div>
      <h3>Why Farm2You?</h3>
      <p>Connecting farmers directly with consumers, providing real-time crop insights, and promoting sustainable farming.</p>
    </div>
    <Row className="justify-content-center mt-4 g-3">
      <Col md={3} sm={6} className="insight-box">
        <div className="box-icon">💰</div>
        <h5>Fair Prices</h5>
        <p>Transparent crop pricing for farmers & buyers.</p>
      </Col>
      <Col md={3} sm={6} className="insight-box">
        <div className="box-icon">🛠️</div>
        <h5>Smart Tools</h5>
        <p>Advanced farming tools & market data at your fingertips.</p>
      </Col>
      <Col md={3} sm={6} className="insight-box">
        <div className="box-icon">🌱</div>
        <h5>Sustainable</h5>
        <p>Eco-friendly practices for a greener tomorrow.</p>
      </Col>
    </Row>
    <Button
      className="btn explore-btn mt-4"
      variant="success"
      onClick={() => navigate("/login")}
    >
      Explore More
    </Button>
  </Container>
</section>



      </main>
    </div>
  );
}

export default HomePage;
