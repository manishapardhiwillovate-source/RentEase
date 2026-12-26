import { useEffect, useState } from "react";
import {
  getProperties,
  addProperty,
  deleteProperty
} from "../services/propertyService";

const emptyForm = {
  title: "",
  city: "Nagpur",
  address: "",
  price: "",
  bedrooms: "",
  propertyType: "Apartment",
  image: ""
};

function Admin() {
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  async function loadProperties() {
    try {
      setProperties(await getProperties());
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    loadProperties();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await addProperty({
        ...form,
        price: Number(form.price),
        bedrooms: Number(form.bedrooms)
      });

      setForm(emptyForm);
      setMessage("Property successfully added!");
      await loadProperties();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this property?")) {
      return;
    }

    try {
      await deleteProperty(id);
      setMessage("Property deleted successfully!");
      await loadProperties();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="admin-section">
      <div className="section-heading">
        <span>MANAGE RENTALS</span>
        <h2>Admin Dashboard</h2>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h3>Add New Property</h3>

        <input name="title" placeholder="Property Title"
          value={form.title} onChange={handleChange} required />

        <input name="city" placeholder="City"
          value={form.city} onChange={handleChange} required />

        <input name="address" placeholder="Full Address"
          value={form.address} onChange={handleChange} required />

        <input name="price" type="number" min="1" placeholder="Monthly Rent"
          value={form.price} onChange={handleChange} required />

        <input name="bedrooms" type="number" min="0" placeholder="Bedrooms"
          value={form.bedrooms} onChange={handleChange} required />

        <select name="propertyType" value={form.propertyType}
          onChange={handleChange}>
          <option>Apartment</option>
          <option>Flat</option>
          <option>House</option>
          <option>Villa</option>
        </select>

        <input name="image" placeholder="Image URL (optional)"
          value={form.image} onChange={handleChange} />

        <button type="submit">Add Property</button>
        {message && <p>{message}</p>}
      </form>

      <h3 className="admin-list-title">Manage Existing Properties</h3>

      <div className="admin-list">
        {properties.map((p) => (
          <div className="admin-item" key={p.id}>
            <div>
              <strong>{p.title}</strong>
              <p>{p.city} — ₹{Number(p.price).toLocaleString("en-IN")}</p>
            </div>
            <button className="delete-btn" onClick={() => handleDelete(p.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Admin;
