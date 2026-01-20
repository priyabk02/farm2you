import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

// POST /api/chat
router.post("/chat", async (req, res) => {
  const { message, history } = req.body;

  // Debug logs
  console.log("Frontend message:", message);
  console.log("History length:", history ? history.length : 0);
  console.log("API key loaded:", !!process.env.GROQ_API);

  if (!process.env.GROQ_API) {
    return res.status(500).json({ reply: "⚠️ API key is missing on server." });
  }

  if (!message || !message.trim()) {
    return res.status(400).json({ reply: "⚠️ Message cannot be empty." });
  }

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama3-70b-8192",
        messages: [
          {
            role: "system",
            content:
              "You are an Indian Agriculture Expert. Provide step-by-step solutions on crop diseases, fertilizers, soil management, irrigation, pest control, and cost-effective high-yield farming."
          },
          ...(history || []).map((m) => ({
            role: m.sender === "user" ? "user" : "assistant",
            content: m.text,
          })),
          { role: "user", content: message },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API}`,
          "Content-Type": "application/json",
        },
      }
    );

    const reply = response.data.choices[0]?.message?.content;

    if (!reply) {
      return res
        .status(500)
        .json({ reply: "⚠️ AI did not return any response. Try again." });
    }

    res.json({ reply });
  } catch (err) {
    console.error("Error calling Groq API:", err.message);
    res.status(500).json({
      reply:
        "⚠️ Server error while connecting to AI. Please try again later.",
    });
  }
});

export default router;
