
import { NavLink, Link } from "react-router-dom";

function Navbar({ favouritesCount }) {
  const getLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg sticky-top bg-white border-bottom shadow-sm py-3">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold">
          <span className="text-warning me-2">
            <i className="bi bi-egg-fried"></i>
          </span>
          RecipeHub
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <div className="navbar-nav ms-auto align-items-lg-center">
            <NavLink to="/" end className={getLinkClass}>
              Home
            </NavLink>

            <NavLink to="/recipes" className={getLinkClass}>
              Explore Recipes
            </NavLink>

            <NavLink to="/favourites" className={getLinkClass}>
              <i className="bi bi-heart me-1"></i>
              Favourites
              <span className="badge rounded-pill text-bg-warning ms-1">
                {favouritesCount}
              </span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
