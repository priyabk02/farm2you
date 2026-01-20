import nodemailer from "nodemailer"; 
import dotenv from "dotenv";

dotenv.config();

console.log("Email Debug → USER:", process.env.EMAIL_USER);
console.log("Email Debug → PASS:", process.env.EMAIL_PASS ? "Loaded ✅" : "NOT Loaded ❌");

// Create a transporter (Gmail with SSL)
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // SSL
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // MUST be a Google App Password
  },
});

// Generic sendEmail function with multiple recipients
export default async function sendEmail(recipients, subject, message) {
  try {
    // Normalize recipients to an array
    let recipientList = [];
    if (typeof recipients === "string" && recipients.trim() !== "") {
      recipientList = [recipients.trim()];
    } else if (Array.isArray(recipients)) {
      recipientList = recipients.filter(email => email && email.trim() !== "");
    }

    if (recipientList.length === 0) {
      console.warn("❌ No valid recipients provided. Email not sent.");
      return { success: false, message: "No valid recipients" };
    }

    const info = await transporter.sendMail({
      from: `"Farm2You 🌱" <${process.env.EMAIL_USER}>`,
      to: recipientList.join(","), // Nodemailer accepts comma-separated string
      subject,
      html: `<div style="font-size:16px; line-height:1.5;">${message}</div>`,
    });

    console.log("📩 Email sent successfully to:", recipientList);
    return { success: true, info };

  } catch (error) {
    console.error("❌ Email sending failed:", error);
    return { success: false, message: error.message };
  }
}
