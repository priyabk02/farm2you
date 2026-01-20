import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        dashboard: "Dashboard",
        buy: "Buy",
        sell: "Sell",
        weather: "Weather",
        chatbot: "ChatBot",
        cart: "Cart",
        orders: "My Orders",
        soldOrders: "Sold Orders",
        login: "Login",
        signup: "Sign Up",
        logout: "Logout",
      },
    },
    hi: {
      translation: {
        dashboard: "डैशबोर्ड",
        buy: "खरीदें",
        sell: "बेचें",
        weather: "मौसम",
        chatbot: "चैटबॉट",
        cart: "कार्ट",
        orders: "मेरे ऑर्डर",
        soldOrders: "बेचे गए ऑर्डर",
        login: "लॉगिन",
        signup: "साइन अप",
        logout: "लॉगआउट",
      },
    },
    ka: {
      translation: {
        dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        buy: "ಖರೀದಿ",
        sell: "ಮಾರಾಟ",
        weather: "ಹವಾಮಾನ",
        chatbot: "ಚಾಟ್‌ಬಾಟ್",
        cart: "ಕಾರ್ಟ್",
        orders: "ನನ್ನ ಆರ್ಡರ್‌ಗಳು",
        soldOrders: "ಮಾರಿದ ಆರ್ಡರ್‌ಗಳು",
        login: "ಲಾಗಿನ್",
        signup: "ಸೈನ್ ಅಪ್",
        logout: "ಲಾಗ್‌ಔಟ್",
      },
    },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
