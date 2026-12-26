
import { Link } from "react-router-dom";
import { useState } from "react";
import "./MyBookings.css";

function MyBookings(){
  const refreshBookings = () => {
    const copyBookingDetails = (booking) => {
  const details = `
Booking ID: ${booking.id}
Property: ${booking.propertyTitle}
Address: ${booking.address}
Date: ${booking.date}
Time: ${booking.time}
Status: ${booking.status || "Pending"}
`;

  navigator.clipboard.writeText(details)
    .then(() => alert("Booking details copied successfully!"))
    .catch(() => alert("Unable to copy booking details."));
};
  try {
    const latestBookings = JSON.parse(
      localStorage.getItem("renteaseBookings") || "[]"
    );
    setBookings(latestBookings);
  } catch {
    setBookings([]);
  }
};
const customer = JSON.parse(
  sessionStorage.getItem("rentEaseUser") || "{}"
);
  const [bookings, setBookings] = useState(() => {
    const [searchTerm, setSearchTerm] = useState("");
    try {
 const filteredBookings = bookings.filter((booking) => {
  const search = searchTerm.toLowerCase();

  const matchesSearch =
    String(booking.id).includes(search) ||
    (booking.propertyTitle || "").toLowerCase().includes(search) ||
    (booking.address || "").toLowerCase().includes(search);

  const matchesStatus =
    statusFilter === "All" ||
    (booking.status || "Pending").toLowerCase() ===
      statusFilter.toLowerCase();

  return matchesSearch && matchesStatus;
});
      return JSON.parse(
        localStorage.getItem("renteaseBookings") || "[]"
      );
    } catch {
      return [];
    }
  });
  <button
  className="copy-booking-btn"
  onClick={() => copyBookingDetails(booking)}
>
  📋 Copy Booking Details
</button>

  const cancelBooking = (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    const updatedBookings = bookings.filter(
      (booking) => booking.id !== bookingId
    );

    setBookings(updatedBookings);

    localStorage.setItem(
      "renteaseBookings",
      JSON.stringify(updatedBookings)
    );
  };

  return (
    <section className="bookings-page">
      <div className="bookings-heading">
        <span>YOUR RENTAL JOURNEY</span>
        <h1>My Bookings 📅</h1>
      <button className="refresh-bookings-btn" onClick={refreshBookings}>
  ↻ Refresh Bookings
</button>
        <p>Manage your property visit bookings.</p>
      </div>
       <div className="booking-search">
  <input
    type="text"
    placeholder="Search by property name or booking ID..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>
      {bookings.length > 0 ? (
        <div className="bookings-grid">
          <div className="booking-filters">
  {["All", "Pending", "Confirmed"].map((status) => (
    <button
      key={status}
      className={statusFilter === status ? "active" : ""}
      onClick={() => setStatusFilter(status)}
    >
      {status}
    </button>
  ))}
</div>
         {filteredBookings.map((booking, index) => (
            <div className="booking-card" key={booking.id || index}>
              <h3>{booking.propertyTitle || "Property Visit"}</h3>
              <p className="booking-id">
                 Booking ID: #{booking.id || "N/A"}
               </p>
              <p>👤 Customer: {customer.fullName || "Customer"}</p>
              <p>📧 Email: {customer.email || "Not available"}</p>

              <p>📍 {booking.address || "Address not available"}</p>
              <p>📅 Date: {booking.date || "Not specified"}</p>
              <p>⏰ Time: {booking.time || "Not specified"}</p>
              
              <div className="booking-filters">
  {["All", "Pending", "Confirmed"].map((status) => (
    <button
      key={status}
      className={statusFilter === status ? "active" : ""}
      onClick={() => setStatusFilter(status)}
    >
      {status}
    </button>
  ))}
</div>

              <span className={`booking-status ${(booking.status || "Pending").toLowerCase()}`}>
              {booking.status || "Pending"}
              </span>

              <button
                className="cancel-booking-btn"
                onClick={() => cancelBooking(booking.id)}
              >
                Cancel Booking
              </button>
            </div>
          ))}
        </div>
        
      ) : (
        <div className="empty-bookings">
          <h2>No Bookings Yet 🏡</h2>
          <p>You haven't booked any property visits yet.</p>
          <Link to="/">Explore Properties →</Link>
        </div>
      )}
    </section>
  );
  <div className="booking-filters">
  {["All", "Pending", "Confirmed"].map((status) => (
    <button
      key={status}
      className={statusFilter === status ? "active" : ""}
      onClick={() => setStatusFilter(status)}
    >
      {status}
    </button>
  ))}
</div>
  const filteredBookings = bookings.filter((booking) => {
  const search = searchTerm.toLowerCase();

  const matchesSearch =
    String(booking.id).includes(search) ||
    (booking.propertyTitle || "").toLowerCase().includes(search) ||
    (booking.address || "").toLowerCase().includes(search);

  const matchesStatus =
    statusFilter === "All" ||
    (booking.status || "Pending").toLowerCase() ===
      statusFilter.toLowerCase();

  return matchesSearch && matchesStatus;
});
}

export default MyBookings;