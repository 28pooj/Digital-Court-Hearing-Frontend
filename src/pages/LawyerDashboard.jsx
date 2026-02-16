import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import {
  FaBriefcase,
  FaCalendarDay,
  FaClock,
  FaFileAlt,
  FaUser,
  FaSearch,
  FaGavel,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaCog,
  FaHome,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import NotificationPanel from "../components/NotificationPanel";
import { sharedNotifications } from "../data/notificationsData";
import "../styles/lawyer-dashboard.scss";
import courtLogo from '../assets/jus.jpg.jpeg';

const LawyerDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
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
    <div className="lawyer-dashboard">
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
            to="/lawyer-dashboard" 
            className={`nav-item ${isActive("/lawyer-dashboard") && location.pathname === "/lawyer-dashboard" ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaBriefcase className="nav-icon" />
            <span>My Cases</span>
          </Link>
          <Link 
            to="/lawyer-dashboard/hearing-schedule" 
            className={`nav-item ${isActive("/lawyer-dashboard/hearing-schedule") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaCalendarDay className="nav-icon" />
            <span>Hearing Schedule</span>
          </Link>
          <Link 
            to="/lawyer-dashboard/case-history" 
            className={`nav-item ${isActive("/lawyer-dashboard/case-history") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaClock className="nav-icon" />
            <span>Case History</span>
          </Link>
          <Link 
            to="/lawyer-dashboard/documents" 
            className={`nav-item ${isActive("/lawyer-dashboard/documents") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaFileAlt className="nav-icon" />
            <span>Documents</span>
          </Link>
          <Link 
            to="/lawyer-dashboard/calendar" 
            className={`nav-item ${isActive("/lawyer-dashboard/calendar") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaCalendarDay className="nav-icon" />
            <span>Calendar View</span>
          </Link>
          <Link 
            to="/lawyer-dashboard/profile" 
            className={`nav-item ${isActive("/lawyer-dashboard/profile") ? "active" : ""}`} 
            data-profile="true"
            onClick={() => setSidebarOpen(false)}
          >
            <FaUser className="nav-icon" />
            <span>Profile</span>
          </Link>
          <Link 
            to="/lawyer-dashboard/settings" 
            className={`nav-item ${isActive("/lawyer-dashboard/settings") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaCog className="nav-icon" />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="sidebar-footer">
          <div className="lawyer-info-card">
            <div className="lawyer-avatar">ASM</div>
            <div className="lawyer-details">
              <p className="lawyer-name">Adv. Sanjay M...</p>
              <p className="lawyer-title">Advocate</p>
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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

export default LawyerDashboard;
