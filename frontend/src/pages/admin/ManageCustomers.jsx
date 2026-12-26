
import { Link } from "react-router-dom";
import "./ManageCustomers.css";

function ManageCustomers() {
  const customers = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@example.com",
      phone: "9876543210",
      status: "Active"
    },
    {
      id: 2,
      name: "Priya Patil",
      email: "priya@example.com",
      phone: "9876543211",
      status: "Active"
    },
    {
      id: 3,
      name: "Amit Verma",
      email: "amit@example.com",
      phone: "9876543212",
      status: "Pending"
    }
  ];

  return (
    <div className="manage-customers-page">

      <header className="customers-header">
        <div>
          <h1>Manage Customers</h1>
          <p>View and manage RentEase customer accounts.</p>
        </div>

        <Link to="/admin-dashboard" className="back-dashboard">
          ← Dashboard
        </Link>
      </header>

      <section className="customers-summary">
        <div>
          <span>👥</span>
          <h3>Total Customers</h3>
          <strong>{customers.length}</strong>
        </div>

        <div>
          <span>✅</span>
          <h3>Active Customers</h3>
          <strong>
            {customers.filter(c => c.status === "Active").length}
          </strong>
        </div>

        <div>
          <span>⏳</span>
          <h3>Pending Customers</h3>
          <strong>
            {customers.filter(c => c.status === "Pending").length}
          </strong>
        </div>
      </section>

      <section className="customers-table-section">
        <h2>Customer List</h2>

        <div className="customers-table-wrapper">
          <table className="customers-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {customers.map(customer => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>
                    <span className={`customer-status ${customer.status.toLowerCase()}`}>
                      {customer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}

export default ManageCustomers;
