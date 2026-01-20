import express from "express";
import Product from "../models/Product.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Add a new product (Sell)
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { name, type, price, quantity, details } = req.body;

    if (!name || !type || !price || !quantity) {
      return res.status(400).json({ message: "All fields except details are required" });
    }

    if (price <= 0 || quantity <= 0) {
      return res.status(400).json({ message: "Price and quantity must be positive" });
    }

    const product = new Product({
      name,
      type,
      price,
      quantity,
      details,
      seller: req.user.id,
    });

    await product.save();
    res.status(201).json({ message: "Product added successfully", product });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get all available products (Buy)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({ status: "available" }).populate("seller", "name");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Purchase a product
router.post("/purchase", authMiddleware, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ message: "Product ID and quantity are required" });
    }

    if (quantity <= 0) {
      return res.status(400).json({ message: "Quantity must be positive" });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.status !== "available") {
      return res.status(400).json({ message: "Product is out of stock" });
    }

    if (product.quantity < quantity) {
      return res.status(400).json({ message: `Only ${product.quantity} units available` });
    }

    // Deduct quantity
    product.quantity -= quantity;

    // Mark as out of stock if quantity becomes 0
    if (product.quantity === 0) {
      product.status = "out_of_stock";
    }

    await product.save();

    res.json({
      message: "Purchase successful",
      product: {
        ...product.toObject(),
        remainingQuantity: product.quantity,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
