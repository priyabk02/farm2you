import React, { useState } from "react";
import axios from "axios";
import "./ChatBot.css";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);

  const askBot = async () => {
    if (!question.trim()) return;

    const userMsg = { sender: "user", text: question };
    setMessages(prev => [...prev, userMsg]);
    setTyping(true);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: question,
        history: messages, // sending past messages for memory
      });

      const reply = res.data.reply;
      const botMsg = { sender: "bot", text: reply };

      setMessages(prev => [...prev, botMsg]);
    } catch {
      const botMsg = { sender: "bot", text: "⚠️ Server error. Try again later." };
      setMessages(prev => [...prev, botMsg]);
    }

    setTyping(false);
    setQuestion("");
  };

  return (
    <>
      {/* Floating button */}
      <div className="chat-icon" onClick={() => setOpen(!open)}>
        💬
      </div>

      {/* Chat window */}
      {open && (
        <div className="floating-chat">
          <h3>🌾 Farm2You AI Assistant</h3>

          <div className="messages-box">
            {messages.map((msg, i) => (
              <p key={i} className={msg.sender === "user" ? "user-msg" : "bot-msg"}>
                {msg.text}
              </p>
            ))}

            {typing && (
              <p className="bot-msg">
                ⏳ FarmBot is typing…
              </p>
            )}
          </div>

          <div className="input-row">
            <input
              type="text"
              value={question}
              placeholder="Ask about crops, fertilizers, diseases..."
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && askBot()}
            />
            <button onClick={askBot}>↗</button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
