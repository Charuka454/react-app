// App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  const [theme, setTheme] = useState("light");
  useEffect(()=>{ document.body.setAttribute("data-theme",theme) },[theme]);

  return (
    <Router>
      <Navbar theme={theme} toggleTheme={() => setTheme(theme==="light"?"dark":"light")} />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
      <Footer />
    </Router>
  );
}
export default App;