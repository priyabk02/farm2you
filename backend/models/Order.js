import mongoose from "mongoose";

/* =========================
   Address Schema
========================= */
const addressSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    houseDoorNo: { type: String, required: true },
    streetArea: { type: String, required: true },
    villageTownCity: { type: String, required: true },
    district: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
  },
  { _id: false }
);

/* =========================
   Order Schema
========================= */
const orderSchema = new mongoose.Schema(
  {
    /* ---- USER INFO ---- */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String },

    



    /* ---- DELIVERY ADDRESS ---- */
    customerAddress: {
      type: addressSchema,
      required: true,
    },

    /* ---- PRODUCT INFO ---- */
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    productName: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0.1 },
    price: { type: Number, required: true },
    amount: { type: Number, required: true },

    /* ---- FARMER INFO ---- */
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    farmerName: { type: String, required: true },
    farmerEmail: { type: String, required: true },
    farmerPhone: { type: String },

    farmerAddress: {
      type: addressSchema,
      required: false,
    },



    /* ---- ORDER META ---- */
    deliveryDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
