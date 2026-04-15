import { Link, useLocation } from "react-router-dom";
import "./styles.css";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h2 className="logo">Megatron</h2>

      <ul className="nav-links">
        <li>
          <Link className={location.pathname === "/" ? "active" : ""} to="/">
            Home
          </Link>
        </li>

        <li>
          <Link className={location.pathname === "/projects" ? "active" : ""} to="/projects">
            Projects
          </Link>
        </li>

        <li>
          <Link className={location.pathname === "/contact" ? "active" : ""} to="/contact">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;