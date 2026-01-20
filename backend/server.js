import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import orderRoutes from "./routes/orderRoutes.js";
import cropPricesRoute from "./routes/cropPrices.js";

// Load environment variables
dotenv.config();

// Environment variables
const JWT_SECRET = process.env.JWT_SECRET || "fallback_jwt_secret_change_in_production";
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/farm2you";
const PORT = process.env.PORT || 5000;

console.log("🔧 Starting backend server...");
console.log(`📡 Port: ${PORT}`);
console.log(`🗄️  MongoDB URI: ${MONGO_URI ? "Set" : "Using default"}`);

// Imports
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import dashboardRoute from "./routes/Dashboard.js";
import pricesRoute from "./routes/prices.js";
import productRoutes from "./routes/products.js";
import aiRoute from "./routes/ai.js"; // Updated AI route import
import cartRoutes from "./routes/cartRoutes.js";

// __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// App initialization
const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files (images, etc.)
app.use('/images', express.static(path.join(__dirname, '../farm2you/public/images')));

// CORS configuration
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Health check route
app.get("/", (req, res) => {
  res.json({
    status: "✅ Backend is running fine",
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

// Connect to database
connectDB().catch(err => {
  console.error("❌ Database connection failed, but server will continue:", err.message);
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/prices", pricesRoute);
app.use("/api/products", productRoutes);

// AI route (explicit)
app.use("/api/ai", aiRoute);

// Cart routes
app.use("/api/cart", cartRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server successfully started on port ${PORT}`);
  console.log(`🌐 Frontend should connect to: http://localhost:${PORT}`);
}).on('error', (err) => {
  console.error(`❌ Failed to start server on port ${PORT}:`, err.message);
  process.exit(1);
});

// Forgot password
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded ✅" : "Missing ❌");

//Order Routes
app.use("/api/orders", orderRoutes);

//Crop Prices Routes
app.use("/api/crop/prices", cropPricesRoute);

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

