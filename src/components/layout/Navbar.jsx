
import { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  Flower2,
  Download,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

import AccessibilityPanel from "../accessibility/AccessibilityPanel";
import { useAccessibility } from "../../context/AccessibilityContext";

import "../../styles/navbar.css";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Experience", path: "/experience" },
  { label: "Projects", path: "/projects" },
  { label: "Cybersecurity", path: "/cybersecurity" },
  { label: "Certifications", path: "/certifications" },
  { label: "Education", path: "/education" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuButtonRef = useRef(null);

  const { preferences, updatePreference } = useAccessibility();

  const location = useLocation();

  const isDark = preferences.theme === "dark";

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  function toggleTheme() {
    updatePreference("theme", isDark ? "light" : "dark");
  }

  function handleKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  }

  return (
    <nav
      className="navbar"
      aria-label="Main navigation"
      onKeyDown={handleKeyDown}
    >
      {/* First row: Brand and controls */}

      <div className="navbar-top-row">

        <div className="navbar-balance" aria-hidden="true" />

        <NavLink
          to="/"
          className="navbar-brand"
          aria-label="Faozia's Secret Garden home"
          onClick={() => setMenuOpen(false)}
        >
          <Flower2 size={32} aria-hidden="true" />

          <span>Faozia's Secret Garden</span>
        </NavLink>

        <div className="navbar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Dark mode"
            aria-pressed={isDark}
          >
            {isDark ? (
              <Sun size={21} aria-hidden="true" />
            ) : (
              <Moon size={21} aria-hidden="true" />
            )}
          </button>

          <AccessibilityPanel />

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-toggle"
            aria-label={
              menuOpen ? "Close navigation" : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Second row: Navigation links */}

      <div
        id="main-navigation-links"
        className={`navbar-links ${menuOpen ? "open" : ""}`}
      >
        {navLinks.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}

        <NavLink
          to="/resume"
          className={({ isActive }) =>
            `resume-button ${isActive ? "active" : ""}`
          }
          onClick={() => setMenuOpen(false)}
        >
          <Download size={18} aria-hidden="true" />

          <span>Résumé</span>
        </NavLink>
      </div>
    </nav>
  );
}
