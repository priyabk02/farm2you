import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

// OpenAI setup - lazy initialization
let client = null;
const getClient = () => {
  if (!client) {
    client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return client;
};

// -------- Structured fallback tips for when API fails --------
const fallbackCrops = [
  {
    crop: "Mustard",
    steps: [
      "Soil: Test pH (6.0-7.5), plow 2-3 times, level the field.",
      "Sowing: Mid-November, 30 cm row spacing.",
      "Irrigation: Water during dry spells, avoid waterlogging.",
      "Fertilizer: 25 kg urea + 30 kg DAP per acre.",
      "Pest control: Monitor aphids/caterpillars, use neem oil."
    ]
  },
  {
    crop: "Peas",
    steps: [
      "Soil: Well-drained, rich in organic matter.",
      "Sowing: Late November, 5-7 cm seed spacing.",
      "Irrigation: Water regularly, avoid excess.",
      "Fertilizer: 20 kg urea + 20 kg compost per acre.",
      "Pest control: Watch for leaf miners and aphids; introduce beneficial insects."
    ]
  },
  {
    crop: "Cabbage",
    steps: [
      "Soil: Rich organic soil, pH 6.0-6.5.",
      "Transplant: Seedlings 4-6 weeks old.",
      "Irrigation: Keep soil moist consistently.",
      "Fertilizer: Balanced NPK ~100 kg per acre.",
      "Pest control: Use floating row covers or neem pesticide."
    ]
  },
  {
    crop: "Garlic",
    steps: [
      "Soil: Well-draining, sunny beds with compost.",
      "Planting: Space cloves 10 cm apart.",
      "Irrigation: Water consistently, avoid waterlogging.",
      "Fertilizer: Apply compost or organic manure.",
      "Pest control: Check for onion thrips and rot; remove infected plants."
    ]
  }
];

const getRandomFallback = () => {
  const crop = fallbackCrops[Math.floor(Math.random() * fallbackCrops.length)];
  return `Winter Crop Guidance — **${crop.crop}**\n` + crop.steps.map((s, i) => `${i + 1}. ${s}`).join("\n");
};

// -------- Main chat route --------
router.post("/chat", async (req, res) => {
  const { message, history, language } = req.body;

  if (!message) return res.status(400).json({ reply: "❗ Message is required" });

  try {
    const chatHistory = history?.slice(-20) // keep more context
      .map(msg => `${msg.sender === "user" ? "Farmer" : "Assistant"}: ${msg.text}`)
      .join("\n") || "";

    const prompt = `
You are Farm2You AI — an expert Indian Agriculture Assistant.
Provide detailed, step-by-step guidance for farming, fertilizer, irrigation, pest control, soil, climate, cost-saving, and mid-budget techniques.

### Conversation History ###
${chatHistory}

### Farmer's Latest Question ###
${message}

### Instructions ###
- Give practical steps farmers can follow.
- Include bullet points.
- Include cost-effective and mid-budget options.
- Respond in ${language === "en" ? "English" : language === "hi" ? "Hindi" : language === "kn" ? "Kannada" : "English"}.
- Make the response dynamic, professional, and avoid repetition even if similar questions are asked.
`;

    const client = getClient();
    const completion = await client.responses.create({
      model: "gpt-4o-mini",
      input: prompt,
      max_output_tokens: 600
    });

    const reply = completion.output_text?.trim() || getRandomFallback();
    return res.json({ reply });

  } catch (err) {
    console.log("OpenAI API failed → Using fallback:", err.message);
    // Use structured fallback
    const reply = getRandomFallback();
    return res.json({ reply });
  }
});

export default router;
