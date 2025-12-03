import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../../data/navLinks.js";

function SidebarNav() {
  const location = useLocation();

  return (
    <nav className="nav-group">
      {NAV_LINKS.map((link) => {
        const isActive = location.pathname === link.path;
        return (
          <Link
            key={link.id}
            to={link.path}
            className={`nav-link ${isActive ? "active" : ""}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={link.iconPath} fillRule={link.iconFillRule} clipRule={link.iconClipRule} />
            </svg>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export default SidebarNav;


