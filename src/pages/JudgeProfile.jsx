import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaFileAlt,
  FaCalendarDay,
  FaUpload,
  FaVideo,
  FaUser,
  FaCog,
  FaSearch,
  FaSignOutAlt,
  FaGavel,
  FaEdit,
  FaPhone,
  FaEnvelope,
  FaIdCard,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaBriefcase,
  FaShieldAlt,
  FaSave,
  FaTimes,
  FaHome,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import "../styles/judge-profile.scss";
import courtLogo from '../assets/jus.jpg.jpeg';
const JudgeProfile = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({});
  
  const judgeData = {
    fullName: "Justice Rajesh Kumar Sharma",
    designation: "District Court Judge",
    courtName: "Delhi District Court",
    courtId: "JDG-2024-1523",
    jurisdiction: "Civil & Criminal Cases - Delhi NCR",
    yearsOfService: 15,
    assignedCases: 243,
    email: "rajesh.sharma@delhicourt.in",
    phone: "+91 98765 43210",
    officePhone: "+91 11 2345 6789",
    address: "District Court Complex, Tis Hazari, Delhi - 110054",
    status: "Active",
    qualification: "LLB, LLM - Delhi University",
    enrollment: "2009",
    barCouncil: "Bar Council of Delhi",
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  const handleEdit = () => {
    setEditedData({ ...judgeData });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({});
  };

  const handleSave = () => {
    // Update judgeData with editedData
    console.log("Saving profile:", editedData);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleInputChange = (field, value) => {
    setEditedData({ ...editedData, [field]: value });
  };

  return (
    <div className="profile-page">
      {/* Sidebar - Same as Dashboard */}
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
          <Link to="/judge-dashboard/profile" className="nav-item active" data-profile="true">
            <FaUser className="nav-icon" />
            <span>Profile</span>
          </Link>
          <Link to="/judge-dashboard/settings" className="nav-item">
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
      <main className="profile-main">
        {/* Header */}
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
                placeholder="Search by Case ID / Party Name"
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

        <div className="profile-content">
          <div className="profile-header-section">
            <h2>Judge Profile</h2>
            {!isEditing ? (
              <button className="edit-profile-btn" onClick={handleEdit}>
                <FaEdit />
                <span>Edit Profile</span>
              </button>
            ) : (
              <div className="profile-actions">
                <button className="save-profile-btn" onClick={handleSave}>
                  <FaSave />
                  <span>Save</span>
                </button>
                <button className="cancel-profile-btn" onClick={handleCancel}>
                  <FaTimes />
                  <span>Cancel</span>
                </button>
              </div>
            )}
          </div>

          {/* Profile Header Card */}
          <div className="profile-header-card">
            <div className="profile-photo-section">
              <div className="profile-photo">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces" alt="Judge" />
              </div>
            </div>
            
            <div className="profile-info-section">
              {isEditing ? (
                <>
                  <input
                    type="text"
                    className="profile-edit-input"
                    value={editedData.fullName || judgeData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                  />
                  <input
                    type="text"
                    className="profile-edit-input"
                    value={editedData.designation || judgeData.designation}
                    onChange={(e) => handleInputChange("designation", e.target.value)}
                  />
                  <input
                    type="text"
                    className="profile-edit-input"
                    value={editedData.courtName || judgeData.courtName}
                    onChange={(e) => handleInputChange("courtName", e.target.value)}
                  />
                </>
              ) : (
                <>
                  <h1 className="profile-name">{judgeData.fullName}</h1>
                  <p className="profile-designation">{judgeData.designation}</p>
                  <p className="profile-court">{judgeData.courtName}</p>
                </>
              )}
              <div className="profile-stats">
                <div className="stat-box">
                  <div className="stat-value">{judgeData.yearsOfService}</div>
                  <div className="stat-label">Years of Service</div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">{judgeData.assignedCases}</div>
                  <div className="stat-label">Assigned Cases</div>
                </div>
                <div className="stat-box">
                  <div className="stat-value status-active">
                    {judgeData.status}
                  </div>
                  <div className="stat-label">Status</div>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="info-grid">
            <div className="info-card">
              <h3>Professional Details</h3>
              <div className="info-row">
                <FaBriefcase className="info-icon" />
                <div className="info-content">
                  <label>Court Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="info-edit-input"
                      value={editedData.courtName || judgeData.courtName}
                      onChange={(e) => handleInputChange("courtName", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.courtName}</p>
                  )}
                </div>
              </div>
              <div className="info-row">
                <FaIdCard className="info-icon" />
                <div className="info-content">
                  <label>Court ID</label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="info-edit-input"
                      value={editedData.courtId || judgeData.courtId}
                      onChange={(e) => handleInputChange("courtId", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.courtId}</p>
                  )}
                </div>
              </div>
              <div className="info-row">
                <FaMapMarkerAlt className="info-icon" />
                <div className="info-content">
                  <label>Jurisdiction</label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="info-edit-input"
                      value={editedData.jurisdiction || judgeData.jurisdiction}
                      onChange={(e) => handleInputChange("jurisdiction", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.jurisdiction}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="info-card">
              <h3>Contact Information</h3>
              <div className="info-row">
                <FaEnvelope className="info-icon" />
                <div className="info-content">
                  <label>Official Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      className="info-edit-input"
                      value={editedData.email || judgeData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.email}</p>
                  )}
                </div>
              </div>
              <div className="info-row">
                <FaPhone className="info-icon" />
                <div className="info-content">
                  <label>Mobile Number</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      className="info-edit-input"
                      value={editedData.phone || judgeData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.phone}</p>
                  )}
                </div>
              </div>
              <div className="info-row">
                <FaPhone className="info-icon" />
                <div className="info-content">
                  <label>Office Phone</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      className="info-edit-input"
                      value={editedData.officePhone || judgeData.officePhone}
                      onChange={(e) => handleInputChange("officePhone", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.officePhone}</p>
                  )}
                </div>
              </div>
              <div className="info-row">
                <FaMapMarkerAlt className="info-icon" />
                <div className="info-content">
                  <label>Office Address</label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="info-edit-input"
                      value={editedData.address || judgeData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.address}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="info-card">
              <h3>Qualifications</h3>
              <div className="info-row">
                <FaBriefcase className="info-icon" />
                <div className="info-content">
                  <label>Education</label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="info-edit-input"
                      value={editedData.qualification || judgeData.qualification}
                      onChange={(e) => handleInputChange("qualification", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.qualification}</p>
                  )}
                </div>
              </div>
              <div className="info-row">
                <FaIdCard className="info-icon" />
                <div className="info-content">
                  <label>Bar Council Registration</label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="info-edit-input"
                      value={editedData.barCouncil || judgeData.barCouncil}
                      onChange={(e) => handleInputChange("barCouncil", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.barCouncil}</p>
                  )}
                </div>
              </div>
              <div className="info-row">
                <FaCalendarDay className="info-icon" />
                <div className="info-content">
                  <label>Enrollment Year</label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="info-edit-input"
                      value={editedData.enrollment || judgeData.enrollment}
                      onChange={(e) => handleInputChange("enrollment", e.target.value)}
                    />
                  ) : (
                    <p>{judgeData.enrollment}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default JudgeProfile;
