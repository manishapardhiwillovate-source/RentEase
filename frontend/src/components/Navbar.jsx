
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">RentEase<span>.</span></Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/admin" className="admin-link">Admin Panel</Link>
      </div>
    </nav>
  );
}

export default Navbar;
