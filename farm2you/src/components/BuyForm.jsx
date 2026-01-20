import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Spinner,
  Table,
} from "react-bootstrap";
import axios from "axios";
import { API_ENDPOINTS } from "../config";
import { useTheme } from "../contexts/ThemeContext";
import "./styles/AuthPages.css";
import "./styles/LanguageToggle.css"; // ✅ Add this for styling

function BuyForm() {
  const { darkMode } = useTheme();

  // ===== Language State =====
  const LANG_ORDER = ["en", "kn", "hi"];
  const [language, setLanguage] = useState(
    localStorage.getItem("buyFormLang") || "en"
  );

  const handleLanguageToggle = () => {
    const next =
      LANG_ORDER[(LANG_ORDER.indexOf(language) + 1) % LANG_ORDER.length];
    setLanguage(next);
    localStorage.setItem("buyFormLang", next);
  };

  // ===== Texts =====
  const texts = {
    en: {
      title: "🛒 Buy Products",
      buy: "Buy",
      addToCart: "Add to Cart",
      deliveryAddress: "Delivery Address",
      quantity: "Quantity",
      placeOrder: "Place Order",
      cancel: "Cancel",
      table: {
        product: "Product",
        price: "Price",
        available: "Available",
        seller: "Seller",
        action: "Action",
        unknown: "Unknown",
      },
    },
    kn: {
      title: "🛒 ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ",
      buy: "ಖರೀದಿ",
      addToCart: "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ",
      deliveryAddress: "ವಿತರಣಾ ವಿಳಾಸ",
      quantity: "ಪ್ರಮಾಣ",
      placeOrder: "ಆರ್ಡರ್ ಮಾಡಿ",
      cancel: "ರದ್ದುಮಾಡಿ",
      table: {
        product: "ಉತ್ಪನ್ನ",
        price: "ಬೆಲೆ",
        available: "ಲಭ್ಯತೆ",
        seller: "ಮಾರಾಟಗಾರ",
        action: "ಕ್ರಿಯೆ",
        unknown: "ಅಜ್ಞಾತ",
      },
    },
    hi: {
      title: "🛒 उत्पाद खरीदें",
      buy: "खरीदें",
      addToCart: "कार्ट में डालें",
      deliveryAddress: "डिलीवरी पता",
      quantity: "मात्रा",
      placeOrder: "ऑर्डर करें",
      cancel: "रद्द करें",
      table: {
        product: "उत्पाद",
        price: "कीमत",
        available: "उपलब्ध",
        seller: "विक्रेता",
        action: "कार्य",
        unknown: "अज्ञात",
      },
    },
  };

  const t = texts[language];

  // ===== Existing States =====
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [purchaseQuantity, setPurchaseQuantity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [actionType, setActionType] = useState(""); // "cart" | "buy"

  const [customerAddress, setCustomerAddress] = useState({
    fullName: "",
    phoneNumber: "",
    houseDoorNo: "",
    streetArea: "",
    villageTownCity: "",
    district: "",
    state: "",
    pincode: "",
  });

  // ================= Fetch Products =================
  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_ENDPOINTS.products);
      setProducts(res.data.filter((p) => p.quantity > 0));
    } catch (err) {
      console.error("Fetch products error", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ================= Address Change =================
  const handleAddressChange = (e) => {
    setCustomerAddress({
      ...customerAddress,
      [e.target.name]: e.target.value,
    });
  };

  // ================= Add to Cart =================
  const handleAddToCartClick = (product) => {
    setSelectedProduct(product);
    setActionType("cart");
    setShowAddressForm(true);
  };

  // ================= Buy (Select) =================
  const handleBuyClick = (product) => {
    setSelectedProduct(product);
    setActionType("buy");
    setShowAddressForm(true);
  };

  // ================= Submit Address =================
  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      if (actionType === "cart") {
        await axios.post(
          `${API_ENDPOINTS.cart}/add`,
          {
            productId: selectedProduct._id,
            quantity: 1,
            customerAddress,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setSuccess("Product added to cart successfully!");
      }

      if (actionType === "buy") {
        await axios.post(
          API_ENDPOINTS.orders.placeOrder,
          {
            productId: selectedProduct._id,
            productName: selectedProduct.name,
            quantity: purchaseQuantity,
            price: selectedProduct.price,
            customerAddress,
            farmerId: selectedProduct.seller?._id,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setSuccess("Order placed successfully!");
        setPurchaseQuantity("");
        fetchProducts();
      }

      setShowAddressForm(false);
      setSelectedProduct(null);
      setCustomerAddress({
        fullName: "",
        phoneNumber: "",
        houseDoorNo: "",
        streetArea: "",
        villageTownCity: "",
        district: "",
        state: "",
        pincode: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Container>
        {/* ===== Language Toggle Button (TOP RIGHT) ===== */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
          <button className="lang-toggle" onClick={handleLanguageToggle}>
            🌐 {language === "en" ? "EN" : language === "kn" ? "ಕನ್ನಡ" : "हिंदी"}
          </button>
        </div>

        <Row className="justify-content-center">
          <Col md={9}>
            <Card className="auth-card">
              <Card.Body>
                <h3 className="text-center mb-4">{t.title}</h3>

                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}

                {/* ================= Products Table ================= */}
                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>{t.table.product}</th>
                      <th>{t.table.price}</th>
                      <th>{t.table.available}</th>
                      <th>{t.table.seller}</th>
                      <th>{t.table.action}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id}>
                        <td>{product.name}</td>
                        <td>₹{product.price}</td>
                        <td>{product.quantity}</td>
                        <td>{product.seller?.name || t.table.unknown}</td>
                        <td>
                          <Button
                            size="sm"
                            variant="outline-primary"
                            className="me-2"
                            onClick={() => handleBuyClick(product)}
                          >
                            {t.buy}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline-success"
                            onClick={() => handleAddToCartClick(product)}
                          >
                            {t.addToCart}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>

                {/* ================= Address Form ================= */}
                {showAddressForm && selectedProduct && (
                  <Card className="mt-4">
                    <Card.Body>
                      <h5>{t.deliveryAddress}</h5>

                      {actionType === "buy" && (
                        <Form.Group className="mb-3">
                          <Form.Label>{t.quantity}</Form.Label>
                          <Form.Control
                            type="number"
                            min="1"
                            max={selectedProduct.quantity}
                            value={purchaseQuantity}
                            onChange={(e) => setPurchaseQuantity(e.target.value)}
                            required
                          />
                        </Form.Group>
                      )}

                      <Form onSubmit={handleAddressSubmit}>
                        {[
                          ["fullName", t.address?.fullName || "Full Name"],
                          ["phoneNumber", t.address?.phone || "Phone Number"],
                          ["houseDoorNo", t.address?.house || "House / Door No"],
                          ["streetArea", t.address?.street || "Street / Area"],
                          ["villageTownCity", t.address?.city || "Village / City"],
                          ["district", t.address?.district || "District"],
                          ["state", t.address?.state || "State"],
                          ["pincode", t.address?.pincode || "Pincode"],
                        ].map(([key, label]) => (
                          <Form.Group className="mb-2" key={key}>
                            <Form.Label>{label}</Form.Label>
                            <Form.Control
                              name={key}
                              value={customerAddress[key]}
                              onChange={handleAddressChange}
                              required
                            />
                          </Form.Group>
                        ))}

                        <div className="d-flex gap-3 mt-3">
                          <Button type="submit" variant="success" disabled={loading}>
                            {loading
                              ? <Spinner size="sm" />
                              : actionType === "buy"
                              ? t.placeOrder
                              : t.addToCart}
                          </Button>

                          <Button
                            variant="secondary"
                            onClick={() => {
                              setShowAddressForm(false);
                              setSelectedProduct(null);
                            }}
                          >
                            {t.cancel}
                          </Button>
                        </div>
                      </Form>
                    </Card.Body>
                  </Card>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default BuyForm;
