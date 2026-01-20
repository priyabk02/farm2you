        // src/components/Cart.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Alert,
  Table,
  Button,
  Modal,
  Form,
  Spinner,
} from "react-bootstrap";
import axios from "axios";
import { API_ENDPOINTS } from "../config";
import { useTheme } from "../contexts/ThemeContext";
import "./styles/AuthPages.css";
import { useLanguage } from "../contexts/LanguageContext";


function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [checkoutCart, setCheckoutCart] = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [updatingItem, setUpdatingItem] = useState(null);
  const [showOrderConfirmationModal, setShowOrderConfirmationModal] = useState(false);
  const [orderDetails, setOrderDetails] = useState([]);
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

  const t = {
  en: {
    myCart: "My Cart",
    emptyCart: "Your cart is empty",
    product: "Product",
    quantity: "Quantity",
    price: "Price",
    total: "Total",
    farmer: "Farmer",
    action: "Action",
    remove: "Remove",
    totalAmount: "Total Amount",
    proceedCheckout: "Proceed to Checkout",
    checkout: "Checkout",
    selectDate: "Select Delivery Date",
    deliveryAddress: "Delivery Address",
    fullName: "Full Name",
    phone: "Phone Number",
    houseNo: "House/Door No",
    street: "Street/Area",
    city: "Village/Town/City",
    district: "District",
    state: "State",
    pincode: "Pincode",
    orderSummary: "Order Summary",
    cancel: "Cancel",
    confirmCheckout: "Confirm Checkout",
    orderConfirmation: "Order Confirmation",
    checkoutSuccess: "Checkout Successful! Your orders have been placed.",
    viewOrders: "View Orders",
  },

  hi: {
    myCart: "मेरा कार्ट",
    emptyCart: "आपका कार्ट खाली है",
    product: "उत्पाद",
    quantity: "मात्रा",
    price: "कीमत",
    total: "कुल",
    farmer: "किसान",
    action: "कार्य",
    remove: "हटाएं",
    totalAmount: "कुल राशि",
    proceedCheckout: "चेकआउट करें",
    checkout: "चेकआउट",
    selectDate: "डिलीवरी तिथि चुनें",
    deliveryAddress: "डिलीवरी पता",
    fullName: "पूरा नाम",
    phone: "फोन नंबर",
    houseNo: "घर / दरवाज़ा नंबर",
    street: "गली / क्षेत्र",
    city: "गांव / शहर",
    district: "जिला",
    state: "राज्य",
    pincode: "पिनकोड",
    orderSummary: "ऑर्डर सारांश",
    cancel: "रद्द करें",
    confirmCheckout: "चेकआउट पुष्टि करें",
    orderConfirmation: "ऑर्डर पुष्टि",
    checkoutSuccess: "चेकआउट सफल! आपके ऑर्डर हो गए हैं।",
    viewOrders: "ऑर्डर देखें",
  },

  ka: {
    myCart: "ನನ್ನ ಕಾರ್ಟ್",
    emptyCart: "ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ",
    product: "ಉತ್ಪನ್ನ",
    quantity: "ಪ್ರಮಾಣ",
    price: "ಬೆಲೆ",
    total: "ಒಟ್ಟು",
    farmer: "ರೈತ",
    action: "ಕ್ರಿಯೆ",
    remove: "ತೆಗೆದುಹಾಕಿ",
    totalAmount: "ಒಟ್ಟು ಮೊತ್ತ",
    proceedCheckout: "ಚೆಕ್‌ಔಟ್ ಮುಂದುವರಿಸಿ",
    checkout: "ಚೆಕ್‌ಔಟ್",
    selectDate: "ವಿತರಣಾ ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ",
    deliveryAddress: "ವಿತರಣಾ ವಿಳಾಸ",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
    houseNo: "ಮನೆ / ಬಾಗಿಲು ಸಂಖ್ಯೆ",
    street: "ರಸ್ತೆ / ಪ್ರದೇಶ",
    city: "ಗ್ರಾಮ / ನಗರ",
    district: "ಜಿಲ್ಲೆ",
    state: "ರಾಜ್ಯ",
    pincode: "ಪಿನ್‌ಕೋಡ್",
    orderSummary: "ಆರ್ಡರ್ ಸಾರಾಂಶ",
    cancel: "ರದ್ದುಮಾಡಿ",
    confirmCheckout: "ಚೆಕ್‌ಔಟ್ ದೃಢೀಕರಿಸಿ",
    orderConfirmation: "ಆರ್ಡರ್ ದೃಢೀಕರಣ",
    checkoutSuccess: "ಚೆಕ್‌ಔಟ್ ಯಶಸ್ವಿಯಾಗಿದೆ! ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ.",
    viewOrders: "ಆರ್ಡರ್‌ಗಳನ್ನು ನೋಡಿ",
  },
};


  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user.id;

  const { language, setLanguage } = useLanguage();


  const getTokenHeaders = () => {
    const token = localStorage.getItem("token");
    return { headers: { Authorization: `Bearer ${token}` } };
  };

  // Fetch cart
  const fetchCart = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      if (!userId) {
        setCart({ items: [], totalAmount: 0 });
        return;
      }
      const res = await axios.get(`${API_ENDPOINTS.cart}/${userId}`, getTokenHeaders());
      setCart(res.data.cart || res.data);
    } catch (err) {
      console.error("Fetch cart error:", err);
      setError(err.response?.data?.message || "Failed to fetch cart");
    } finally {
      setLoading(false);
    }
  };

  // Fetch customer address
  const fetchCustomerAddress = async () => {
    try {
      const res = await axios.get(`${API_ENDPOINTS.auth.profile}`, getTokenHeaders());
      setCustomerAddress(res.data.address || {});
    } catch (err) {
      console.error("Fetch address error:", err);
    }
  };

  // Update quantity
  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity <= 0) return;

    setUpdatingItem(productId);
    setError("");
    setSuccess("");

    try {
      await axios.put(
        `${API_ENDPOINTS.cart}/update/${productId}`,
        { quantity: newQuantity },
        getTokenHeaders()
      );
      await fetchCart();
    } catch (err) {
      console.error("Update quantity error:", err);
      setError(err.response?.data?.message || "Failed to update item quantity");
    } finally {
      setUpdatingItem(null);
    }
  };

  // Remove from cart
  const removeFromCart = async (productId) => {
    setError("");
    setSuccess("");

    const original = JSON.parse(JSON.stringify(cart));

    // Optimistic UI
    const updatedItems = cart.items.filter(
      (it) => it.productId !== productId && it.productId.toString() !== productId.toString()
    );
    const updatedTotal = updatedItems.reduce(
      (sum, it) => sum + it.quantity * it.price,
      0
    );
    setCart({ items: updatedItems, totalAmount: updatedTotal });

    try {
      const res = await axios.delete(
        `${API_ENDPOINTS.cart}/remove/${productId}`,
        getTokenHeaders()
      );
      setSuccess(res.data?.message || "Item removed successfully!");
      await fetchCart();
    } catch (err) {
      console.error("Remove error:", err);
      setCart(original);
      setError(err.response?.data?.message || "Failed to remove item from cart");
    }
  };

  // Proceed to checkout: store cart snapshot
  const handleCheckout = () => {
    if (!cart.items.length) {
      setError("Your cart is empty. Add items before checkout.");
      return;
    }
    setCheckoutCart(cart); // snapshot
    setShowCheckoutModal(true);
  };

  // Save address to cart
  const saveAddressToCart = async () => {
    try {
      await axios.put(
        `${API_ENDPOINTS.cart}/update-address`,
        { customerAddress },
        getTokenHeaders()
      );
    } catch (err) {
      console.error("Save address error:", err);
      throw err;
    }
  };

  // Confirm checkout
  const confirmCheckout = async () => {
    setError("");
    setSuccess("");

    if (!deliveryDate) {
      setError("Please select a delivery date");
      return;
    }

    // Validate address
    if (!customerAddress.fullName || !customerAddress.phoneNumber ||
        !customerAddress.houseDoorNo || !customerAddress.streetArea ||
        !customerAddress.villageTownCity || !customerAddress.district ||
        !customerAddress.state || !customerAddress.pincode) {
      setError("Please fill in all address fields");
      return;
    }

    setCheckoutLoading(true);

    try {
      // Save address to cart first
      await saveAddressToCart();

      const res = await axios.post(
        API_ENDPOINTS.orders.checkout,
        { deliveryDate },
        getTokenHeaders()
      );

      setShowCheckoutModal(false);
      setDeliveryDate("");
      setOrderDetails(res.data.orders || []);
      setShowOrderConfirmationModal(true);

      // Refetch cart
      await fetchCart();
    } catch (err) {
      console.error("Checkout error:", err);
      setError(err.response?.data?.message || "Checkout failed");
    } finally {
      setCheckoutLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchCart();
      fetchCustomerAddress();
    } else {
      setLoading(false);
      setCart({ items: [], totalAmount: 0 });
    }
  }, [userId]);

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="auth-page">
      <Container>

        {/* ===== Compact Language Toggle ===== */}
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

        <Row className="justify-content-center">
          <Col md={10}>
            <Card className="auth-card">
              <Card.Body>
                <h3 className="text-center mb-4">{t[language].myCart}</h3>

                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}

                {cart.items.length === 0 ? (
                  <p className="text-center text-muted">{t[language].emptyCart}</p>
                ) : (
                  <>
                    <Table striped bordered hover responsive className="eco-table">
                      <thead>
                        <tr>
                          <th>{t[language].product}</th>
<th>{t[language].quantity}</th>
<th>{t[language].price}</th>
                          <th>Total</th>
                          <th>Farmer</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.items.map((item) => {
                          const pid =
                            item.productId?._id ||
                            item.productId ||
                            item.productId?.toString();

                          return (
                            <tr key={pid}>
                              <td>{item.productName}</td>
                              <td style={{ minWidth: 140 }}>
                                <div className="d-flex align-items-center">
                                  <Form.Control
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) =>
                                      updateQuantity(
                                        pid,
                                        parseInt(e.target.value || "0", 10)
                                      )
                                    }
                                    min="1"
                                    size="sm"
                                    style={{ width: "80px" }}
                                    disabled={updatingItem === pid}
                                  />
                                  <span className="ms-1">qt</span>
                                </div>
                              </td>
                              <td>₹{item.price}</td>
                              <td>₹{item.quantity * item.price}</td>
                              <td>{item.farmerName}</td>
                              <td>
                                <Button
                                  variant="outline-danger"
                                  size="sm"
                                  onClick={() => removeFromCart(pid)}
                                >
                                  {t[language].remove}
                                </Button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </Table>

                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <h4>Total Amount: ₹{cart.totalAmount}</h4>
                      <Button variant="success" onClick={handleCheckout}>
                        {t[language].proceedCheckout}
                      </Button>
                    </div>
                  </>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      
      {/* Checkout Modal */}
      <Modal show={showCheckoutModal} onHide={() => setShowCheckoutModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{t[language].checkout}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>{t[language].selectDate}</Form.Label>
            <Form.Control
              type="date"
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              required
            />
          </Form.Group>

          {/* Customer Address Form */}
          <div className="mb-3">
            <h6>{t[language].deliveryAddress}</h6>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-2">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={customerAddress.fullName}
                    onChange={(e) => setCustomerAddress({...customerAddress, fullName: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-2">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    value={customerAddress.phoneNumber}
                    onChange={(e) => setCustomerAddress({...customerAddress, phoneNumber: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-2">
              <Form.Label>House/Door No</Form.Label>
              <Form.Control
                type="text"
                value={customerAddress.houseDoorNo}
                onChange={(e) => setCustomerAddress({...customerAddress, houseDoorNo: e.target.value})}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Street/Area</Form.Label>
              <Form.Control
                type="text"
                value={customerAddress.streetArea}
                onChange={(e) => setCustomerAddress({...customerAddress, streetArea: e.target.value})}
                required
              />
            </Form.Group>
            <Row>
              <Col md={4}>
                <Form.Group className="mb-2">
                  <Form.Label>Village/Town/City</Form.Label>
                  <Form.Control
                    type="text"
                    value={customerAddress.villageTownCity}
                    onChange={(e) => setCustomerAddress({...customerAddress, villageTownCity: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-2">
                  <Form.Label>District</Form.Label>
                  <Form.Control
                    type="text"
                    value={customerAddress.district}
                    onChange={(e) => setCustomerAddress({...customerAddress, district: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-2">
                  <Form.Label>State</Form.Label>
                  <Form.Control
                    type="text"
                    value={customerAddress.state}
                    onChange={(e) => setCustomerAddress({...customerAddress, state: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Pincode</Form.Label>
              <Form.Control
                type="text"
                value={customerAddress.pincode}
                onChange={(e) => setCustomerAddress({...customerAddress, pincode: e.target.value})}
                required
              />
            </Form.Group>
          </div>

          <h5 className="mt-3">Order Summary:</h5>
          <Table striped bordered size="sm">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {checkoutCart.items.map((item) => (
                <tr key={item.productId}>
                  <td>{item.productName}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.price}</td>
                  <td>₹{item.quantity * item.price}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <p className="text-end fw-bold">Total: ₹{checkoutCart.totalAmount}</p>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCheckoutModal(false)}>
            Cancel
          </Button>
          <Button
            variant="success"
            onClick={confirmCheckout}
            disabled={checkoutLoading}
          >
            {checkoutLoading ? <Spinner size="sm" /> : "Confirm Checkout"}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Order Confirmation Modal */}
      <Modal show={showOrderConfirmationModal} onHide={() => setShowOrderConfirmationModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Order Confirmation</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Alert variant="success">
            <strong>✅ Checkout Successful!</strong> Your orders have been placed.
          </Alert>

          <h5>Order Details:</h5>
          {orderDetails.length > 0 ? (
            <Table striped bordered size="sm">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Total</th>
                  <th>Delivery Date</th>
                </tr>
              </thead>
              <tbody>
                {orderDetails.map((order, index) => (
                  <tr key={order._id || index}>
                    <td>{order.productName}</td>
                    <td>{order.quantity}</td>
                    <td>₹{order.amount / order.quantity}</td>
                    <td>₹{order.amount}</td>
                    <td>{new Date(order.deliveryDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p>No order details available.</p>
          )}
          <p className="text-end fw-bold">
            Grand Total: ₹{orderDetails.reduce((sum, order) => sum + order.amount, 0)}
          </p>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="primary" onClick={() => navigate('/orders')}>
            View Orders
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
    
  );
}

export default Cart;
