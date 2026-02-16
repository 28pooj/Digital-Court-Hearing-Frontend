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
  FaCloudUploadAlt,
  FaHome,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import "../styles/upload-judgment.scss";
import courtLogo from '../assets/jus.jpg.jpeg';
const UploadJudgment = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    caseNumber: "",
    caseTitle: "",
    judgmentDate: "",
    judgmentFile: null,
    summary: "",
  });

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({
      ...prev,
      judgmentFile: file,
    }));
  };

  const handleChooseFile = () => {
    const fileInput = document.getElementById("judgmentFile");
    if (fileInput) {
      fileInput.click();
    }
  };

  const handleSubmit = () => {
    console.log("Uploading judgment:", formData);
    alert("Judgment uploaded successfully!");
  };

  const handleCancel = () => {
    setFormData({
      caseNumber: "",
      caseTitle: "",
      judgmentDate: "",
      judgmentFile: null,
      summary: "",
    });
  };

  return (
    <div className="upload-judgment-page">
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
          <Link to="/judge-dashboard/upload" className="nav-item active">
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
      <main className="upload-judgment-main">
        <header className="upload-judgment-header">
          <div className="header-left">
              <Link to="/judge-dashboard" className="back-to-home-btn">
              <FaHome />
            </Link>
            <h1>Upload Judgment</h1>
          </div>
          <div className="header-right">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search Cases"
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

        {/* Form */}
        <div className="upload-judgment-form">
          <p className="form-description">Upload the judgment document for the case in the fields below.</p>

          <div className="form-group">
            <label htmlFor="caseNumber">Case Number:</label>
            <input
              type="text"
              id="caseNumber"
              name="caseNumber"
              placeholder="Enter Case Number"
              value={formData.caseNumber}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="caseTitle">Case Title:</label>
            <input
              type="text"
              id="caseTitle"
              name="caseTitle"
              placeholder="Enter Case Title"
              value={formData.caseTitle}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="judgmentDate">Judgment Date:</label>
            <div className="date-input-wrapper">
              <FaCalendarDay className="date-icon" />
              <input
                type="text"
                id="judgmentDate"
                name="judgmentDate"
                placeholder="Select Date"
                value={formData.judgmentDate}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="judgmentFile">Upload Judgment File:</label>
            <div className="file-input-wrapper">
              <button type="button" className="choose-file-btn" onClick={handleChooseFile}>
                Choose File
              </button>
              <input
                type="file"
                id="judgmentFile"
                onChange={handleFileChange}
              />
              <span className="file-name">{formData.judgmentFile ? formData.judgmentFile.name : "No file chosen"}</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="summary">Summary / Notes:</label>
            <textarea
              id="summary"
              name="summary"
              placeholder="Enter summary or notes here..."
              value={formData.summary}
              onChange={handleInputChange}
              rows="6"
            ></textarea>
          </div>

          <div className="form-actions">
            <button className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
            <button className="upload-btn" onClick={handleSubmit}>
              <FaCloudUploadAlt />
              Upload Judgment
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UploadJudgment;
