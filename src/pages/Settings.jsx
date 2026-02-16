import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  FaBell, 
  FaLock, 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaSave,
  FaFileAlt,
  FaCalendarDay,
  FaUpload,
  FaVideo,
  FaCog,
  FaSearch,
  FaSignOutAlt,
  FaHome,
} from "react-icons/fa";
import "../styles/judge-dashboard.scss";
import "../styles/common-settings.scss";
import courtLogo from '../assets/jus.jpg.jpeg';
const Settings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    name: "Justice Rajesh Kumar Sharma",
    email: "rajesh.sharma@delhicourt.in",
    phone: "+91 98765 43210",
    designation: "District Court Judge",
    twoFactorAuth: true,
    language: "English",
    timezone: "Asia/Kolkata (IST)",
    theme: "Dark",
    notifications: {
      email: true,
      sms: false,
      caseUpdates: true,
      hearingReminders: true,
    },
  });

  const handleLogout = () => {
    navigate("/login");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [name]: checked,
      },
    }));
  };

  const handleSave = () => {
    console.log("Saving settings:", formData);
    alert("Settings saved successfully!");
  };

  return (
    <div className="judge-dashboard">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
                                         <img src={courtLogo} alt="Court Logo" className="sidebar-logo-img" />
                                         <span className="sidebar-logo-text">JusticeLink</span>
                                        </div>
        </div>

        <nav className="sidebar-nav">
          <Link to="/judge-dashboard" className="nav-item">
            <FaFileAlt className="nav-icon" />
            <span>Dashboard</span>
          </Link>
          <Link to="/judge-dashboard/calendar" className="nav-item">
            <FaCalendarDay className="nav-icon" />
            <span>Calendar View</span>
          </Link>
          <Link to="/judge-dashboard/scheduled" className="nav-item">
            <FaCalendarDay className="nav-icon" />
            <span>Scheduled Cases</span>
          </Link>
          <Link to="/judge-dashboard/upload" className="nav-item">
            <FaUpload className="nav-icon" />
            <span>Upload Judgment</span>
          </Link>
          <Link to="/judge-dashboard/virtual-court" className="nav-item">
            <FaVideo className="nav-icon" />
            <span>Virtual Court</span>
          </Link>
          <Link to="/judge-dashboard/profile" className="nav-item" data-profile="true">
            <FaUser className="nav-icon" />
            <span>Profile</span>
          </Link>
          <Link to="/judge-dashboard/settings" className="nav-item active">
            <FaCog className="nav-icon" />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="sidebar-footer">
          <div className="judge-info-card">
            <div className="judge-avatar">JRK</div>
            <div className="judge-details">
              <p className="judge-name">Justice Rajesh...</p>
              <p className="judge-title">Hon'ble Judge</p>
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
            <Link to="/judge-dashboard" className="back-to-home-btn">
              <FaHome />
            </Link>
            <h1>JusticeLink</h1>
          </div>
          <div className="header-right">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="notification-btn" title="Notifications">
              <FaBell />
              <span className="notification-badge">3</span>
            </button>
          </div>
        </header>


        <div className="settings-page-embedded">
          <div className="settings-container">
          <h1 className="settings-page-title">Settings</h1>
          {/* Tabs */}
          <div className="settings-tabs">
            <button
              className={`tab-btn ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              <FaUser />
              <span>Profile</span>
            </button>
            <button
              className={`tab-btn ${activeTab === "notifications" ? "active" : ""}`}
              onClick={() => setActiveTab("notifications")}
            >
              <FaBell />
              <span>Notifications</span>
            </button>
            <button
              className={`tab-btn ${activeTab === "security" ? "active" : ""}`}
              onClick={() => setActiveTab("security")}
            >
              <FaLock />
              <span>Security</span>
            </button>
          </div>

          {/* Content */}
          <div className="settings-content">
            {activeTab === "profile" && (
              <div className="settings-section">
                <h2>Profile Information</h2>
                <p className="section-description">
                  Update your personal information and designation
                </p>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <div className="input-with-icon">
                      <FaUser className="input-icon" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="designation">Designation</label>
                    <div className="input-with-icon">
                      <FaUser className="input-icon" />
                      <input
                        type="text"
                        id="designation"
                        name="designation"
                        value={formData.designation}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <div className="input-with-icon">
                      <FaEnvelope className="input-icon" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <div className="input-with-icon">
                      <FaPhone className="input-icon" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>

                <h3 style={{ marginTop: '32px', marginBottom: '16px' }}>Preferences</h3>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="language">Language</label>
                    <select
                      id="language"
                      name="language"
                      value={formData.language}
                      onChange={handleInputChange}
                    >
                      <option>English</option>
                      <option>Hindi</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="timezone">Timezone</label>
                    <select
                      id="timezone"
                      name="timezone"
                      value={formData.timezone}
                      onChange={handleInputChange}
                    >
                      <option>Asia/Kolkata (IST)</option>
                      <option>UTC</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="theme">Theme</label>
                    <select
                      id="theme"
                      name="theme"
                      value={formData.theme}
                      onChange={handleInputChange}
                    >
                      <option>Light</option>
                      <option>Dark</option>
                    </select>
                  </div>
                </div>

                <button className="save-settings-btn" onClick={handleSave}>
                  <FaSave />
                  <span>Save Changes</span>
                </button>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="settings-section">
                <h2>Notification Preferences</h2>
                <p className="section-description">
                  Manage how you receive notifications
                </p>

                <div className="notification-settings">
                  <div className="notification-item">
                    <div>
                      <h4>Email Notifications</h4>
                      <p>Receive notifications via email</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="email"
                        checked={formData.notifications.email}
                        onChange={handleNotificationChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="notification-item">
                    <div>
                      <h4>SMS Notifications</h4>
                      <p>Receive notifications via SMS</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="sms"
                        checked={formData.notifications.sms}
                        onChange={handleNotificationChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="notification-item">
                    <div>
                      <h4>Case Updates</h4>
                      <p>Get notified about case status changes</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="caseUpdates"
                        checked={formData.notifications.caseUpdates}
                        onChange={handleNotificationChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="notification-item">
                    <div>
                      <h4>Hearing Reminders</h4>
                      <p>Get notified about upcoming hearings</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="hearingReminders"
                        checked={formData.notifications.hearingReminders}
                        onChange={handleNotificationChange}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <button className="save-settings-btn" onClick={handleSave}>
                  <FaSave />
                  <span>Save Changes</span>
                </button>
              </div>
            )}

            {activeTab === "security" && (
              <div className="settings-section">
                <h2>Security Settings</h2>
                <p className="section-description">
                  Manage your account security and privacy
                </p>

                <div className="security-settings">
                  <div className="security-item">
                    <div>
                      <h4>Two-Factor Authentication</h4>
                      <p>Add an extra layer of security to your account</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={formData.twoFactorAuth}
                        onChange={(e) => setFormData({ ...formData, twoFactorAuth: e.target.checked })}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <button className="save-settings-btn" onClick={handleSave}>
                  <FaSave />
                  <span>Save Changes</span>
                </button>
              </div>
            )}
          </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
