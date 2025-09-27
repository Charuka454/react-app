// components/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaSun, FaMoon, FaBars, FaTimes, FaSearch } from "react-icons/fa";
import "./Navbar.css";

const Navbar = ({ theme, toggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef();

  useEffect(() => {
    if (searchActive && searchRef.current) searchRef.current.focus();
  }, [searchActive]);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">💻 CompShop</Link>

        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        </ul>

        <div className="nav-actions">
          <div className={`search ${searchActive ? "active" : ""}`}>
            <input
              ref={searchRef}
              type="text"
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span onClick={() => setSearchActive(!searchActive)}>
              {searchActive ? <FaTimes /> : <FaSearch />}
            </span>
          </div>

          <span onClick={toggleTheme}>
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;