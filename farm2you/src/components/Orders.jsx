import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Alert, Badge, ProgressBar, Button } from "react-bootstrap";
import axios from "axios";
import { API_ENDPOINTS } from "../config";
import { useTheme } from "../contexts/ThemeContext";
import "./styles/Orders.css";
import { useLanguage } from "../contexts/LanguageContext";


function Orders() {
  const { theme } = useTheme();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { language, setLanguage } = useLanguage();



  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user.id;
  const userRole = user.role;

  const t = {
  en: {
    title: "📦 Farm2You Order Details",
    loading: "Loading...",
    noOrders: "No orders found",
    orderId: "Order ID",
    quantity: "Quantity",
    pricePerUnit: "Price per Unit",
    totalAmount: "Total Amount",
    customer: "👤 Customer",
    farmer: "👨‍🌾 Farmer",
    deliveryAddress: "📍 Delivery Address",
    addressNotAvailable: "Address not available",
    farmerAddress: "🏠 Farmer Address",
    deliveryDate: "Delivery Date",
    notScheduled: "Not Scheduled",
    downloadInvoice: "📄 Download Invoice (PDF)",
    orderedOn: "📅 Ordered On",
  },

  hi: {
    title: "📦 Farm2You ऑर्डर विवरण",
    loading: "लोड हो रहा है...",
    noOrders: "कोई ऑर्डर नहीं मिला",
    orderId: "ऑर्डर आईडी",
    quantity: "मात्रा",
    pricePerUnit: "प्रति यूनिट कीमत",
    totalAmount: "कुल राशि",
    customer: "👤 ग्राहक",
    farmer: "👨‍🌾 किसान",
    deliveryAddress: "📍 डिलीवरी पता",
    addressNotAvailable: "पता उपलब्ध नहीं है",
    farmerAddress: "🏠 किसान का पता",
    deliveryDate: "डिलीवरी तिथि",
    notScheduled: "निर्धारित नहीं",
    downloadInvoice: "📄 इनवॉइस डाउनलोड करें (PDF)",
    orderedOn: "📅 ऑर्डर किया गया",
  },

  ka: {
    title: "📦 Farm2You ಆರ್ಡರ್ ವಿವರಗಳು",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    noOrders: "ಯಾವುದೇ ಆರ್ಡರ್ ಕಂಡುಬಂದಿಲ್ಲ",
    orderId: "ಆರ್ಡರ್ ಐಡಿ",
    quantity: "ಪ್ರಮಾಣ",
    pricePerUnit: "ಪ್ರತಿ ಘಟಕದ ಬೆಲೆ",
    totalAmount: "ಒಟ್ಟು ಮೊತ್ತ",
    customer: "👤 ಗ್ರಾಹಕ",
    farmer: "👨‍🌾 ರೈತ",
    deliveryAddress: "📍 ವಿತರಣಾ ವಿಳಾಸ",
    addressNotAvailable: "ವಿಳಾಸ ಲಭ್ಯವಿಲ್ಲ",
    farmerAddress: "🏠 ರೈತ ವಿಳಾಸ",
    deliveryDate: "ವಿತರಣಾ ದಿನಾಂಕ",
    notScheduled: "ನಿಗದಿಯಾಗಿಲ್ಲ",
    downloadInvoice: "📄 ಇನ್‌ವಾಯ್ಸ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (PDF)",
    orderedOn: "📅 ಆರ್ಡರ್ ಮಾಡಿದ ದಿನ",
  },
};

 
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      let endpoint = "";

      if (["customer", "buyer", "consumer", "user"].includes(userRole)) {
        endpoint = `${API_ENDPOINTS.orders.customer}/${userId}`;
      } else if (userRole === "farmer") {
        endpoint = `${API_ENDPOINTS.orders.farmer}/${userId}`;
      } else {
        throw new Error("Orders not available for your role");
      }

      const res = await axios.get(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrders(res.data);
    } catch (err) {
      setError(err.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusProgress = (status) => {
    switch (status) {
      case "pending":
        return 20;
      case "confirmed":
        return 40;
      case "shipped":
        return 70;
      case "delivered":
        return 100;
      case "cancelled":
        return 0;
      default:
        return 0;
    }
  };

  const downloadInvoice = async (orderId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_ENDPOINTS.orders.invoice}/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob', // Important for file download
      });

      // Create blob link to download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Farm2You_Invoice_${orderId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download invoice error:", err);
      setError("Failed to download invoice");
    }
  };

  if (loading) return <div className="text-center mt-5">{t[language].loading}</div>;

  return (
    <div className="orders-page">
      <Container>
        <h3 className="text-center mb-4">{t[language].title}</h3>

        {error && <Alert variant="danger">{error}</Alert>}

        {orders.length === 0 && (
          <p className="text-center text-muted">{t[language].noOrders}</p>
        )}

        {orders.map((order) => (
          <Card key={order._id} className={`order-card ${order.status} mb-4 shadow`}>
            <Row className="align-items-center">
              {/* Product & Details */}
              <Col md={8}>
                <h5>{order.productName}</h5>
                <p className="text-muted mb-1">
                  {t[language].orderId}: <strong>{order._id}</strong>
                </p>
                <p className="mb-1">
                  {t[language].quantity}: <strong>{order.quantity}</strong>
                </p>
                <p className="mb-1">
                  {t[language].pricePerUnit}:
 <strong>₹{order.amount / order.quantity}</strong>
                </p>
                <p className="mb-1">
                  {t[language].totalAmount}:
 <strong style={{ color: "green" }}>₹{order.amount}</strong>
                </p>
                <p className="mb-1">
                 {userRole === "farmer" ? `${t[language].customer}: ` : `${t[language].farmer}: `}

                  <strong>
                    {userRole === "farmer" ? order.customerName : order.farmerName}
                  </strong>
                </p>

                {/* Address Information */}
                <div className="mb-3">
                  <h6>📍<h6>{t[language].deliveryAddress}:</h6>
</h6>
                  {order.customerAddress ? (
                    <div className="border p-2 rounded bg-light">
                      <p className="mb-1"><strong>{order.customerAddress.fullName}</strong></p>
                      <p className="mb-1">{order.customerAddress.phoneNumber}</p>
                      <p className="mb-1">{order.customerAddress.houseDoorNo}, {order.customerAddress.streetArea}</p>
                      <p className="mb-0">
                        {order.customerAddress.villageTownCity}, {order.customerAddress.district}
                      </p>
                      <p className="mb-0">{order.customerAddress.state} - {order.customerAddress.pincode}</p>
                    </div>
                  ) : (
                    <p className="text-muted">{t[language].addressNotAvailable}</p>
                  )}
                </div>

                {userRole === "farmer" && order.farmerAddress && (
                  <div className="mb-3">
                    <h6>{t[language].farmerAddress}:</h6>
                    <div className="border p-2 rounded" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                      <p className="mb-1"><strong>{order.farmerAddress.street}</strong></p>
                      <p className="mb-0">
                        {order.farmerAddress.city}, {order.farmerAddress.state} {order.farmerAddress.zipCode}
                      </p>
                      <p className="mb-0">{order.farmerAddress.country}</p>
                    </div>
                  </div>
                )}
              </Col>

              {/* Status & Delivery */}
              <Col md={4} className="text-end">
                <Badge
                  bg={
                    order.status === "delivered"
                      ? "success"
                      : order.status === "cancelled"
                      ? "danger"
                      : order.status === "pending"
                      ? "warning"
                      : "info"
                  }
                  className="mb-2"
                >
                  {order.status.toUpperCase()}
                </Badge>

                <p className="mb-1">
                  {t[language].deliveryDate}:
{" "}
                  <strong>
                    {order.deliveryDate
                      ? new Date(order.deliveryDate).toLocaleDateString()
                      : t[language].notScheduled
}
                  </strong>
                </p>

                {/* Status Progress */}
                <ProgressBar
                  now={getStatusProgress(order.status)}
                  variant={
                    order.status === "pending"
                      ? "warning"
                      : order.status === "confirmed"
                      ? "success"
                      : order.status === "shipped"
                      ? "info"
                      : order.status === "delivered"
                      ? "success"
                      : "danger"
                  }
                  className="mt-2"
                  style={{ height: "8px", borderRadius: "5px" }}
                />

                {/* Download Invoice Button */}
                <div className="mt-3">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => downloadInvoice(order._id)}
                    className="w-100"
                  >
                    {t[language].downloadInvoice}

                  </Button>
                </div>
              </Col>
            </Row>

            <hr />

            <div className="text-center">
             <small className="text-muted">
              {t[language].orderedOn}:
{" "}
              {order.createdAt
              ? new Date(order.createdAt).toLocaleDateString()
              : "Date not available"}
              </small>

            </div>
          </Card>
        ))}
      </Container>
      
      {/* ===== Compact Language Toggle (Orders Page Only) ===== */}
<div
  className="lang-toggle"
  onClick={() =>
    setLanguage(
      language === "en" ? "ka" : language === "ka" ? "hi" : "en"
    )
  }
>
  {language === "en" && "EN"}
  {language === "ka" && "ಕನ್ನಡ"}
  {language === "hi" && "हिंदी"}
</div>

    </div>
    
    
  );
}

export default Orders;
