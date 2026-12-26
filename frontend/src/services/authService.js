
const AUTH_API_URL =
  import.meta.env.VITE_AUTH_API_URL ||
  "http://localhost:5255/api/Auth";

// Customer Registration
export const registerCustomer = async (userData) => {
  const response = await fetch(`${AUTH_API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.title || "Registration failed");
  }

  return data;
};

// Customer Login
export const loginCustomer = async (loginData) => {
  const response = await fetch(`${AUTH_API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(loginData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.title || "Login failed");
  }

  // Save token for the current browser session
  sessionStorage.setItem("rentEaseToken", data.token);

  return data;
};

// Logout
export const logoutCustomer = () => {
  sessionStorage.removeItem("rentEaseToken");
};
