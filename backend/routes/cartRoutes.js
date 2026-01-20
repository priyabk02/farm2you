import express from "express";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/* =========================================================
   📍 Get user's cart
========================================================= */
router.get("/:userId", authMiddleware, async (req, res) => {
  try {
    const { userId } = req.params;
    const cart = await Cart.findOne({ customerId: userId }).populate("items.productId");

    if (!cart) {
      return res.json({ items: [], totalAmount: 0 });
    }

    return res.json(cart);
  } catch (err) {
    console.error("Get cart error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

/* =========================================================
   📍 Add item to cart
========================================================= */
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const customerId = req.user.id;

    if (!productId) {
      return res.status(400).json({ success: false, message: "Product ID required" });
    }

    let cart = await Cart.findOne({ customerId });

    if (!cart) {
      cart = new Cart({ customerId, items: [] });
    }

    // Check if product already in cart
    const existingItem = cart.items.find(item => item.productId.toString() === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      // Add new item (you'll need to fetch product details)
      const Product = (await import("../models/Product.js")).default;
      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({ success: false, message: "Product not found" });
      }

      // Fetch farmer details
      const farmer = await User.findById(product.seller);
      if (!farmer) {
        return res.status(404).json({ success: false, message: "Farmer not found" });
      }

      cart.items.push({
        productId,
        productName: product.name,
        quantity,
        price: product.price,
        farmerId: product.seller,
        farmerName: farmer.name,
        farmerAddress: farmer.address || {}
      });
    }

    cart.recalculateTotal();
    await cart.save();

    return res.json({
      success: true,
      message: "Item added to cart",
      cart
    });

  } catch (err) {
    console.error("Add to cart error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

/* =========================================================
   📍 Update cart item quantity
========================================================= */
router.put("/update/:productId", authMiddleware, async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;
    const customerId = req.user.id;

    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      await Cart.updateOne(
        { customerId },
        { $pull: { items: { productId } } }
      );
    } else {
      await Cart.updateOne(
        { customerId, "items.productId": productId },
        { $set: { "items.$.quantity": quantity } }
      );
    }

    // Recalculate total
    const cart = await Cart.findOne({ customerId });
    if (cart) {
      cart.recalculateTotal();
      await cart.save();
    }

    return res.json({
      success: true,
      message: "Cart updated successfully"
    });

  } catch (err) {
    console.error("Update cart error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

/* =========================================================
   📍 Remove item from cart
========================================================= */
router.delete("/remove/:productId", authMiddleware, async (req, res) => {
  try {
    const { productId } = req.params;
    const customerId = req.user.id;

    await Cart.updateOne(
      { customerId },
      { $pull: { items: { productId } } }
    );

    // Recalculate total
    const cart = await Cart.findOne({ customerId });
    if (cart) {
      cart.recalculateTotal();
      await cart.save();
    }

    return res.json({
      success: true,
      message: "Item removed from cart"
    });

  } catch (err) {
    console.error("Remove from cart error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

/* =========================================================
   📍 Update cart address
========================================================= */
router.put("/update-address", authMiddleware, async (req, res) => {
  try {
    const { customerAddress } = req.body;
    const customerId = req.user.id;

    if (!customerAddress || !customerAddress.fullName) {
      return res.status(400).json({ success: false, message: "Valid address required" });
    }

    const cart = await Cart.findOne({ customerId });
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    cart.customerAddress = customerAddress;
    await cart.save();

    return res.json({
      success: true,
      message: "Address updated successfully",
      cart
    });

  } catch (err) {
    console.error("Update address error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

/* =========================================================
   📍 Checkout cart
========================================================= */
router.post("/checkout", authMiddleware, async (req, res) => {
  try {
    const customerId = req.user.id;
    const { deliveryDate } = req.body;

    if (!deliveryDate) {
      return res.status(400).json({ success: false, message: "Delivery date is required" });
    }

    // Find cart by customerId
    const cart = await Cart.findOne({ customerId }).populate("items.productId");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }

    // Ensure customerAddress exists in cart
    if (!cart.customerAddress || !cart.customerAddress.fullName) {
      return res.status(400).json({ success: false, message: "Delivery address required" });
    }

    const customer = await User.findById(customerId);
    if (!customer) {
      return res.status(400).json({ success: false, message: "Customer not found" });
    }

    const orders = [];

    for (const item of cart.items) {
      if (!item.productId || !item.farmerId) continue; // Skip invalid items

      const farmer = await User.findById(item.farmerId);
      if (!farmer) continue;

      // Create Order documents for cart items
      const order = await Order.create({
        userId: customerId,
        productId: item.productId._id,
        productName: item.productName,
        quantity: item.quantity,
        price: item.price,
        amount: item.quantity * item.price,
        customerId,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        customerAddress: cart.customerAddress, // Copy customerAddress into Order
        farmerId: item.farmerId,
        farmerName: farmer.name,
        farmerEmail: farmer.email,
        farmerPhone: farmer.phone,
        farmerAddress: farmer.address, // Copy farmerAddress into Order
        deliveryDate: new Date(deliveryDate),
        status: "confirmed",
      });

      // Reduce Product.quantity
      await Product.findByIdAndUpdate(item.productId._id, {
        $inc: { quantity: -item.quantity },
      });

      // Check if product quantity <= 0 and delete if so
      const updatedProduct = await Product.findById(item.productId._id);
      if (updatedProduct && updatedProduct.quantity <= 0) {
        await Product.findByIdAndDelete(item.productId._id);
      }

      orders.push(order);
    }

    if (orders.length === 0) {
      return res.status(400).json({ success: false, message: "No valid items to checkout" });
    }

    // Clear cart after successful checkout
    await Cart.findOneAndDelete({ customerId });

    return res.json({
      success: true,
      message: "Checkout successful",
      orders
    });

  } catch (err) {
    console.error("Checkout error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

export default router;
