import sendEmail from "./sendEmail.js"; // Reuse the sendEmail function

export const sendOrderEmails = async (customerEmail, farmerEmail, order) => {
  // HTML message for Customer
  const messageForCustomer = `
    <h2>🌱 Farm2You - Order Confirmation</h2>
    <p>Hello ${order.customerName},</p>
    <p>Your purchase was successful! 🎉</p>
    <table border="1" cellpadding="5" cellspacing="0" style="border-collapse:collapse; width:100%;">
      <tr><th>Product</th><td>${order.productName}</td></tr>
      <tr><th>Quantity</th><td>${order.quantity} KG</td></tr>
      <tr><th>Total Price</th><td>₹${order.amount}</td></tr>
      <tr><th>Expected Delivery</th><td>${order.deliveryDate}</td></tr>
    </table>
    <p>Thank you for choosing Farm2You 🌱</p>
  `;

  // HTML message for Farmer
  const messageForFarmer = `
    <h2>🚜 Farm2You - New Order Received</h2>
    <p>Hello ${order.farmerName},</p>
    <p>You just received a new order! 🛒</p>
    <table border="1" cellpadding="5" cellspacing="0" style="border-collapse:collapse; width:100%;">
      <tr><th>Buyer</th><td>${order.customerName}</td></tr>
      <tr><th>Product Sold</th><td>${order.productName}</td></tr>
      <tr><th>Quantity</th><td>${order.quantity} KG</td></tr>
      <tr><th>Total Amount</th><td>₹${order.amount}</td></tr>
    </table>
    <p>Please prepare the shipment.</p>
  `;

  // Send emails using reusable sendEmail function
  await sendEmail(customerEmail, "Farm2You - Purchase Confirmation", messageForCustomer);
  await sendEmail(farmerEmail, "Farm2You - New Order Received", messageForFarmer);

  console.log("📧 Order emails sent successfully ✔");
};
