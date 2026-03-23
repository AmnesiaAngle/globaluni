// src/App.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FixedHeroBackground from "./components/FixedHeroBackground";

import Home from "./pages/Home";
import Universities from "./pages/Universities";
import UniversityDetail from "./pages/UniversityDetail";
import HowItWorksPage from "./pages/HowItWorksPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import AboutUsPage from "./pages/AboutUsPage";
import ContactPage from "./pages/ContactPage";

import "@fortawesome/fontawesome-free/css/all.min.css";

export default function App() {
  const location = useLocation();

  // Determine if we show the hero (only on homepage)
  const showHero = location.pathname === "/";

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Navbar always on top */}
      <Navbar className="sticky top-0 z-50" />

      {/* Hero only on homepage */}
      {showHero && <FixedHeroBackground />}

      {/* Main content */}
      <main className="flex-1 relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/universities/:name" element={<UniversityDetail />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>

      {/* Footer always at bottom */}
      <Footer />
    </div>
  );
}
