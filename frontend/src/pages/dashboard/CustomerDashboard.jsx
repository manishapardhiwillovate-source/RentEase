import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./CustomerDashboard.css";

function CustomerDashboard() {
  const navigate = useNavigate();
  useEffect(() => {
  const token = sessionStorage.getItem("rentEaseToken");
  const user = sessionStorage.getItem("rentEaseUser");

  if (!token || !user) {
    navigate("/customer-login", { replace: true });
  }
}, [navigate]);

  // Login ke baad saved customer details
  let customer = {};

  try {
    customer = JSON.parse(
      sessionStorage.getItem("rentEaseUser") || "{}"
    );
  } catch {
    customer = {};
  }

  const customerName = customer.fullName || "Customer";
    const wishlist = JSON.parse(
  localStorage.getItem("renteaseWishlist") || "[]"
);

const wishlistCount = wishlist.length;
  // Logout function
  const handleLogout = () => {
    sessionStorage.removeItem("rentEaseToken");
    sessionStorage.removeItem("rentEaseUser");
    navigate("/customer-login");
  };

  return (
    <div className="customer-dashboard">

      {/* Sidebar */}
      <aside className="customer-sidebar">
        <h2>RentEase.</h2>
        <p className="sidebar-heading">CUSTOMER PANEL</p>

        <nav>
          <Link to="/customer-dashboard" className="active">
            🏠 Dashboard
          </Link>

          <Link to="/customer-profile">
           👤 My Profile
          </Link>

          <Link to="/wishlist">
            ❤️ Saved Properties
          </Link>

          <Link to="/">
            🔍 Browse Properties
          </Link>

          <Link to="/contact">
            📩 My Inquiries
          </Link>

          <Link to="/" onClick={(e) => {
            e.preventDefault();
            handleLogout();
          }}>
            🚪 Logout
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="customer-dashboard-content">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Customer Dashboard</h1>
            <p>Welcome to your RentEase account!</p>
          </div>

          <div className="customer-avatar">
            {customerName.charAt(0).toUpperCase()}
          </div>
        </header>

        {/* Welcome Section */}
        <section className="customer-welcome">
          <div>
            <h1>Welcome, {customerName}! 🏡</h1>

            <p>
              Find your perfect home and manage your rental journey
              with RentEase.
            </p>
          </div>

          <Link to="/">
            Explore Properties →
          </Link>
        </section>

        {/* Statistics */}
        <section className="customer-stats">

          <div className="customer-stat-card">
            <span>❤️</span>
            <h3>Saved Properties</h3>
            <strong>{wishlistCount}</strong>
            <p>Your favourite properties</p>
          </div>

          <div className="customer-stat-card">
            <span>📅</span>
            <h3>My Bookings</h3>
            <strong>0</strong>
            <p>Your property visits</p>
          </div>

          <div className="customer-stat-card">
            <span>📩</span>
            <h3>My Inquiries</h3>
            <strong>0</strong>
            <p>Your submitted inquiries</p>
          </div>

        </section>

        {/* Quick Actions */}
        <section className="customer-quick-actions">
          <h2>Quick Actions</h2>

          <div className="quick-action-grid">

            <Link to="/" className="quick-action-card">
              <span>🏡</span>
              <h3>Find a Property</h3>
              <p>Explore available homes and flats.</p>
            </Link>

            <Link to="/customer-profile" className="quick-action-card">
             <span>👤</span>
             <h3>My Profile</h3>
             <p>View your personal account details.</p>
             </Link>

             <Link to="/my-bookings" className="quick-action">
              <span>📅</span>
              <h3>My Bookings</h3>
              <p>View your property visit bookings</p>
              </Link>

            <Link to="/wishlist" className="quick-action-card">
              <span>❤️</span>
              <h3>My Wishlist</h3>
              <p>View your saved properties.</p>
            </Link>

            <Link to="/contact" className="quick-action-card">
              <span>📞</span>
              <h3>Contact Us</h3>
              <p>Send your questions to RentEase.</p>
            </Link>

          </div>
        </section>

        {/* Account Information */}
        <section className="customer-quick-actions">
          <h2>My Account</h2>

          <div className="customer-stat-card">
            <h3>👤 {customerName}</h3>
            <p>📧 {customer.email || "Email not available"}</p>
            <p>Account Type: Customer</p>
          </div>
        </section>

      </main>
    </div>
  );
}

export default CustomerDashboard;