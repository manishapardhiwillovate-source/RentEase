import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function CustomerProfile() {
  const navigate = useNavigate();

  let customer = {};

  try {
    customer = JSON.parse(
      sessionStorage.getItem("rentEaseUser") || "{}"
    );
  } catch {
    customer = {};
  }

  useEffect(() => {
    const token = sessionStorage.getItem("rentEaseToken");

    if (!token || !customer.id) {
      navigate("/customer-login", { replace: true });
    }
  }, [navigate, customer.id]);

  return (
    <div className="customer-dashboard">
      <aside className="customer-sidebar">
        <h2>RentEase.</h2>
        <p className="sidebar-heading">CUSTOMER PANEL</p>

        <nav>
          <Link to="/customer-dashboard">🏠 Dashboard</Link>
          <Link to="/customer-profile" className="active">
            👤 My Profile
          </Link>
          <Link to="/wishlist">❤️ Saved Properties</Link>
          <Link to="/">🔍 Browse Properties</Link>
          <Link to="/customer-login" onClick={(e) => {
            e.preventDefault();
            sessionStorage.removeItem("rentEaseToken");
            sessionStorage.removeItem("rentEaseUser");
            navigate("/customer-login");
          }}>
            🚪 Logout
          </Link>
        </nav>
      </aside>

      <main className="customer-dashboard-content">
        <h1>My Profile 👤</h1>
        <p>Manage your RentEase account information.</p>

        <div className="customer-stat-card">
          <h2>Personal Information</h2>
          <p><strong>Customer ID:</strong> {customer.id}</p>
          <p><strong>Full Name:</strong> {customer.fullName}</p>
          <p><strong>Email:</strong> {customer.email}</p>
          <p><strong>Account Type:</strong> {customer.role}</p>
        </div>

        <Link to="/customer-dashboard">
          ← Back to Dashboard
        </Link>
      </main>
    </div>
  );
}

export default CustomerProfile;