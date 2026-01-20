// API Configuration
const getBackendUrl = () => {
  const currentPort = window.location.port;
  const backendPort = currentPort === '3000' ? '5000' : '5000'; // Default to 5001, but can be made configurable
  return `http://localhost:${backendPort}`;
};

export const API_BASE_URL = getBackendUrl();
export const API_ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/api/auth/login`,
    register: `${API_BASE_URL}/api/auth/register`,
  },
  dashboard: `${API_BASE_URL}/api/dashboard`,
  prices: `${API_BASE_URL}/api/prices`,
  products: `${API_BASE_URL}/api/products`,
  cart: `${API_BASE_URL}/api/cart`,
  orders: {
    checkout: `${API_BASE_URL}/api/cart/checkout`,
    customer: `${API_BASE_URL}/api/orders/customer`,
    farmer: `${API_BASE_URL}/api/orders/farmer`,
    placeOrder: `${API_BASE_URL}/api/orders/place-order`,
    invoice: `${API_BASE_URL}/api/orders/invoice`,
  },
  ai: `${API_BASE_URL}/api/ask`,
};
