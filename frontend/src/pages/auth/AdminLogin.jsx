
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CustomerLogin.css";
import "./AdminLogin.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter admin email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    alert("Admin login form validation successful!");

    // Temporary navigation for UI testing only.
    // Real admin authentication will be connected to backend later.
    navigate("/admin-dashboard");
  };

  return (
    <div className="customer-login-page admin-login-page">
      <div className="customer-login-container admin-login-container">

        <div className="customer-login-left admin-login-left">
          <h1>🏡 RentEase Admin</h1>

          <h2>Manage Your Rental Portal</h2>

          <p>
            Welcome to the RentEase administration panel.
            Manage properties, customers and inquiries
            from one place.
          </p>

          <div className="login-features">
            <p>✓ Manage Property Listings</p>
            <p>✓ Manage Customer Accounts</p>
            <p>✓ Track Customer Inquiries</p>
            <p>✓ Monitor Portal Activities</p>
          </div>
        </div>

        <div className="customer-login-right admin-login-right">
          <h2>Admin Login</h2>

          <p className="login-subtitle">
            Sign in to your administrator account
          </p>

          <form onSubmit={handleLogin}>

            <div className="login-form-group">
              <label>Admin Email</label>

              <input
                type="email"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="login-form-group">
              <label>Password</label>

              <div className="password-input-box">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="show-password-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="customer-login-btn admin-login-btn"
            >
              Login as Admin
            </button>

          </form>

          <p className="register-text">
            Customer account?{" "}
            <Link to="/customer-login">Customer Login</Link>
          </p>

          <Link to="/" className="back-home-link">
            ← Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default AdminLogin;