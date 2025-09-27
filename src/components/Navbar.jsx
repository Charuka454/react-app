import React, { useState, useEffect, useRef } from "react";
import { FaSun, FaMoon, FaBars, FaTimes, FaSearch } from "react-icons/fa";
import "./Navbar.css";

const Navbar = ({ theme, toggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const searchRef = useRef(null);

  useEffect(() => {
    if (searchActive && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchActive]);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("🔍 Searching:", searchValue);
    setSearchActive(false);
    setSearchValue("");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <a href="/" className="logo">Kandu Pinnawala</a>

        {/* Menu Icon for Mobile */}
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Desktop Nav Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/contact">Contact</a></li>

          {/* Search inside mobile menu */}
          <form onSubmit={handleSearch} className="mobile-search">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search..."
            />
            <button type="submit"><FaSearch /></button>
          </form>
        </ul>

        {/* Right Side Icons (Desktop Search + Theme Toggle) */}
        <div className="nav-actions">
          {/* Expanding Search */}
          <div className={`search ${searchActive ? "active" : ""}`}>
            <form onSubmit={handleSearch}>
              <input
                ref={searchRef}
                type="text"
                placeholder="Search..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </form>
            <span className="icon" onClick={() => setSearchActive(!searchActive)}>
              {searchActive ? <FaTimes /> : <FaSearch />}
            </span>
          </div>

          {/* Theme Toggle */}
          <span className="icon" onClick={toggleTheme}>
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;