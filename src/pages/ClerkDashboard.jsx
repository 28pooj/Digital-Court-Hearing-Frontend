import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import {
  FaCheckCircle,
  FaUpload,
  FaExclamationTriangle,
  FaBell,
  FaUser,
  FaSearch,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaCog,
  FaHome,
} from "react-icons/fa";
import NotificationPanel from "../components/NotificationPanel";
import { sharedNotifications } from "../data/notificationsData";
import "../styles/clerk-dashboard.scss";
import courtLogo from '../assets/jus.jpg.jpeg';

const ClerkDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    if (showNotifications) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [showNotifications]);

  return (
    <div className="clerk-dashboard">
      {/* Mobile Menu Toggle */}
      <button 
        className="mobile-menu-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        {sidebarOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
                <img src={courtLogo} alt="Court Logo" className="sidebar-logo-img" />
                     <span className="sidebar-logo-text">JusticeLink</span>
             </div>
        </div>

        <nav className="sidebar-nav">
          <Link 
            to="/clerk-dashboard" 
            className={`nav-item ${isActive("/clerk-dashboard") && location.pathname === "/clerk-dashboard" ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaCheckCircle className="nav-icon" />
            <span>Verification Requests</span>
          </Link>
          <Link 
            to="/clerk-dashboard/document-upload" 
            className={`nav-item ${isActive("/clerk-dashboard/document-upload") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaUpload className="nav-icon" />
            <span>Document Upload</span>
          </Link>
          <Link 
            to="/clerk-dashboard/data-validation" 
            className={`nav-item ${isActive("/clerk-dashboard/data-validation") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaExclamationTriangle className="nav-icon" />
            <span>Data Validation</span>
          </Link>
          <Link 
            to="/clerk-dashboard/notifications" 
            className={`nav-item ${isActive("/clerk-dashboard/notifications") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaBell className="nav-icon" />
            <span>Notifications</span>
          </Link>
          <Link 
            to="/clerk-dashboard/profile" 
            className={`nav-item ${isActive("/clerk-dashboard/profile") ? "active" : ""}`} 
            data-profile="true"
            onClick={() => setSidebarOpen(false)}
          >
            <FaUser className="nav-icon" />
            <span>Profile</span>
          </Link>
          <Link 
            to="/clerk-dashboard/settings" 
            className={`nav-item ${isActive("/clerk-dashboard/settings") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaCog className="nav-icon" />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="sidebar-footer">
          <div className="clerk-info-card">
            <div className="clerk-avatar">MRC</div>
            <div className="clerk-details">
              <p className="clerk-name">Mr. Ramesh Cl...</p>
              <p className="clerk-title">Court Clerk</p>
            </div>
            <button className="logout-btn-sidebar" onClick={handleLogout} title="Logout">
              <FaSignOutAlt className="logout-icon-sidebar" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-left">
            <Link to="/" className="back-to-home-btn">
              <FaHome />
            </Link>
            <h1>JusticeLink</h1>
          </div>
          <div className="header-right">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search by Case ID / Party Name"
                className="search-input"
                aria-label="Search by Case ID or party name"
              />
            </div>
            <div className="notification-wrapper" ref={notificationRef}>
              <button
                type="button"
                className="notification-btn"
                title="Notifications"
                onClick={() => setShowNotifications((prev) => !prev)}
                aria-expanded={showNotifications}
              >
                <FaBell />
                <span className="notification-badge">{sharedNotifications.length}</span>
              </button>
              <NotificationPanel
                notifications={sharedNotifications}
                isOpen={showNotifications}
                onClose={() => setShowNotifications(false)}
              />
            </div>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
};

export default ClerkDashboard;
