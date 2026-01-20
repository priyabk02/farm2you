import React from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App.jsx";

import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";

import "bootstrap/dist/css/bootstrap.min.css";
import "./components/styles/HomePage.css";
import "./i18n"; // i18n stays (no conflict)

const root = createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>
);
