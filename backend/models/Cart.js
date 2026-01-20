import mongoose from "mongoose";

// Sub-schema for each item in the cart
const cartItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  productName: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  farmerName: { type: String, required: true },
  farmerAddress: {
    fullName: { type: String },
    phoneNumber: { type: String },
    houseDoorNo: { type: String },
    streetArea: { type: String },
    villageTownCity: { type: String },
    district: { type: String },
    state: { type: String },
    pincode: { type: String },
  },
}, { _id: false }); // prevent mongoose from creating _id for each item

// Main Cart schema
const cartSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  items: [cartItemSchema],
  customerAddress: {
    fullName: { type: String },
    phoneNumber: { type: String },
    houseDoorNo: { type: String },
    streetArea: { type: String },
    villageTownCity: { type: String },
    district: { type: String },
    state: { type: String },
    pincode: { type: String },
  },
  totalAmount: { type: Number, default: 0, min: 0 },
}, { 
  timestamps: true 
});

// Helper method to recalculate total
cartSchema.methods.recalculateTotal = function() {
  this.totalAmount = this.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  return this.totalAmount;
};

// Optional: Helper to get a clean JSON for checkout modal
cartSchema.methods.toCheckoutJSON = function() {
  return {
    items: this.items.map(item => ({
      productId: item.productId,
      productName: item.productName,
      quantity: item.quantity,
      price: item.price,
      total: item.quantity * item.price,
      farmerName: item.farmerName,
      farmerAddress: item.farmerAddress,
    })),
    customerAddress: this.customerAddress,
    totalAmount: this.totalAmount,
  };
};

export default mongoose.model("Cart", cartSchema);
