// utils/sendSMS.js
import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();

// Initialize Twilio client
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

/**
 * Send order SMS to customer and farmer
 * @param {string} customerPhone - Customer phone number in E.164 format (+919876543210)
 * @param {string} farmerPhone - Farmer phone number in E.164 format (+919876543210)
 * @param {object} order - Order details
 */
export const sendOrderSMS = async (customerPhone, farmerPhone, order) => {
  try {
    // Message content for customer
    const customerMessage = `Hello ${order.customerName},\n\nYour purchase was successful! 🎉\n\n🛒 Order Details:\nProduct: ${order.productName}\nQuantity: ${order.quantity} KG\nTotal Price: ₹${order.amount}\nExpected Delivery: ${order.deliveryDate}\n\nThank you for choosing Farm2You 🌱`;

    // Message content for farmer
    const farmerMessage = `Hello ${order.farmerName},\n\nYou just received a new order! 🚜\n\n📦 Order Details:\nBuyer: ${order.customerName}\nProduct Sold: ${order.productName}\nQuantity: ${order.quantity} KG\nTotal Amount: ₹${order.amount}\n\nPlease get ready for shipment.`;

    // Send SMS to customer
    const customerSMS = await client.messages.create({
      body: customerMessage,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: customerPhone
    });
    console.log("✅ Customer SMS sent:", {
      sid: customerSMS.sid,
      status: customerSMS.status,
      to: customerPhone,
      from: process.env.TWILIO_PHONE_NUMBER
    });

    // Send SMS to farmer
    const farmerSMS = await client.messages.create({
      body: farmerMessage,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: farmerPhone
    });
    console.log("✅ Farmer SMS sent:", {
      sid: farmerSMS.sid,
      status: farmerSMS.status,
      to: farmerPhone,
      from: process.env.TWILIO_PHONE_NUMBER
    });

  } catch (error) {
    console.error("❌ Failed to send order SMS:", error);
    throw error;
  }
};
