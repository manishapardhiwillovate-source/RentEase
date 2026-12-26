import React from "react";
import { Link } from "react-router-dom";
import "./ManageInquiries.css";

const inquiries = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    property: "Luxury 2BHK Flat",
    message: "I want to schedule a property visit.",
    status: "Pending",
  },
  {
    id: 2,
    name: "Priya Patil",
    email: "priya@example.com",
    property: "Modern 3BHK House",
    message: "Please share more property details.",
    status: "Responded",
  },
  {
    id: 3,
    name: "Amit Verma",
    email: "amit@example.com",
    property: "1BHK Apartment",
    message: "Is this property available for rent?",
    status: "Pending",
  },
];

function ManageInquiries() {
  return (
    <div className="manage-inquiries">
      <div className="inquiry-header">
        <div>
          <h1>Manage Inquiries</h1>
          <p>View and manage customer inquiries</p>
        </div>

        <Link to="/admin-dashboard">
          Back to Dashboard
        </Link>
      </div>

      <div className="inquiry-stats">
        <div>
          <h2>{inquiries.length}</h2>
          <p>Total Inquiries</p>
        </div>

        <div>
          <h2>
            {inquiries.filter((i) => i.status === "Pending").length}
          </h2>
          <p>Pending</p>
        </div>

        <div>
          <h2>
            {inquiries.filter((i) => i.status === "Responded").length}
          </h2>
          <p>Responded</p>
        </div>
      </div>

      <div className="inquiry-table">
        <h2>Customer Inquiry List</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Email</th>
              <th>Property</th>
              <th>Message</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {inquiries.map((inquiry) => (
              <tr key={inquiry.id}>
                <td>{inquiry.id}</td>
                <td>{inquiry.name}</td>
                <td>{inquiry.email}</td>
                <td>{inquiry.property}</td>
                <td>{inquiry.message}</td>
                <td>
                  <span className={inquiry.status === "Pending" ? "pending" : "responded"}>
                    {inquiry.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageInquiries;