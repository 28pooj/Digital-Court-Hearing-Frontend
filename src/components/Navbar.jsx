import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import "../styles/navbar.scss";
import courtLogo from '../assets/jus.jpg.jpeg';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isHomePage = location.pathname === "/";
    
    if (!isHomePage) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setScrolled(true);
      return;
    } 

    // On home page, show white navbar after scrolling
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    
    setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`navbar flex items-center justify-between gap-4 px-4 py-3 ${scrolled ? "navbar-scrolled" : ""}`}>
      <Link to="/" className="nav-left flex items-center">
        <div className="brand-info flex items-center gap-3">
          <img src={courtLogo} alt="Court Logo" className="navbar-logo object-cover flex-shrink-0" />
          <div className="brand-text flex flex-col gap-0.5">
            <h1>JusticeLink</h1>
            <span>Court Management System</span>
          </div>
        </div>
      </Link>

      <ul className={`nav-center flex items-center gap-6 ${mobileMenuOpen ? "mobile-menu-open" : ""}`}>
        <li>
          <Link
            to="/about"
            className={isActive("/about") ? "nav-link active" : "nav-linkk"}
            onClick={closeMobileMenu}
          >
            About
          </Link>
        </li>
        <li>
          <Link
            to="/laws"
            className={isActive("/laws") ? "nav-link active" : "nav-linkk"}
            onClick={closeMobileMenu}
          >
            Laws
          </Link>
        </li>
        <li>
          <Link
            to="/judges"
            className={isActive("/judges") ? "nav-link active" : "nav-linkk"}
            onClick={closeMobileMenu}
          >
            Judges
          </Link>
        </li>
        <li>
          <Link
            to="/advocates"
            className={isActive("/advocates") ? "nav-link active" : "nav-linkk"}
            onClick={closeMobileMenu}
          >
            Advocates
          </Link>
        </li>
        <li>
          <Link
            to="/reviews"
            className={isActive("/reviews") ? "nav-link active" : "nav-linkk"}
            onClick={closeMobileMenu}
          >
            Reviews
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className={isActive("/contact") ? "nav-link active" : "nav-linkk"}
            onClick={closeMobileMenu}
          >
            Contact
          </Link>
        </li>
      </ul>

      <div className={`nav-right flex items-center gap-4 ${mobileMenuOpen ? "mobile-menu-open" : ""}`}>
        <Link to="/login" className="login-btn-link">
          <button className="login-btn">Login</button>
        </Link>
        <Link to="/register" className="register-btn-link">
          <button className="register-btn">Register</button>
        </Link>
      </div>

      <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
        {mobileMenuOpen ? <HiX /> : <HiMenu />}
      </button>
    </nav>
  );
};

export default Navbar;
