import { NavLink } from "react-router-dom";
import "./Navbar.scss";

export default function Navbar() {
  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Intake", path: "/intake" },
    { name: "Clients", path: "/clients" },
    { name: "Help", path: "/help" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <span className="navbar__brand">[LOGO]</span>
      </div>

      <div className="navbar__links">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ? "navlink active" : "navlink"
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
