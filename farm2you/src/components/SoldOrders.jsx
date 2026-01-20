import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Alert, Table, Badge, Form } from "react-bootstrap";
import axios from "axios";
import { API_ENDPOINTS } from "../config";
import "./styles/AuthPages.css";

function SoldOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingOrder, setUpdatingOrder] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user.id;

  // Fetch sold orders for farmer
  const fetchSoldOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_ENDPOINTS.orders.farmer}/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
    } catch (err) {
      setError("Failed to fetch sold orders");
    } finally {
      setLoading(false);
    }
  };

  // Update order status
  const updateOrderStatus = async (orderId, newStatus) => {
    setUpdatingOrder(orderId);
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API_ENDPOINTS.orders.status}/${orderId}`, {
        status: newStatus
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchSoldOrders(); // Refresh orders
    } catch (err) {
      setError("Failed to update order status");
    } finally {
      setUpdatingOrder(null);
    }
  };

  useEffect(() => {
    if (userId) fetchSoldOrders();
  }, [userId]);

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <div className="auth-page">
      <Container>
        <Row className="justify-content-center">
          <Col md={10}>
            <Card className="auth-card">
              <Card.Body>
                <h3 className="text-center mb-4">📦 Sold Orders</h3>

                {error && <Alert variant="danger">{error}</Alert>}

                {orders.length === 0 ? (
                  <p className="text-center text-muted">No sold orders found</p>
                ) : (
                  <Table striped bordered hover responsive className="eco-table">
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Delivery Date</th>
                        <th>Customer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order._id}>
                          <td>{order.productName}</td>
                          <td>{order.quantity} qt</td>
                          <td>₹{order.amount}</td>
                          <td>
                            <Form.Select
                              size="sm"
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                              disabled={updatingOrder === order._id}
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </Form.Select>
                          </td>
                          <td>{new Date(order.deliveryDate).toLocaleDateString()}</td>
                          <td>{order.customerName}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default SoldOrders;
