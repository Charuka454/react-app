import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <h1>Hello Modern Navbar 🌐</h1>
        <p>Resize your screen, try dark mode, search, and mobile menu!</p>
      </main>
    </>
  );
}

export default App;