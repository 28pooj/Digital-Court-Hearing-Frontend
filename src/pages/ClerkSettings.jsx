import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FaHome, 
  FaBell, 
  FaLock, 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaSearch, 
  FaSave,
} from "react-icons/fa";
import "../styles/clerk-dashboard.scss";
import "../styles/common-settings.scss";

const ClerkSettings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    name: "Mr. Ramesh Clerk",
    email: "ramesh.clerk@delhicourt.in",
    phone: "+91 98765 43210",
    designation: "Court Clerk",
    twoFactorAuth: false,
    language: "English",
    timezone: "Asia/Kolkata (IST)",
    theme: "Light",
    notifications: {
      email: true,
      sms: false,
      caseUpdates: true,
      verificationAlerts: true,
    },
  });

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
                  Update your personal information and clerk designation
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
                      <h4>Verification Alerts</h4>
                      <p>Get notified about new verification requests</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        name="verificationAlerts"
                        checked={formData.notifications.verificationAlerts}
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
  );
};

export default ClerkSettings;
