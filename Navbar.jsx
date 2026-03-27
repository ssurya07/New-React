import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1>Navbar</h1>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>

      </div>
    </nav>
  );
}

export default Navbar;