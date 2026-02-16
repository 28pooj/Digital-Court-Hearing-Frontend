import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaFileAlt,
  FaCalendarDay,
  FaUpload,
  FaExclamationCircle,
  FaFilter,
  FaEye,
  FaDownload,
  FaVideo,
  FaUser,
  FaCog,
  FaSearch,
  FaSignOutAlt,
  FaGavel,
  FaPhone,
  FaEnvelope,
  FaIdCard,
  FaCheckCircle,
  FaHome,
  FaChartBar,
  FaBell,
  FaTimes,
} from "react-icons/fa";
import CaseDetailsModal from "../components/CaseDetailsModal";
import UploadJudgmentModal from "../components/UploadJudgmentModal";
import { sharedNotifications } from "../data/notificationsData";
import "../styles/judge-dashboard.scss";
import courtLogo from '../assets/jus.jpg.jpeg';

const JudgeDashboard = () => {
  const navigate = useNavigate();
  const [selectedCase, setSelectedCase] = useState(null);
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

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

  const todaysCases = [
    {
      id: 1,
      caseNo: "HC/2026/0234",
      title: "Property Dispute - Kumar vs Singh",
      type: "Civil",
      priority: "Low",
      lawyer: "Adv. Sunita Joshi",
      nextHearing: "2026-01-20",
      status: "Pending",
      petitioner: "Rajesh Kumar",
      respondent: "Amit Singh",
      documents: [
        { name: "Title Deed.pdf", id: 1 },
        { name: "Sale Agreement.pdf", id: 2 },
      ],
    },
  ];

  const allCases = [
    {
      caseNo: "SC/2026/0123",
      title: "State vs. Ramesh Kumar",
      type: "Criminal",
      nextHearing: "2026-01-15",
      status: "Ongoing",
      priority: "High",
      petitioner: "State of Maharashtra",
      respondent: "Ramesh Kumar",
      documents: [
        { name: "FIR Copy.pdf", id: 1 },
        { name: "Charge Sheet.pdf", id: 2 },
        { name: "Evidence Report.pdf", id: 3 },
        { name: "Witness Statements.pdf", id: 4 },
      ],
    },
    {
      caseNo: "HC/2026/0456",
      title: "ABC Corp vs. XYZ Ltd",
      type: "Commercial",
      nextHearing: "2026-01-15",
      status: "Pending",
      priority: "Medium",
      petitioner: "ABC Corporation",
      respondent: "XYZ Limited",
      documents: [
        { name: "Contract Agreement.pdf", id: 1 },
        { name: "Financial Records.pdf", id: 2 },
      ],
    },
    {
      caseNo: "SC/2026/0789",
      title: "Writ Petition - Public Interest",
      type: "Constitutional",
      nextHearing: "2026-01-18",
      status: "Ongoing",
      priority: "High",
      petitioner: "Citizens Forum",
      respondent: "State Government",
      documents: [
        { name: "Petition.pdf", id: 1 },
        { name: "Affidavit.pdf", id: 2 },
      ],
    },
    {
      caseNo: "HC/2026/0234",
      title: "Property Dispute - Kumar vs Singh",
      type: "Civil",
      nextHearing: "2026-01-20",
      status: "Pending",
      priority: "Low",
      petitioner: "Rajesh Kumar",
      respondent: "Amit Singh",
      documents: [
        { name: "Title Deed.pdf", id: 1 },
        { name: "Sale Agreement.pdf", id: 2 },
      ],
    },
  ];

  const handleCaseClick = (caseData) => {
    setSelectedCase(caseData);
    setShowCaseModal(true);
  };

  const handleUploadClick = (caseData) => {
    setSelectedCase(caseData);
    setShowUploadModal(true);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  const handleViewDocuments = (caseData, e) => {
    if (e) e.stopPropagation();
    setSelectedCase(caseData);
    setShowCaseModal(true);
  };

  const handleDownloadDocument = (caseData, e) => {
    if (e) e.stopPropagation();
    const SAMPLE_PDF_URL = "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf";
    caseData.documents.forEach((doc, i) => {
      fetch(SAMPLE_PDF_URL)
        .then((res) => res.blob())
        .then((blob) => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = doc.name || `document-${i + 1}.pdf`;
          link.click();
          URL.revokeObjectURL(url);
        })
        .catch(() => {
          const blob = new Blob(["Document: " + (doc.name || "document")], { type: "application/pdf" });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = doc.name || `document-${i + 1}.pdf`;
          link.click();
          URL.revokeObjectURL(url);
        });
    });
  };

  const handleJoinVirtualCourt = () => {
    navigate("/judge-dashboard/virtual-court");
  };

  const q = (searchQuery || "").trim().toLowerCase();
  const matchesSearch = (caseItem) => {
    if (!q) return true;
    const caseNo = (caseItem.caseNo || "").toLowerCase();
    const title = (caseItem.title || "").toLowerCase();
    const petitioner = (caseItem.petitioner || "").toLowerCase();
    const respondent = (caseItem.respondent || "").toLowerCase();
    return caseNo.includes(q) || title.includes(q) || petitioner.includes(q) || respondent.includes(q);
  };
  const filteredTodaysCases = todaysCases.filter(matchesSearch);
  const filteredAllCases = allCases.filter(matchesSearch);
  const notifications = sharedNotifications;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "priority-high";
      case "Medium":
        return "priority-medium";
      case "Low":
        return "priority-low";
      default:
        return "";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Ongoing":
        return "status-ongoing";
      case "Pending":
        return "status-pending";
      default:
        return "";
    }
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
          <Link to="/judge-dashboard" className="nav-item active">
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
                placeholder="Search by Case ID / Party Name"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
                aria-label="Search cases by Case ID or party name"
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
                <span className="notification-badge">{notifications.length}</span>
              </button>
              {showNotifications && (
                <div className="notifications-panel">
                  <div className="notifications-panel-header">
                    <h3>Notifications</h3>
                    <button type="button" className="notifications-close" onClick={() => setShowNotifications(false)} aria-label="Close">
                      <FaTimes />
                    </button>
                  </div>
                  <ul className="notifications-list">
                    {notifications.map((n) => (
                      <li key={n.id} className={`notification-item ${n.unread ? "unread" : ""}`}>
                        <strong>{n.title}</strong>
                        <p>{n.text}</p>
                        <span className="notification-time">{n.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="page-title-section">
          <div className="title-with-back">
            <h2>Dashboard</h2>
            <p className="date-text">Tuesday, 20 January 2026</p>
          </div>
          <div className="section-actions">
            <button
              className="analytics-cta-btn"
              onClick={() => navigate("/judge-dashboard/analytics")}
            >
              <FaChartBar />
              <span>Analytics</span>
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">
              <FaFileAlt />
            </div>
            <div className="stat-content">
              <h3>4</h3>
              <p>Total Cases</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <FaCalendarDay />
            </div>
            <div className="stat-content">
              <h3>1</h3>
              <p>Today's Hearings</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <FaUpload />
            </div>
            <div className="stat-content">
              <h3>2</h3>
              <p>Pending Judgments</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon red">
              <FaExclamationCircle />
            </div>
            <div className="stat-content">
              <h3>2</h3>
              <p>High Priority</p>
            </div>
          </div>
        </div>

        {/* Today's Cases */}
        <section className="todays-cases">
          <div className="section-header">
            <div className="section-title">
              <FaCalendarDay className="title-icon" />
              <h2>Today's Cases</h2>
            </div>
            <p className="section-subtitle">Cases scheduled for today</p>
          </div>

          <div className="cases-list">
            {filteredTodaysCases.length === 0 && q ? (
              <p className="no-results-message">No cases match &quot;{searchQuery.trim()}&quot;</p>
            ) : null}
            {filteredTodaysCases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="case-card"
                onClick={() => handleCaseClick(caseItem)}
              >
                <div className="case-header">
                  <h3>{caseItem.caseNo}</h3>
                  <span className={`priority-badge ${getPriorityColor(caseItem.priority)}`}>
                    {caseItem.priority}
                  </span>
                </div>
                <p className="case-title">{caseItem.title}</p>
                <p className="case-type">{caseItem.type}</p>
                <div className="case-footer">
                  <p className="case-lawyer">Lawyer: {caseItem.lawyer}</p>
                  <div className="case-actions">
                    <button
                      type="button"
                      className="case-action-btn view-btn"
                      onClick={(e) => handleViewDocuments(caseItem, e)}
                    >
                      <FaEye />
                      <span>View Document</span>
                    </button>
                    <button
                      type="button"
                      className="case-action-btn download-btn"
                      onClick={(e) => handleDownloadDocument(caseItem, e)}
                    >
                      <FaDownload />
                      <span>Download</span>
                    </button>
                    <button
                      type="button"
                      className="case-action-btn virtual-btn"
                      onClick={(e) => { e.stopPropagation(); handleJoinVirtualCourt(); }}
                    >
                      <FaVideo />
                      <span>Join Virtual Court</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </section>

        {/* All Assigned Cases */}
        <section className="all-cases">
          <div className="section-header">
            <div className="section-title">
              <FaFileAlt className="title-icon" />
              <h2>All Assigned Cases</h2>
            </div>
            <button className="filter-btn">
              <FaFilter />
              <span>Filter</span>
            </button>
          </div>

          <div className="table-container">
            <table className="cases-table">
              <thead>
                <tr>
                  <th>Case No.</th>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Next Hearing</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAllCases.length === 0 && q ? (
                  <tr>
                    <td colSpan={7} className="no-results-cell">No cases match &quot;{searchQuery.trim()}&quot;</td>
                  </tr>
                ) : null}
                {filteredAllCases.map((caseItem, index) => (
                  <tr key={index}>
                    <td className="case-number">{caseItem.caseNo}</td>
                    <td>{caseItem.title}</td>
                    <td>{caseItem.type}</td>
                    <td>{caseItem.nextHearing}</td>
                    <td>
                      <span className={`status-badge ${getStatusColor(caseItem.status)}`}>
                        {caseItem.status}
                      </span>
                    </td>
                    <td>
                      <span className={`priority-badge ${getPriorityColor(caseItem.priority)}`}>
                        {caseItem.priority}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button
                        className="action-btn"
                        onClick={() => handleCaseClick(caseItem)}
                        title="View Details"
                      >
                        <FaEye />
                      </button>
                      <button
                        className="action-btn"
                        onClick={() => handleUploadClick(caseItem)}
                        title="Upload Judgment"
                      >
                        <FaUpload />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>

      {/* Modals */}
      {showCaseModal && selectedCase && (
        <CaseDetailsModal
          caseData={selectedCase}
          onClose={() => {
            setShowCaseModal(false);
            setSelectedCase(null);
          }}
          onUploadJudgment={() => {
            setShowCaseModal(false);
            setShowUploadModal(true);
          }}
        />
      )}

      {showUploadModal && selectedCase && (
        <UploadJudgmentModal
          caseData={selectedCase}
          onClose={() => {
            setShowUploadModal(false);
            setSelectedCase(null);
          }}
        />
      )}
    </div>
  );
};

export default JudgeDashboard;
