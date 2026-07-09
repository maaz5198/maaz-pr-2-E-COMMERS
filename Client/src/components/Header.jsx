import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import UserContext from "../../context/user/UserContext";
import apiInstance from "../../api/apiInstance";

const Header = () => {
  const { user, isAuthenticated, isAdmin, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await apiInstance.post("/api/user/logout");
    } finally {
      logout();
      navigate("/login");
    }
  };

  const linkClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  const adminLinks = [
    ["/admin", "Dashboard", true],
    ["/admin/products", "Products"],
    ["/admin/categories", "Categories"],
    ["/admin/users", "Users"],
    ["/admin/orders", "Orders"],
    ["/admin/analytics", "Analytics"],
  ];

  const userLinks = [
    ["/", "Products", true],
    ["/categories", "Categories"],
    ...(isAuthenticated
      ? [
          ["/cart", "Cart"],
          ["/orders", "Orders"],
          ["/profile", "Profile"],
        ]
      : []),
  ];

  const navLinks = isAdmin ? adminLinks : userLinks;

  return (
    <nav className="navbar navbar-expand-lg app-navbar sticky-top" aria-label="Primary navigation">
      <div className="container app-navbar-inner">
        <Link className="navbar-brand" to={isAdmin ? "/admin" : "/"}>
          <span className="brand-mark" aria-hidden="true">
            {isAdmin ? "A" : "S"}
          </span>
          <span className="brand-copy">
            <span className="brand-title">{isAdmin ? "Store Admin" : "StyleMart"}</span>
            <span className="brand-subtitle">{isAdmin ? "Management" : "Commerce"}</span>
          </span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse app-nav-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav app-nav-list mx-lg-auto">
            {navLinks.map(([to, label, end]) => (
              <li className="nav-item" key={to}>
                <NavLink className={linkClass} to={to} end={Boolean(end)}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <ul className="navbar-nav app-actions">
            {!isAuthenticated ? (
              <>
                <li className="nav-item">
                  <NavLink className={linkClass} to="/signup">
                    Register
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} to="/login">
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary btn-sm nav-cta" to="/admin/login">
                    Admin Login
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <span className="nav-link user-chip">
                    {user?.name || "Profile"}
                  </span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-danger btn-sm nav-cta" type="button" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
