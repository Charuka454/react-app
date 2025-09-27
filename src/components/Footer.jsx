// components/Footer.jsx
import React from "react";
import "./Footer.css";

const Footer = () => (
  <footer className="footer">
    <p>© {new Date().getFullYear()} CompShop - All rights reserved</p>
  </footer>
);

export default Footer;