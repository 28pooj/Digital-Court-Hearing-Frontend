import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaVideo,
  FaMicrophone,
  FaVideoSlash,
  FaMicrophoneSlash,
  FaCheck,
  FaSearch,
  FaSignOutAlt,
  FaExclamationTriangle,
  FaFileAlt,
  FaCalendarDay,
  FaUpload,
  FaUser,
  FaCog,
} from "react-icons/fa";
import "../styles/join-hearing.scss";
import courtLogo from '../assets/jus.jpg.jpeg';
const JoinHearing = () => {
  const navigate = useNavigate();
  const [cameraOn, setCameraOn] = useState(true);
  const [microphoneOn, setMicrophoneOn] = useState(true);
  const [readyToJoin, setReadyToJoin] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const caseDetails = {
    caseNo: "HC/2026/0234",
    type: "Civil Case",
    title: "Property Dispute: Kumar vs Singh",
    description: "Hearing for a property dispute.",
    scheduledTime: "Tuesday, 12 May 2026 at 10:00 AM",
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/login");
    }
  };

  const handleBack = () => {
    navigate("/judge-dashboard/virtual-court");
  };

  const handleJoinHearing = () => {
    if (readyToJoin) {
      // Navigate to Virtual Court with case info
      navigate("/judge-dashboard/virtual-court", { state: { caseDetails } });
    }
  };

  return (
    <div className="join-hearing-page">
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
          <Link to="/judge-dashboard/virtual-court" className="nav-item active">
            <FaVideo className="nav-icon" />
            <span>Virtual Court</span>
          </Link>
          <Link to="/judge-dashboard/profile" className="nav-item">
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
      <main className="join-hearing-main">
        <header className="join-hearing-header">
          <div className="header-left">
            <h1>Join Hearing</h1>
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
          </div>
        </header>

        <div className="join-hearing-content">
          {/* Case Details */}
          <section className="case-details-section">
            <h2>Case Details</h2>
            <div className="case-details-card">
              <div className="case-header-info">
                <span className="case-icon">📋</span>
                <div className="case-info">
                  <span className="case-number">{caseDetails.caseNo}</span>
                  <span className="case-type-badge">{caseDetails.type}</span>
                </div>
              </div>
              <h3 className="case-title-large">{caseDetails.title}</h3>
              <p className="case-description">{caseDetails.description}</p>
              <div className="case-schedule">
                <span className="schedule-icon">⏰</span>
                <span>Scheduled for: {caseDetails.scheduledTime}</span>
              </div>
            </div>
          </section>

          {/* Setup Your Devices */}
          <section className="setup-devices-section">
            <h2>Setup Your Devices</h2>
            <div className="devices-grid">
              {/* Camera Section */}
              <div className="device-card">
                <h3>Camera</h3>
                <div className="camera-preview">
                  <img src="https://via.placeholder.com/400x300?text=Judge+Portrait" alt="Camera Preview" />
                </div>
                <select className="camera-select">
                  <option>Integrated Webcam</option>
                  <option>External Camera</option>
                </select>
                <div className="device-status">
                  <span className={`status-indicator ${cameraOn ? "working" : "off"}`}>
                    <FaCheck />
                  </span>
                  <span className="status-text">Camera is working</span>
                </div>
                <div className="device-controls">
                  <span>
                    <FaVideoSlash /> Turn Off Camera
                  </span>
                  <input
                    type="checkbox"
                    className="toggle-switch"
                    checked={cameraOn}
                    onChange={() => setCameraOn(!cameraOn)}
                  />
                </div>
              </div>

              {/* Microphone Section */}
              <div className="device-card">
                <h3>Microphone</h3>
                <select className="microphone-select">
                  <option>Built-in Microphone</option>
                  <option>External Microphone</option>
                </select>
                <div className="device-status">
                  <span className={`status-indicator ${microphoneOn ? "working" : "off"}`}>
                    <FaCheck />
                  </span>
                  <span className="status-text">Microphone is working</span>
                </div>
                <div className="device-controls">
                  <span>
                    <FaMicrophoneSlash /> Mute Microphone
                  </span>
                  <input
                    type="checkbox"
                    className="toggle-switch"
                    checked={microphoneOn}
                    onChange={() => setMicrophoneOn(!microphoneOn)}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Warning Message */}
          <div className="warning-message">
            <FaExclamationTriangle className="warning-icon" />
            <span>
              Ensure you are in a quiet environment and using a clear, professional background.
            </span>
          </div>

          {/* Ready to Join Checkbox */}
          <div className="ready-to-join">
            <input
              type="checkbox"
              id="readyCheckbox"
              checked={readyToJoin}
              onChange={() => setReadyToJoin(!readyToJoin)}
            />
            <label htmlFor="readyCheckbox">I am ready to join the hearing</label>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="back-btn" onClick={handleBack}>
              <FaArrowLeft /> Back
            </button>
            <button
              className="join-hearing-btn"
              onClick={handleJoinHearing}
              disabled={!readyToJoin}
            >
              <FaVideo /> Join Hearing
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default JoinHearing;
