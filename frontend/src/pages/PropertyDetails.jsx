
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPropertyById } from "../services/propertyService";

function PropertyDetails() {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("");

  useEffect(() => {
    getPropertyById(id)
      .then(setProperty)
      .catch((err) => setError(err.message));
  }, [id]);

  const handleBooking = (e) => {
    e.preventDefault();

    if (!visitDate || !visitTime) {
      alert("Please select date and time");
      return;
    }
    if (visitTime < "09:00" || visitTime > "18:00") {
  alert("Please select a visit time between 9 AM and 6 PM.");
  return;
}

    const existingBookings = JSON.parse(
      localStorage.getItem("renteaseBookings") || "[]"
    );

    const newBooking = {
      id: Date.now(),
      propertyId: property.id,
      propertyTitle: property.title,
      address: `${property.address}, ${property.city}`,
      date: visitDate,
      time: visitTime,
      status: "Pending",
    };

    localStorage.setItem(
      "renteaseBookings",
      JSON.stringify([...existingBookings, newBooking])
    );

    setSuccess("Your property visit request has been submitted!");
    setVisitDate("");
    setVisitTime("");
  };

  if (error) return <p className="message error">{error}</p>;
  if (!property) return <p className="message">Loading details...</p>;

  return (
    <section className="details-section">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="details-card">
        <img
          src={property.image || "https://placehold.co/800x500?text=Property"}
          alt={property.title}
        />

        <div className="details-content">
          <span className="property-type">{property.propertyType}</span>

          <h1>{property.title}</h1>

          <h2>
            ₹{Number(property.price).toLocaleString("en-IN")} / month
          </h2>

          <p>📍 {property.address}, {property.city}</p>
          <p>Bedrooms: {property.bedrooms}</p>
          <p>Property Type: {property.propertyType}</p>

          <Link to="/contact" className="details-btn">
            Contact Us
          </Link>
        </div>
      </div>

      <div className="booking-form-container">
        <h2>📅 Book a Property Visit</h2>
        <p>Choose your preferred date and time to visit this property.</p>

       {success && (
  <div className="booking-success">
    <span>✓</span>
    <div>
      <h3>Booking Successful!</h3>
      <p>{success}</p>
      <small>Your property visit request has been saved.</small>
    </div>
  </div>
)}

        <form onSubmit={handleBooking}>
          <label>Visit Date</label>

         <input
  type="date"
  min={new Date().toLocaleDateString("en-CA")}
  value={visitDate}
  onChange={(e) => setVisitDate(e.target.value)}
  required
/>

          <label>Visit Time</label>
<input
  type="time"
  min="09:00"
  max="18:00"
  value={visitTime}
  onChange={(e) => setVisitTime(e.target.value)}
  required
/>

          <button type="submit" className="details-btn">
            Confirm Visit Booking
          </button>
        </form>
      </div>
    </section>
  );
}

export default PropertyDetails;