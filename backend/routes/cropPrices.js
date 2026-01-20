import express from "express";
const router = express.Router();

// Initial crop prices
let cropPrices = [
  { crop: "Wheat", price: 2400 },
  { crop: "Rice", price: 3100 },
  { crop: "Maize", price: 2200 },
  { crop: "Sugarcane", price: 3600 },
  { crop: "Bajra", price: 2000 },
  { crop: "Barley", price: 2500 },
  { crop: "Millet", price: 2100 },
  { crop: "Cotton", price: 4500 },
  { crop: "Tea", price: 6000 },
  { crop: "Coffee", price: 5500 }

];

// Function to simulate live price changes (±5%)
function updatePrices() {
  cropPrices = cropPrices.map(item => ({
    ...item,
    price: Math.round(item.price * (0.95 + Math.random() * 0.1))
  }));
}

// Update prices every 10 seconds
setInterval(updatePrices, 10000);

// GET /api/crop/prices
router.get("/", (req, res) => {
  res.json(cropPrices);
});

export default router;
