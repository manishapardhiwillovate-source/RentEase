
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginCustomer } from "../../services/authService";
import "./CustomerLogin.css";

function CustomerLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const user = await loginCustomer({
        email: email.trim(),
        password,
      });

      if (user.role?.toLowerCase() !== "customer") {
        setError("Customer account required.");
        return;
      }

      if (!user.token) {
        setError("Login token not received. Please try again.");
        return;
      }

      sessionStorage.setItem("rentEaseToken", user.token);
      sessionStorage.setItem("rentEaseUser", JSON.stringify(user));

      navigate("/customer-dashboard");

    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-login-container">

      <div className="login-left">
        <div className="login-brand">
          <span className="brand-icon">⌂</span>
          <span>RentEase</span>
        </div>

        <div className="login-left-content">
          <span className="welcome-tag">WELCOME HOME</span>

          <h1>Find a place<br />you'll love to call home.</h1>

          <p>
            Discover beautiful properties, explore new places
            and find your perfect home with RentEase.
          </p>

          <div className="login-feature">
            <span>✓</span> Find your dream property
          </div>

          <div className="login-feature">
            <span>✓</span> Save your favourite homes
          </div>

          <div className="login-feature">
            <span>✓</span> Book property visits easily
          </div>
        </div>

        <div className="login-left-footer">
          Your journey to a better home starts here.
        </div>
      </div>

      <div className="login-right">
        <div className="customer-login-card">

          <div className="login-mobile-brand">
            <span>⌂</span> RentEase
          </div>

          <div className="login-heading">
            <span className="login-small-title">CUSTOMER LOGIN</span>
            <h2>Welcome Back!</h2>
            <p>Login to continue exploring your dream home.</p>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>

            <label htmlFor="email">Email Address</label>

            <div className="login-input-wrapper">
              <span className="input-icon">✉</span>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="password">Password</label>

            <div className="login-input-wrapper">
              <span className="input-icon">♙</span>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="forgot-password-row">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="customer-login-button"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login to RentEase →"}
            </button>

          </form>

          <div className="login-divider">
            <span>NEW TO RENTEASE?</span>
          </div>

          <p className="register-text">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>

          <div className="login-security">
            🔒 Your account and information are protected.
          </div>

        </div>
      </div>

    </div>
  );
}

export default CustomerLogin;