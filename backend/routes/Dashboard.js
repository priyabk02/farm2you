import express from "express";
import axios from "axios";

const router = express.Router();

// Your API Key from data.gov.in
const API_KEY = "579b464db66ec23bdd0000019d3f406ad1da45307e55400eb2599b97";

router.get("/", async (req, res) => {
  try {
    // API URL for Karnataka crop prices (Agmarknet)
    const url = `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=${API_KEY}&format=json&filters[state]="Karnataka"&limit=10`;

    const response = await axios.get(url);
    const records = response.data.records;

    // Transform to match frontend chart keys
    const formatted = records.map((item) => ({
      crop: item.commodity,
      price: parseFloat(item.modal_price),
    }));

    res.json(formatted);
  } catch (error) {
    console.error("Error fetching crop prices:", error.message);
    res.status(500).json({ message: "Failed to fetch crop prices" });
  }
});

export default router;
