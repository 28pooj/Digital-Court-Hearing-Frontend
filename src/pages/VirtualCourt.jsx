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
  FaCheckCircle,
  FaPhoneAlt,
  FaHome,
  FaArrowLeft,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import "../styles/virtual-court.scss";
import courtLogo from '../assets/jus.jpg.jpeg';
const VirtualCourt = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const hearings = [
    {
      id: 1,
      caseNo: "HC/2026/0234",
      type: "Civil Case",
      title: "Property Dispute: Kumar vs Singh",
      time: "10:00 AM",
      date: "12 May 2026",
      lawyer: "Rakesh Malhotra for Mehta",
      lawyer2: "Her. Priya Sharma for Arora",
      roomStatus: "will be available shortly",
    },
    {
      id: 2,
      caseNo: "HC/2026/0236",
      type: "Family Law",
      title: "Divorce Case: Mehta vs Arora",
      time: "1:00 PM",
      date: "12 May 2026",
      lawyer: "Rakesh Malhotra for Mehta",
      lawyer2: "Her. Priya Sharma for Arora",
      roomStatus: "will be available shortly",
    },
    {
      id: 3,
      caseNo: "HC/2026/0312",
      type: "Civil Case",
      title: "Sharma vs Tiwari",
      time: "1:00 PM",
      date: "12 May 2026",
      lawyer: "Adv. Rakesh Sinha for Sharma",
      roomStatus: "will be available shortly",
    },
    {
      id: 4,
      caseNo: "HC/2026/0145",
      type: "Criminal Case",
      title: "Criminal Case: State vs Roy",
      time: "3:00 PM",
      date: "12 May 2026",
      lawyer: "Adv. Anil Deshmukh for Theft, assault",
      lawyer2: "Mr. Sunil Roy",
      roomStatus: "will be available shortly",
    },
    {
      id: 5,
      caseNo: "HC/2026/0234",
      type: "Civil Case",
      title: "Property Dispute: Kumar vs Singh",
      time: "10:00 AM",
      date: "12 May 2026",
      roomStatus: "will be available shortly, please be prepared to join",
    },
  ];

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  return (
    <div className="virtual-court-page">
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
      <main className="virtual-court-main">
        <header className="virtual-court-header">
          <div className="header-left">
             <Link to="/judge-dashboard" className="back-to-home-btn">
              <FaHome />
            </Link>
            <h1>Virtual Court</h1>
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

        {/* Info Card */}
        <div className="virtual-court-info">
          <div className="info-icon">
            <FaVideo />
          </div>
          <div className="info-content">
            <h2>Today's Virtual Hearings</h2>
            <p>Please click "Join Hearing" to par ticipate in the virtual court session. Ensure you have a stable internet connection, camera, and microphone enabled for the hearing.</p>
          </div>
        </div>

        {/* Date Header */}
        <div className="hearing-date-header">
          <h3>Tuesday, 12 May 2026</h3>
        </div>

        {/* Hearings Grid */}
        <div className="hearings-grid">
          {hearings.map((hearing) => (
            <div key={hearing.id} className="hearing-card">
              <div className="card-header">
                <span className="case-type-badge">{hearing.type}</span>
                <span className="case-number">{hearing.caseNo}</span>
              </div>
              <h3 className="case-title">{hearing.title}</h3>
              <div className="hearing-details">
                <div className="detail">
                  <FaCalendarDay className="icon" />
                  <span className="time">{hearing.time} AM</span>
                </div>
              </div>
              {hearing.lawyer && (
                <div className="lawyer-info">
                  <p>
                    <strong>Lawyer:</strong> {hearing.lawyer}
                  </p>
                </div>
              )}
              {hearing.lawyer2 && (
                <div className="lawyer-info">
                  <p>{hearing.lawyer2}</p>
                </div>
              )}
              <div className="room-status">
                <p>Hearing room {hearing.roomStatus}.</p>
              </div>
              <button 
                className="join-hearing-btn"
                onClick={() => navigate(`/judge-dashboard/join-hearing/${hearing.id}`)}
              >
                <FaPhoneAlt />
                <span>Join Hearing</span>
              </button>
            </div>
          ))}
        </div>
      </main>

    </div>
  );
};

export default VirtualCourt;
