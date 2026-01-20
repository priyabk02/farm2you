import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
  fullName: { type: String },
  phoneNumber: { type: String },
  houseDoorNo: { type: String },
  streetArea: { type: String },
  villageTownCity: { type: String },
  district: { type: String },
  state: { type: String },
  pincode: { type: String },
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["customer", "farmer", "admin"], default: "customer" },
  address: addressSchema,
  resetToken: String,
  resetTokenExpire: Date,
}, { timestamps: true });



export default mongoose.model("User", userSchema);
