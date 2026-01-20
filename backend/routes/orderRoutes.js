import express from "express";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import { sendOrderEmails } from "../utils/orderEmail.js";
import { sendOrderSMS } from "../utils/sendSMS.js";
import authMiddleware from "../middleware/authMiddleware.js";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

const router = express.Router();

/* ===========================
   PLACE ORDER
=========================== */
router.post("/place-order", authMiddleware, async (req, res) => {
  try {
    const { productName, productId, quantity, price, farmerId, customerAddress } = req.body;
    const userId = req.user.id;

    if (!customerAddress || !customerAddress.fullName) {
      return res.status(400).json({ success: false, message: "Delivery address required" });
    }

    const customer = await User.findById(userId);
    const farmer = await User.findById(farmerId);
    const product = await Product.findById(productId);

    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.quantity < quantity) return res.status(400).json({ message: "Insufficient product quantity" });

    // Decrease product stock
    await Product.findByIdAndUpdate(productId, { $inc: { quantity: -quantity } });

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 1);

    const newOrder = await Order.create({
      userId,
      productId,
      productName: productName || product.name,
      quantity: Number(quantity),
      price: Number(price || product.price),
      amount: Number(quantity) * Number(price || product.price),
      customerId: userId,
      customerName: customer.name,
      customerEmail: customer.email,
      customerPhone: customer.phone,
      customerAddress,
      farmerId,
      farmerName: farmer.name,
      farmerEmail: farmer.email,
      farmerPhone: farmer.phone,
      farmerAddress: farmer.address,
      deliveryDate,
      status: "confirmed",
    });

    res.status(200).json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    console.error("Order placement error:", error);
    res.status(500).json({ message: "Order placement failed", error: error.message });
  }
});

/* ===========================
   GET ORDERS - CUSTOMER
=========================== */
router.get("/customer/:userId", authMiddleware, async (req, res) => {
  try {
    const { userId } = req.params;
    if (req.user.id !== userId) return res.status(403).json({ message: "Access denied" });

    const orders = await Order.find({ customerId: userId })
      .sort({ createdAt: -1 })
      .populate("productId", "name price")
      .populate("farmerId", "name email phone");

    res.json(
      orders.map((o) => ({
        _id: o._id,
        productName: o.productName || o.productId?.name,
        quantity: o.quantity,
        amount: o.amount,
        status: o.status,
        deliveryDate: o.deliveryDate,
        createdAt: o.createdAt, // ✅ FIX: Added createdAt
        farmerName: o.farmerName || o.farmerId?.name,
        customerAddress: o.customerAddress,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

/* ===========================
   GET ORDERS - FARMER
=========================== */
router.get("/farmer/:userId", authMiddleware, async (req, res) => {
  try {
    const { userId } = req.params;
    if (req.user.id !== userId) return res.status(403).json({ message: "Access denied" });

    const orders = await Order.find({ farmerId: userId })
      .sort({ createdAt: -1 })
      .populate("productId", "name price")
      .populate("customerId", "name email phone");

    res.json(
      orders.map((o) => ({
        _id: o._id,
        productName: o.productName || o.productId?.name,
        quantity: o.quantity,
        amount: o.amount,
        status: o.status,
        deliveryDate: o.deliveryDate,
        createdAt: o.createdAt, // ✅ FIX: Added createdAt
        customerName: o.customerName || o.customerId?.name,
        customerAddress: o.customerAddress,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

/* ===========================
   GET ALL ORDERS - ADMIN
=========================== */
router.get("/admin/all", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.role !== "admin") return res.status(403).json({ message: "Access denied. Admin only." });

    const orders = await Order.find({})
      .sort({ createdAt: -1 })
      .populate("productId", "name price")
      .populate("customerId", "name email phone")
      .populate("farmerId", "name email phone");

    res.json(
      orders.map((o) => ({
        _id: o._id,
        productName: o.productName || o.productId?.name,
        quantity: o.quantity,
        amount: o.amount,
        status: o.status,
        deliveryDate: o.deliveryDate,
        createdAt: o.createdAt, // ✅ FIX: Added createdAt
        customerName: o.customerName || o.customerId?.name,
        customerAddress: o.customerAddress,
        farmerName: o.farmerName || o.farmerId?.name,
        farmerAddress: o.farmerAddress,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

/* ===========================
   DOWNLOAD INVOICE PDF
=========================== */
 
// 📄 INVOICE PDF GENERATION ROUTE
  
router.get("/invoice/:orderId", authMiddleware, async (req, res) => {
  
  try {
  
    const { orderId } = req.params;
  
    const userId = req.user.id;
  

  
    // Find order and populate related data
  
    const order = await Order.findById(orderId)
  
      .populate("customerId", "name email")
  
      .populate("farmerId", "name email");
  

  
    if (!order) {
  
      return res.status(404).json({ message: "Order not found" });
  
    }
  

  
    // Check authorization (only customer or farmer can download)
  
    if (order.customerId._id.toString() !== userId && order.farmerId._id.toString() !== userId) {
  
      return res.status(403).json({ message: "Access denied" });
  
    }
  

  
    // Create temp directory if it doesn't exist
  
    const tempDir = path.join(process.cwd(), "tempInvoices");
  
    if (!fs.existsSync(tempDir)) {
  
      fs.mkdirSync(tempDir, { recursive: true });
  
    }
  

  
    // Generate unique filename
  
    const fileName = `Farm2You_Invoice_${orderId}.pdf`;
  
    const filePath = path.join(tempDir, fileName);
  

  
    // Create PDF document
  
    const doc = new PDFDocument({ margin: 50 });
  

  
    // Pipe to file
  
    const stream = fs.createWriteStream(filePath);
  
    doc.pipe(stream);
  

  
    // PDF Content
  
    // Header
  
    doc.fontSize(24).font('Helvetica-Bold').text('Farm2You', { align: 'center' });
  
    doc.moveDown(0.5);
  
    doc.fontSize(18).text('Invoice', { align: 'center' });
  
    doc.moveDown(1);
  

  
    // Order Details
  
    doc.fontSize(12).font('Helvetica');
  
    doc.text(`Order ID: ${order._id}`);
  
    doc.text(`Ordered Date: ${new Date(order.createdAt).toLocaleDateString()}`);
  
    doc.text(`Delivery Date: ${order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : 'Not Scheduled'}`);
  
    doc.moveDown(1);
  

  
    // Customer Details
  
    doc.font('Helvetica-Bold').text('Customer Details:');
  
    doc.font('Helvetica').text(`Name: ${order.customerName}`);
  
    doc.text(`Email: ${order.customerEmail}`);
  
    if (order.customerAddress) {
  
      doc.text(`Address: ${order.customerAddress.fullName || ''}, ${order.customerAddress.houseDoorNo || ''}, ${order.customerAddress.streetArea || ''}, ${order.customerAddress.villageTownCity || ''}, ${order.customerAddress.district || ''}, ${order.customerAddress.state || ''} - ${order.customerAddress.pincode || ''}`);
  
    }
  
    doc.moveDown(1);
  

  
    // Delivery Address
  
    doc.font('Helvetica-Bold').text('Delivery Address:');
  
    if (order.customerAddress) {
  
      doc.font('Helvetica').text(`${order.customerAddress.fullName || ''}`);
  
      doc.text(`${order.customerAddress.houseDoorNo || ''}, ${order.customerAddress.streetArea || ''}`);
  
      doc.text(`${order.customerAddress.villageTownCity || ''}, ${order.customerAddress.district || ''}`);
  
      doc.text(`${order.customerAddress.state || ''} - ${order.customerAddress.pincode || ''}`);
  
    }
  
    doc.moveDown(1);
  

  
    // Farmer Details
  
    doc.font('Helvetica-Bold').text('Farmer Details:');
  
    doc.font('Helvetica').text(`Name: ${order.farmerName}`);
  
    doc.text(`Email: ${order.farmerEmail}`);
  
    if (order.farmerAddress) {
  
      doc.text(`Address: ${order.farmerAddress.fullName || ''}, ${order.farmerAddress.houseDoorNo || ''}, ${order.farmerAddress.streetArea || ''}, ${order.farmerAddress.villageTownCity || ''}, ${order.farmerAddress.district || ''}, ${order.farmerAddress.state || ''} - ${order.farmerAddress.pincode || ''}`);
  
    }
  
    doc.moveDown(1);
  

  
    // Product Details
  
    doc.font('Helvetica-Bold').text('Product Details:');
  
    doc.font('Helvetica');
  
    doc.text(`Product: ${order.productName}`);
  
    doc.text(`Quantity: ${order.quantity}`);
  
    doc.text(`Price per Unit: ₹${(order.amount / order.quantity).toFixed(2)}`);
  
    doc.text(`Total Amount: ₹${order.amount.toFixed(2)}`);
  
    doc.moveDown(1);
  

  
    // Thank you message
  
    doc.font('Helvetica-Bold').text('Thank you for choosing Farm2You!', { align: 'center' });
  
    doc.font('Helvetica').text('Fresh produce, straight from the farm to your table.', { align: 'center' });
  

  
    // Finalize PDF
  
    doc.end();
  

  
    // Wait for file to be written
  
    stream.on('finish', () => {
  
      // Send file
  
      res.setHeader('Content-Type', 'application/pdf');
  
      res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
  

  
      const fileStream = fs.createReadStream(filePath);
  
      fileStream.pipe(res);
  

  
      // Clean up file after sending
  
      fileStream.on('end', () => {
  
        fs.unlink(filePath, (err) => {
  
          if (err) console.error('Error deleting temp file:', err);
  
        });
  
      });
  
    });
  

  
    stream.on('error', (err) => {
  
      console.error('PDF generation error:', err);
  
      res.status(500).json({ message: "Failed to generate invoice" });
  
    });
  

  
  } catch (error) {
  
    console.error('Invoice generation error:', error);
  
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;





