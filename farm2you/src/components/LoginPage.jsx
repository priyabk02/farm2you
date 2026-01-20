import React, { useState, useEffect } from "react";
import { Card, Button, Form, Container, Row, Col, Alert } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./styles/AuthPages.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [alreadyLoggedIn, setAlreadyLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setAlreadyLoggedIn(true);
  }, []);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) return setError("Please fill all fields!");
    if (!validateEmail(email)) return setError("Please enter a valid email!");

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAlreadyLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="auth-page">
      <Container>
        <Row className="w-100 justify-content-center">
          <Col md={6} lg={5}>
            <Card className="auth-card shadow-lg">
              <Card.Body>
                <h3 className="text-center mb-4">🌱 Farm2You Login</h3>

                {alreadyLoggedIn && (
                  <Alert variant="info" className="text-center">
                    You are already logged in.
                    <br />
                    <Button className="mt-2 btn-sm" onClick={handleLogout}>Logout</Button>
                  </Alert>
                )}

                {!alreadyLoggedIn && (
                  <>
                    {error && <Alert variant="danger">{error}</Alert>}

                    <Form onSubmit={handleLogin}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter your password"
                        />
                      </Form.Group>

                      <div className="d-flex justify-content-between mb-3">
                        <Link to="/forgot-password" className="small text-decoration-none">
                          Forgot Password?
                        </Link>
                        <Link to="/register" className="small text-decoration-none">
                          Don't have an account? Sign up
                        </Link>
                      </div>

                      <Button type="submit" className="w-100 login-btn" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                      </Button>
                    </Form>
                  </>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default LoginPage;
