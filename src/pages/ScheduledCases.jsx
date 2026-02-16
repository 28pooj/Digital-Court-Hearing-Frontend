import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaFileAlt, FaCalendarDay, FaUpload, FaVideo, FaUser, FaCog, FaClock, FaSignOutAlt, FaSearch, FaCheckCircle, FaHome, FaBell, FaChartBar } from "react-icons/fa";
import "../styles/scheduled-cases.scss";
import courtLogo from '../assets/jus.jpg.jpeg';
const ScheduledCases = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    caseType: "All Cases",
    dateFrom: "12 May 2026",
    dateTo: "16 May 2026",
    priority: "All"
  });
  const [searchQuery, setSearchQuery] = useState("");

  // const judgeData = {
  //   fullName: "Justice Rajesh Sharma",
  //   courtName: "Delhi District Court",
  //   status: "Active",
  // };

  const cases = [
    { caseNo: "HC/2026/0234", date: "12 May 2026", time: "10:00 AM", type: "Property Dispute – Kumar vs Singh", parties: "Kumar vs Singh", priority: "Low", status: "Scheduled", caseType: "Civil Cases" },
    { caseNo: "HC/2026/0236", date: "13 May 2026", time: "1:00 PM", type: "Divorce Case: Mehta vs Arora", parties: "Mehta vs Arora", priority: "High", status: "Scheduled", caseType: "Civil Cases" },
    { caseNo: "HC/2026/0326", date: "13 May 2026", time: "11:30 AM", type: "Contract Dispute", parties: "Gupta vs Rao", priority: "Moderate", status: "Scheduled", caseType: "Contract Disputes" },
    { caseNo: "HC/2026/0350", date: "14 May 2026", time: "10:00 AM", type: "Civil Case", parties: "Sharma vs Tiwari", priority: "High", status: "Scheduled", caseType: "Civil Cases" },
    { caseNo: "HC/2026/0334", date: "15 May 2026", time: "9:00 AM", type: "Criminal Case", parties: "Theft", priority: "Moderate", status: "Scheduled", caseType: "Criminal Cases" },
    { caseNo: "HC/2026/0312", date: "11 May 2026", time: "11:00 AM", type: "Contract Dispute", parties: "Verma vs Patil", priority: "High", status: "Scheduled", caseType: "Contract Disputes" },
    { caseNo: "HC/2026/0331", date: "15 May 2026", time: "10:00 AM", type: "Criminal", parties: "Adv. Vikram Patel", priority: "Moderate", status: "Scheduled", caseType: "Criminal Cases" },
    { caseNo: "HC/2026/0394", date: "15 May 2026", time: "09:00 AM", type: "Criminal Case", parties: "Adv. Sandeep Kaul", priority: "Low", status: "Scheduled", caseType: "Criminal Cases" },
    { caseNo: "HC/2026/0312", date: "11 May 2026", time: "11:00 AM", type: "Contract Dispute", parties: "Verma vs Patil", priority: "Moderate", status: "Scheduled", caseType: "Contract Disputes" },
    { caseNo: "HC/2026/0331", date: "16 May 2026", time: "10:00 AM", type: "Civil Case", parties: "Lakshmi vs Sharma", priority: "High", status: "Scheduled", caseType: "Civil Cases" },
    { caseNo: "HC/2026/0321", date: "16 May 2026", time: "3:00 PM", type: "Criminal Case", parties: "Adv. Karan Mehta", priority: "High", status: "Scheduled", caseType: "Criminal Cases" },
  ];

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  const handleApplyFilters = () => {
    // Filters are already applied via the filtering logic below
    // This is just a confirmation button for the user
    console.log("Filters applied:", filters);
  };

  const getFilteredCases = () => {
    return cases.filter(caseItem => {
      const matchType = filters.caseType === "All Cases" || caseItem.caseType === filters.caseType;
      const matchPriority = filters.priority === "All" || caseItem.priority === filters.priority;
      const matchSearch = searchQuery === "" || 
                         caseItem.caseNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         caseItem.parties.toLowerCase().includes(searchQuery.toLowerCase());
      return matchType && matchPriority && matchSearch;
    });
  };

  return (
    <div className="scheduled-cases-page">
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
          <Link to="/judge-dashboard/scheduled" className="nav-item active">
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
      <main className="scheduled-main">
        <header className="scheduled-header">
          <div className="header-title-section">
            <Link to="/judge-dashboard" className="back-to-home-btn">
              <FaHome />
            </Link>
            <h1>Scheduled Cases</h1>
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

        {/* Filters */}
        <div className="filters-container">
          <select className="filter-select" value={filters.caseType} onChange={(e) => setFilters({...filters, caseType: e.target.value})}>
            <option>All Cases</option>
            <option>Civil Cases</option>
            <option>Criminal Cases</option>
            <option>Contract Disputes</option>
          </select>
          
          <div className="date-filter">
            <label>From:</label>
            <input type="text" value={filters.dateFrom} className="date-input" onChange={(e) => setFilters({...filters, dateFrom: e.target.value})} />
          </div>
          
          <div className="date-filter">
            <label>To:</label>
            <input type="text" value={filters.dateTo} className="date-input" onChange={(e) => setFilters({...filters, dateTo: e.target.value})} />
          </div>
          
          <div className="priority-filter">
            <label>Priority:</label>
            <select className="filter-select" value={filters.priority} onChange={(e) => setFilters({...filters, priority: e.target.value})}>
              <option>All</option>
              <option>High</option>
              <option>Moderate</option>
              <option>Low</option>
            </select>
          </div>
          
          <button className="apply-filters-btn" onClick={handleApplyFilters}>Apply Filters</button>
        </div>

        {/* Cases Table */}
        <div className="cases-table-container">
          <table className="cases-table">
            <thead>
              <tr>
                <th>CASE NUMBER</th>
                <th>DATE</th>
                <th>HEARING TIME</th>
                <th>CASE TYPE</th>
                <th>PARTIES INVOLVED</th>
                <th>PRIORITY</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredCases().map((caseItem, index) => (
                <tr key={index}>
                  <td className="case-number-cell">{caseItem.caseNo}</td>
                  <td>{caseItem.date}</td>
                  <td>{caseItem.time}</td>
                  <td>{caseItem.type}</td>
                  <td>{caseItem.parties}</td>
                  <td>
                    <span className={`priority-badge ${caseItem.priority.toLowerCase()}`}>
                      {caseItem.priority}
                    </span>
                  </td>
                  <td>
                    <span className="status-badge">
                      <FaClock className="status-icon" />
                      {caseItem.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination">
          <span className="pagination-info">Showing 1-to {getFilteredCases().length} of {getFilteredCases().length} entries</span>
          <div className="pagination-controls">
            <button className="pagination-btn">&lt; Previous</button>
            <button className="pagination-btn active">1</button>
            <button className="pagination-btn">Next &gt;</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ScheduledCases;
