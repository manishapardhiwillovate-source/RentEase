
import { useEffect, useState } from "react";
import PropertyCard from "../components/PropertyCard";
import { getProperties } from "../services/propertyService";

function Home() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProperties()
      .then(setProperties)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const cities = [
    "All",
    ...new Set(properties.map((p) => p.city).filter(Boolean)),
  ];

  const filteredProperties = properties.filter((p) => {
    const searchText =
      `${p.title} ${p.city} ${p.propertyType}`.toLowerCase();

    return (
      searchText.includes(search.toLowerCase()) &&
      (city === "All" || p.city === city)
    );
  });

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO RENTEASE</span>

          <h1>
            Find Your
            <br />
            Dream Home.
          </h1>

          <p>
            Discover beautiful homes and apartments
            for rent in Nagpur. Your perfect home
            is just one search away.
          </p>

          <a href="#properties" className="hero-btn">
            Explore Properties →
          </a>
        </div>
      </section>

      <section className="properties-section" id="properties">
        <div className="section-heading">
          <span>EXPLORE RENTALS</span>
          <h2>Find Your Perfect Home</h2>
          <p>Explore comfortable homes at the right price.</p>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search by property, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            {cities.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Cities" : item}
              </option>
            ))}
          </select>
        </div>

        {loading && <p className="message">Loading properties...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <>
            <div className="property-count">
              Showing {filteredProperties.length} properties
            </div>

            <div className="property-grid">
              {filteredProperties.length > 0 ? (
                filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                  />
                ))
              ) : (
                <p className="message">
                  No properties found.
                </p>
              )}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default Home;