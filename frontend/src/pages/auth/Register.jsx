
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    alert("Registration form validation successful!");

    // Registration will be connected to backend later.
    navigate("/customer-login");
  };

  return (
    <div className="register-page">
      <div className="register-container">

        <div className="register-left">
          <h1>🏡 RentEase</h1>

          <h2>Create Your Account</h2>

          <p>
            Join RentEase and discover your dream home.
            Save properties and connect with property owners.
          </p>

          <div className="register-features">
            <p>✓ Explore rental properties</p>
            <p>✓ Save favourite homes</p>
            <p>✓ Send property inquiries</p>
          </div>
        </div>

        <div className="register-right">
          <h2>Customer Registration</h2>

          <p className="register-subtitle">
            Create a new customer account
          </p>

          <form onSubmit={handleRegister}>

            <div className="register-form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="register-form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="register-form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="register-form-group">
              <label>Password</label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="register-form-group">
              <label>Confirm Password</label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <label className="register-show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
              />
              Show Password
            </label>

            {error && (
              <p className="register-error">{error}</p>
            )}

            <button type="submit" className="register-btn">
              Create Account
            </button>

          </form>

          <p className="register-login-text">
            Already have an account?{" "}
            <Link to="/customer-login">Login</Link>
          </p>

          <Link to="/" className="register-home-link">
            ← Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Register;