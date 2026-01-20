// src/components/AIChat.jsx
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const AIChat = () => {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]); // { sender: "user"|"ai", text: "" }
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const language = "en"; // or dynamically set "hi"/"kn"

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, loading]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = message.trim();
    setChatHistory(prev => [...prev, { sender: "user", text: userMessage }]);
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("/api/ai/chat", {
        message: userMessage,
        history: chatHistory,
        language
      });

      const aiReply = res.data.reply || "❌ Failed to get response. Try again later.";
      setChatHistory(prev => [...prev, { sender: "ai", text: aiReply }]);
    } catch (err) {
      console.error("API error:", err);
      setChatHistory(prev => [...prev, { sender: "ai", text: "❌ Failed to get response. Try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      maxWidth: "700px",
      margin: "20px auto",
      fontFamily: "'Poppins', sans-serif",
      display: "flex",
      flexDirection: "column",
      gap: "10px"
    }}>
      <h2 style={{ textAlign: "center", color: "#2c7a7b", marginBottom: "10px" }}>
        Farm2You AI Assistant 🌾
      </h2>

      <div style={{
        border: "2px solid #2c7a7b",
        borderRadius: "16px",
        padding: "16px",
        minHeight: "400px",
        maxHeight: "500px",
        overflowY: "auto",
        background: "linear-gradient(to bottom, #f0fff4, #e6fffa)"
      }}>
        {chatHistory.length === 0 && !loading && (
          <p style={{ color: "#888", textAlign: "center" }}>
            Ask me about crops, fertilizers, irrigation, pests & modern techniques...
          </p>
        )}

        {chatHistory.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
              marginBottom: "10px"
            }}
          >
            <div style={{
              maxWidth: "80%",
              padding: "12px 16px",
              borderRadius: "20px",
              background: msg.sender === "user" ? "#2c7a7b" : "#e0f7f6",
              color: msg.sender === "user" ? "#fff" : "#000",
              whiteSpace: "pre-wrap",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              fontSize: "15px",
              lineHeight: "1.5"
            }}>
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <p style={{ textAlign: "center", color: "#2c7a7b", fontStyle: "italic" }}>
            AI is typing...
          </p>
        )}

        <div ref={messagesEndRef}></div>
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type your question here..."
          style={{
            flex: 1,
            borderRadius: "16px",
            padding: "12px",
            fontSize: "16px",
            resize: "vertical",
            minHeight: "50px",
            border: "2px solid #2c7a7b",
            outline: "none"
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading}
          style={{
            padding: "0 20px",
            borderRadius: "16px",
            backgroundColor: "#2c7a7b",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "16px",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "all 0.2s ease-in-out"
          }}
        >
          {loading ? "Sending..." : "Ask AI"}
        </button>
      </div>
    </div>
  );
};

export default AIChat;
