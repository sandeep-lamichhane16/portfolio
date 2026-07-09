import React, { useEffect, useState } from "react";
import { useTheme } from "./ThemeContext";
import { Sun, Moon, Sparkles, Menu, X } from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section intersection detection
      const sections = ["home", "about", "skills", "projects", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 70, // Header height offset
        behavior: "smooth",
      });
      setActiveSection(id);
      setIsMenuOpen(false); // Close mobile drawer
    }
  };

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-container">
          <div className="logo" onClick={() => scrollToSection("home")} style={{ cursor: "pointer" }}>
            <Sparkles className="logo-icon" size={20} style={{ color: "var(--accent-start)" }} />
            <span>Sandeep<span className="gradient-text">.dev</span></span>
          </div>

          <nav className="nav-links">
            {navItems.map((item) => (
              <span
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`nav-link ${activeSection === item.id ? "active" : ""}`}
              >
                {item.label}
              </span>
            ))}

            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle visual theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </nav>

          {/* Mobile buttons */}
          <div style={{ display: "none" }} className="menu-btn-wrapper">
            {/* CSS override will make it flex on mobile */}
          </div>
          
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }} className="mobile-actions-wrapper">
            <button
              onClick={toggleTheme}
              className="theme-toggle mobile-only-toggle"
              aria-label="Toggle visual theme"
              style={{ display: "none" }}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown Panel using Framer Motion */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="mobile-menu open"
          >
            {navItems.map((item) => (
              <div
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`mobile-nav-link ${activeSection === item.id ? "active" : ""}`}
              >
                {item.label}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      <style>{`
        @media (max-width: 768px) {
          .mobile-only-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
};

