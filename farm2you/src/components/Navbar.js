import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from "react-i18next";


export default function NavBar({ language, setLanguage }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const langNames = {
    en: "🌐 English",
    ka: "🌐 ಕನ್ನಡ",
    hi: "🌐 हिंदी"
  };

  const themeNames = {
    dark: "☀ Light Mode",
    light: "🌙 Dark Mode"
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === "en" ? "ka" : prev === "ka" ? "hi" : "en");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate('/login');
    window.location.reload();
  };

  return (
    <Navbar expand="lg" className={`eco-navbar shadow-sm ${theme === "dark" ? "navbar-dark bg-dark" : "navbar-light bg-light"}`}>
      <Container>
        <Navbar.Brand onClick={() => navigate('/')} className="fw-bold text-success fs-3" href="#">
          🌱 <span className="farm2you-logo">Farm2You</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate('/dashboard')} className="nav-link-custom">Dashboard</Nav.Link>
            <Nav.Link onClick={() => navigate('/buy')} className="nav-link-custom">Buy</Nav.Link>
            <Nav.Link onClick={() => navigate('/sell')} className="nav-link-custom">Sell</Nav.Link>
            <Nav.Link onClick={() => navigate('/weather')} className="nav-link-custom">Weather</Nav.Link>
            <Nav.Link onClick={() => navigate('/ai')} className="nav-link-custom">ChatBot</Nav.Link>
          </Nav>

          <Nav className="ms-auto align-items-center">

            {/* 🛒 Cart + Orders for all logged-in users */}
            {user && (
              <>
                <Button variant="outline-success" className="me-2" onClick={() => navigate('/cart')}>
                  🛒 Cart
                </Button>
                <Button variant="outline-success" className="me-2" onClick={() => navigate('/orders')}>
                  📦 My Orders
                </Button>
              </>
            )}

            {/* 📦 Sold Orders for Farmer (additional for farmers) */}
            {user && user.role === "farmer" && (
              <Button variant="outline-success" className="me-2" onClick={() => navigate('/sold-orders')}>
                📦 Sold Orders
              </Button>
            )}

            

            {/* 🌙 / ☀ Theme Toggle */}
            <Button variant="outline-secondary" className="me-2" onClick={toggleTheme}>
              {theme === "dark" ? themeNames.dark : themeNames.light}
            </Button>

            {/* 🔐 Auth Buttons */}
            {!user && (
              <>
                <Button variant="outline-success" className="me-2" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button variant="success" onClick={() => navigate('/register')}>
                  Sign Up
                </Button>
              </>
            )}

            {/* 🚪 Logout */}
            {user && (
              <Button variant="danger" className="ms-2" onClick={handleLogout}>
                Logout
              </Button>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
