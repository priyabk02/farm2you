import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "../contexts/ThemeContext";
import Navbar from "./Navbar";
import HomePage from "./HomePage";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import Dashboard from "./Dashboard";
import BuyForm from "./BuyForm";
import SellForm from "../SellForm";
import Weather from "./Weather";
import ProtectedRoute from "./ProtectedRoute";
import ChatBotPage from "./ChatBotPage";
import Cart from "./Cart";
import Orders from "./Orders";
import SoldOrders from "./SoldOrders";

import "bootstrap/dist/css/bootstrap.min.css";
import "../index.css";

function App() {
  const [language, setLanguage] = useState("en");

  return (
    <ThemeProvider>
      <Router>
        <div className="app-container">
          {/* Navbar with language props */}
          <Navbar
            language={language}
            setLanguage={setLanguage}
          />

          <Routes>
            {/* Public Routes */}
            <Route
              path="/"
              element={<HomePage language={language} />}
            />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard language={language} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buy"
              element={
                <ProtectedRoute>
                  <BuyForm language={language} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sell"
              element={
                <ProtectedRoute>
                  <SellForm language={language} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/weather"
              element={<Weather language={language} />}
            />
            <Route
              path="/ai"
              element={
                <ProtectedRoute>
                  <ChatBotPage language={language} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart language={language} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders language={language} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sold-orders"
              element={
                <ProtectedRoute>
                  <SoldOrders language={language} />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}
 
export default App;
