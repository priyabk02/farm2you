import React, { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export const texts = {
  en: {
    buyProducts: "🛒 Buy Products",
    buy: "Buy",
    addToCart: "Add to Cart",
    placeOrder: "Place Order",
    cancel: "Cancel",
    quantity: "Quantity",
    deliveryAddress: "Delivery Address",
    error: "Operation failed",

    table: {
      product: "Product",
      price: "Price",
      available: "Available",
      seller: "Seller",
      action: "Action",
      unknown: "Unknown",
    },

    address: {
      fullName: "Full Name",
      phone: "Phone Number",
      house: "House / Door No",
      street: "Street / Area",
      city: "Village / City",
      district: "District",
      state: "State",
      pincode: "Pincode",
    },

    success: {
      cart: "Product added to cart successfully!",
      order: "Order placed successfully!",
    },
  },

  kn: {
    buyProducts: "🛒 ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ",
    buy: "ಖರೀದಿ",
    addToCart: "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ",
    placeOrder: "ಆರ್ಡರ್ ಮಾಡಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    quantity: "ಪ್ರಮಾಣ",
    deliveryAddress: "ವಿತರಣಾ ವಿಳಾಸ",
    error: "ಕ್ರಿಯೆ ವಿಫಲವಾಗಿದೆ",

    table: {
      product: "ಉತ್ಪನ್ನ",
      price: "ಬೆಲೆ",
      available: "ಲಭ್ಯ",
      seller: "ಮಾರಾಟಗಾರ",
      action: "ಕ್ರಿಯೆ",
      unknown: "ಅಜ್ಞಾತ",
    },

    address: {
      fullName: "ಪೂರ್ಣ ಹೆಸರು",
      phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
      house: "ಮನೆ / ಬಾಗಿಲು ಸಂಖ್ಯೆ",
      street: "ಬೀದಿ / ಪ್ರದೇಶ",
      city: "ಗ್ರಾಮ / ನಗರ",
      district: "ಜಿಲ್ಲೆ",
      state: "ರಾಜ್ಯ",
      pincode: "ಪಿನ್ ಕೋಡ್",
    },

    success: {
      cart: "ಉತ್ಪನ್ನವನ್ನು ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ!",
      order: "ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಮಾಡಲಾಗಿದೆ!",
    },
  },

  hi: {
    buyProducts: "🛒 उत्पाद खरीदें",
    buy: "खरीदें",
    addToCart: "कार्ट में जोड़ें",
    placeOrder: "ऑर्डर करें",
    cancel: "रद्द करें",
    quantity: "मात्रा",
    deliveryAddress: "डिलीवरी पता",
    error: "कार्य विफल हुआ",

    table: {
      product: "उत्पाद",
      price: "मूल्य",
      available: "उपलब्ध",
      seller: "विक्रेता",
      action: "क्रिया",
      unknown: "अज्ञात",
    },

    address: {
      fullName: "पूरा नाम",
      phone: "फोन नंबर",
      house: "मकान / दरवाज़ा नंबर",
      street: "गली / क्षेत्र",
      city: "गांव / शहर",
      district: "जिला",
      state: "राज्य",
      pincode: "पिन कोड",
    },

    success: {
      cart: "उत्पाद कार्ट में जोड़ दिया गया!",
      order: "ऑर्डर सफलतापूर्वक किया गया!",
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  return (
    <LanguageContext.Provider value={{ language, setLanguage, texts }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
