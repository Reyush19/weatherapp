import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <NavLink className="nav-brand" to="/" aria-label="Atmos home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="20" cy="11" r="6" />
            <path d="M22 24H10a5 5 0 1 1 1-9.9A8 8 0 0 1 26 17a3.5 3.5 0 0 1-4 7Z" />
          </svg>
        </span>
        <span className="brand-name">Atmos</span>
      </NavLink>
      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/about">
          About
        </NavLink>
        <NavLink to="/contact">
          Contact
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;