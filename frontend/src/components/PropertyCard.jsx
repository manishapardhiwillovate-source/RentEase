
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Different images for different cities
const cityImages = {
  Nagpur: [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  ],

  Pune: [
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"
  ],

  Mumbai: [
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
  ],

  Nashik: [
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  ],

  Hyderabad: [
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=800&q=80"
  ]
};

const defaultImage =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80";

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

  const city = Object.keys(cityImages).find(
    (name) =>
      name.toLowerCase() ===
      String(property.city || "").trim().toLowerCase()
  );

  const images = city ? cityImages[city] : [defaultImage];

  const selectedImage =
    property.image?.trim() ||
    images[(Number(property.id) - 1) % images.length] ||
    defaultImage;

  return (
    <div className="property-card">
      <div className="property-image">
        <img
          src={selectedImage}
          alt={`${property.propertyType} in ${property.city}`}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = defaultImage;
          }}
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