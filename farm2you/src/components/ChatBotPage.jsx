import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Card, Form, Button, Spinner } from "react-bootstrap";
import "./styles/ChatBotPage.css";

/* ===== TRANSLATIONS ===== */
const translations = {
  en: {
    title: "🌱 Farm2You AI Assistant",
    subtitle: "Ask farming queries (English)",
    start: "Start the conversation 👇",
    placeholder: "Type your message...",
    send: "Send",
    clear: "Clear History",
    error: "❗ Sorry, something went wrong!"
  },
  ka: {
    title: "🌱 Farm2You AI ಸಹಾಯಕ",
    subtitle: "ಕೃಷಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ (ಕನ್ನಡ)",
    start: "ಸಂಭಾಷಣೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ 👇",
    placeholder: "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ...",
    send: "ಕಳುಹಿಸಿ",
    clear: "ಇತಿಹಾಸ ತೆರವುಗೊಳಿಸಿ",
    error: "❗ ಕ್ಷಮಿಸಿ, ಏನೋ ತಪ್ಪಾಗಿದೆ!"
  },
  hi: {
    title: "🌱 Farm2You AI सहायक",
    subtitle: "कृषि से जुड़े प्रश्न पूछें (हिंदी)",
    start: "बातचीत शुरू करें 👇",
    placeholder: "अपना संदेश लिखें...",
    send: "भेजें",
    clear: "इतिहास साफ़ करें",
    error: "❗ माफ़ कीजिए, कुछ गलत हो गया!"
  }
};

const ChatBotPage = ({ darkMode }) => {
  const [language, setLanguage] = useState("en"); // PAGE ONLY
  const t = translations[language];

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  /* ===== LOAD CHAT HISTORY ===== */
  useEffect(() => {
    const savedMessages = JSON.parse(localStorage.getItem("chatHistory")) || [];
    setMessages(savedMessages);
  }, []);

  /* ===== AUTO SCROLL ===== */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ===== SAVE CHAT ===== */
  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(messages));
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input, time: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          history: messages,
          language
        }),
      });

      const data = await res.json();

      const aiMessage = {
        sender: "ai",
        text: data.reply,
        time: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        { sender: "ai", text: t.error, time: new Date() }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  const clearHistory = () => {
    setMessages([]);
    localStorage.removeItem("chatHistory");
  };

  const formatTime = (date) =>
    `${new Date(date).getHours()}:${new Date(date)
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

  return (
    <div className={`chatbot-page ${darkMode ? "dark-mode" : "light-mode"}`}>
      <Container fluid className="p-4">
        <Row className="justify-content-center">
          <Col lg={8} md={10}>
            <Card className="chatbot-card shadow-lg">

              {/* ===== HEADER ===== */}
              <Card.Header className="chatbot-header d-flex justify-content-between align-items-center">
                <div>
                  <h4>{t.title}</h4>
                  <p className="text-muted">{t.subtitle}</p>
                </div>

                <div className="d-flex align-items-center gap-3">
                  {/* Compact Language Toggle */}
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

                  <Button variant="danger" size="sm" onClick={clearHistory}>
                    {t.clear}
                  </Button>
                </div>
              </Card.Header>

              {/* ===== BODY ===== */}
              <Card.Body className="chatbot-body">
                {messages.length === 0 && (
                  <p className="text-center text-muted mt-5">{t.start}</p>
                )}

                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`message-row ${
                      msg.sender === "user" ? "user-message" : "ai-message"
                    }`}
                  >
                    <div className="message-text">{msg.text}</div>
                    <div className="message-time">{formatTime(msg.time)}</div>
                  </div>
                ))}

                <div ref={chatEndRef}></div>

                {loading && (
                  <div className="text-center mt-2">
                    <Spinner animation="border" size="sm" />
                  </div>
                )}
              </Card.Body>

              {/* ===== FOOTER ===== */}
              <Card.Footer className="chatbot-footer d-flex">
                <Form.Control
                  type="text"
                  placeholder={t.placeholder}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                />
                <Button variant="success" onClick={handleSend} className="ms-2">
                  {t.send}
                </Button>
              </Card.Footer>

            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ChatBotPage;
