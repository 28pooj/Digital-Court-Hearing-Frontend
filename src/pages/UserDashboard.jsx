import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import {
  FaFileAlt,
  FaCheckSquare,
  FaGavel,
  FaCalendarDay,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaPlus,
  FaSearch,
  FaCog,
  FaHome,
  FaBell,
} from "react-icons/fa";
import NotificationPanel from "../components/NotificationPanel";
import { sharedNotifications } from "../data/notificationsData";
import "../styles/user-dashboard.scss";
import courtLogo from '../assets/jus.jpg.jpeg';

const UserDashboard = () => {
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
    <div className="user-dashboard">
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
            to="/user-dashboard" 
            className={`nav-item ${isActive("/user-dashboard") && location.pathname === "/user-dashboard" ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaFileAlt className="nav-icon" />
            <span>My Cases</span>
          </Link>
          <Link 
            to="/user-dashboard/documents" 
            className={`nav-item ${isActive("/user-dashboard/documents") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaCheckSquare className="nav-icon" />
            <span>Documents</span>
          </Link>
          <Link 
            to="/user-dashboard/judgments" 
            className={`nav-item ${isActive("/user-dashboard/judgments") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaGavel className="nav-icon" />
            <span>Judgments</span>
          </Link>
          <Link 
            to="/user-dashboard/hearing-schedule" 
            className={`nav-item ${isActive("/user-dashboard/hearing-schedule") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaCalendarDay className="nav-icon" />
            <span>Hearing Schedule</span>
          </Link>
          <Link 
            to="/user-dashboard/profile" 
            className={`nav-item ${isActive("/user-dashboard/profile") ? "active" : ""}`} 
            data-profile="true"
            onClick={() => setSidebarOpen(false)}
          >
            <FaUser className="nav-icon" />
            <span>Profile</span>
          </Link>
          <Link 
            to="/user-dashboard/settings" 
            className={`nav-item ${isActive("/user-dashboard/settings") ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FaCog className="nav-icon" />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="sidebar-actions">
          <button 
            className="file-new-case-btn"
            onClick={() => {
              navigate("/user-dashboard/file-new-case");
              setSidebarOpen(false);
            }}
          >
            <FaPlus />
            <span>File New Case</span>
          </button>
          <button 
            className="find-advocate-btn"
            onClick={() => navigate("/advocates")}
          >
            <FaSearch />
            <span>Find Advocate</span>
          </button>
        </div>

        <div className="sidebar-footer">
          <div className="user-info-card">
            <div className="user-avatar">RK</div>
            <div className="user-details">
              <p className="user-name">Ravi Kumar</p>
              <p className="user-title">User</p>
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

export default UserDashboard;
