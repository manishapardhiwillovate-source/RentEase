
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { getProperties } from "../services/propertyService";

function Wishlist() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = async () => {
    try {
      setLoading(true);

      const data = await getProperties();

      const saved = JSON.parse(
        localStorage.getItem("renteaseWishlist") || "[]"
      );

      const favoriteProperties = data.filter((property) =>
        saved.some((id) => String(id) === String(property.id))
      );

      setProperties(favoriteProperties);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load wishlist.");
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = (propertyId) => {
    const saved = JSON.parse(
      localStorage.getItem("renteaseWishlist") || "[]"
    );

    const updated = saved.filter(
      (id) => String(id) !== String(propertyId)
    );

    localStorage.setItem(
      "renteaseWishlist",
      JSON.stringify(updated)
    );

    setProperties((previous) =>
      previous.filter(
        (property) => String(property.id) !== String(propertyId)
      )
    );
  };

  return (
    <section className="properties-section">
      <div className="section-heading">
        <span>YOUR FAVOURITES</span>
        <h2>My Wishlist ❤️</h2>
        <p>Your favourite homes are saved here.</p>
      </div>

      {loading && <p className="message">Loading wishlist...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <p className="message">
            Total Saved Properties: {properties.length}
          </p>

          {properties.length > 0 ? (
            <div className="property-grid">
              {properties.map((property) => (
                <div key={property.id}>
                  <PropertyCard property={property} />

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(property.id)}
                  >
                    Remove from Wishlist ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="message">
              <h3>Your Wishlist is Empty ❤️</h3>
              <p>Add your favourite properties to see them here.</p>
              <Link to="/">Browse Properties →</Link>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Wishlist;