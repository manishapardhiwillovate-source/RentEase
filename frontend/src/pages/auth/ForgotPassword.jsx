
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your registered email.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setMessage(
      "Email format is valid. Password reset will be connected to the backend."
    );
  };

  return (
    <div className="register-page">
      <div className="register-container">

        <div className="register-left">
          <h1>🏡 RentEase</h1>

          <h2>Forgot Password?</h2>

          <p>
            Don't worry! Enter your registered email address.
            We will help you recover access to your account.
          </p>

          <div className="register-features">
            <p>✓ Easy account recovery</p>
            <p>✓ Secure password reset process</p>
            <p>✓ Get back to finding your dream home</p>
          </div>
        </div>

        <div className="register-right">
          <h2>Reset Your Password</h2>

          <p className="register-subtitle">
            Enter your registered email address below.
          </p>

          <form onSubmit={handleReset}>
            <div className="register-form-group">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {error && (
              <p className="register-error">{error}</p>
            )}

            {message && (
              <p className="reset-success">
                {message}
              </p>
            )}

            <button type="submit" className="register-btn">
              Continue
            </button>
          </form>

          <p className="register-login-text">
            Remember your password?{" "}
            <Link to="/customer-login">Login Here</Link>
          </p>

          <Link to="/" className="register-home-link">
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;