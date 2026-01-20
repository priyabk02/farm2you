import sendEmail from "./utils/sendEmail.js";

sendEmail("your-email@gmail.com", "Test Email", "Hello from Farm2You")
  .then(() => console.log("Test email sent successfully"))
  .catch(err => console.error("Test email failed:", err));
