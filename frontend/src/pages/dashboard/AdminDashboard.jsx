
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <h2>RentEase.</h2>
        <p>ADMIN PANEL</p>

        <nav>
          <Link to="/admin-dashboard" className="active">
            🏠 Dashboard
          </Link>

          <Link to="/admin-properties">
            🏢 Manage Properties
          </Link>

          <Link to="/admin-customers">
            👥 Manage Customers
          </Link>

          <Link to="/admin-inquiries">
            📩 Manage Inquiries
          </Link>

          <Link to="/admin-login">
            🚪 Logout
          </Link>
        </nav>
      </aside>

      <main className="admin-main">

        <header className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome to RentEase Management Portal</p>
          </div>

          <div className="admin-avatar">A</div>
        </header>

        <section className="admin-welcome">
          <h2>Welcome, Administrator!</h2>
          <p>
            Manage your properties, customers and inquiries
            from one place.
          </p>
        </section>

        <section className="admin-statistics">

          <div className="admin-stat-card">
            <span>🏢</span>
            <h3>Total Properties</h3>
            <strong>12</strong>
            <p>Property listings</p>
          </div>

          <div className="admin-stat-card">
            <span>👥</span>
            <h3>Total Customers</h3>
            <strong>0</strong>
            <p>Registered customers</p>
          </div>

          <div className="admin-stat-card">
            <span>📅</span>
            <h3>Total Bookings</h3>
            <strong>0</strong>
            <p>Property visit bookings</p>
          </div>

          <div className="admin-stat-card">
            <span>📩</span>
            <h3>Total Inquiries</h3>
            <strong>0</strong>
            <p>Customer inquiries</p>
          </div>

        </section>

        <section className="admin-quick-actions">
          <h2>Management Options</h2>

          <div className="admin-action-grid">

            <Link to="/admin-properties" className="admin-action-card">
              <span>🏠</span>
              <h3>Manage Properties</h3>
              <p>Add, edit and delete property listings.</p>
            </Link>

            <Link to="/admin-customers" className="admin-action-card">
              <span>👥</span>
              <h3>Manage Customers</h3>
              <p>View and manage customer accounts.</p>
            </Link>

            <Link to="/admin-inquiries" className="admin-action-card">
              <span>📨</span>
              <h3>Manage Inquiries</h3>
              <p>Review customer messages and requests.</p>
            </Link>

          </div>
        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;
