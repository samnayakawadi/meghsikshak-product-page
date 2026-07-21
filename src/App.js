import { useState, useEffect } from "react";
import Footer from "./components/footer/Footer";
import Home from "./components/menu/home/Home";
import Navbar from "./components/navbar/Navbar";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark class to <html> for any Tailwind dark: utilities
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${darkMode ? "bg-gray-900" : "bg-white"}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Home darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;