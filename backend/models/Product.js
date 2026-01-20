import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // e.g., crop type
  price: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, min: 0 },
  details: { type: String, default: "" },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["available", "out_of_stock"], default: "available" },
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
