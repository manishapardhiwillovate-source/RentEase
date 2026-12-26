
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function PropertyCard({ property }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("renteaseWishlist") || "[]"
    );

    setIsFavorite(saved.includes(property.id));
  }, [property.id]);

  function toggleFavorite() {
    const saved = JSON.parse(
      localStorage.getItem("renteaseWishlist") || "[]"
    );

    let updated;

    if (saved.includes(property.id)) {
      updated = saved.filter((id) => id !== property.id);
    } else {
      updated = [...saved, property.id];
    }

    localStorage.setItem(
      "renteaseWishlist",
      JSON.stringify(updated)
    );

    setIsFavorite(updated.includes(property.id));
  }

  return (
    <div className="property-card">
      <div className="property-image">
        <img
          src={
            property.image ||
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
          }
          alt={property.title}
        />

        <span className="property-badge">For Rent</span>

        <button
          type="button"
          className="favorite-btn"
          onClick={toggleFavorite}
          aria-label={
            isFavorite ? "Remove from wishlist" : "Add to wishlist"
          }
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="property-info">
        <h3>{property.title}</h3>

        <p className="property-location">
          📍 {property.address}, {property.city}
        </p>

        <h2 className="property-price">
          ₹{Number(property.price).toLocaleString("en-IN")}
          <small> / month</small>
        </h2>

        <div className="property-details">
          <span>🛏️ {property.bedrooms} Bedrooms</span>
          <span>🏠 {property.propertyType}</span>
        </div>

        <Link
          to={`/property/${property.id}`}
          className="view-details-btn"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}

export default PropertyCard;