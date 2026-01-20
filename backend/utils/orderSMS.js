import twilio from "twilio";
import dotenv from "dotenv";
dotenv.config();

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

export const sendOrderSMS = async (customerPhone, farmerPhone, order) => {
  const messageForCustomer = `
Hello ${order.customerName},
Your purchase of ${order.quantity} KG ${order.productName} for ₹${order.amount} was successful!
Expected Delivery: ${order.deliveryDate}.
Thank you for choosing Farm2You 🌱
  `;

  const messageForFarmer = `
Hello ${order.farmerName},
You received a new order for ${order.quantity} KG ${order.productName} from ${order.customerName}.
Total Amount: ₹${order.amount}.
Prepare for shipment.
  `;

  try {
    // Customer SMS
    await client.messages.create({
      body: messageForCustomer,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: customerPhone,
    });

    // Farmer SMS
    await client.messages.create({
      body: messageForFarmer,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: farmerPhone,
    });

    console.log("📩 SMS sent successfully to customer and farmer!");
  } catch (err) {
    console.error("❌ SMS sending failed:", err);
    throw err;
  }
};
