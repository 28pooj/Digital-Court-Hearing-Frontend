import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaFileAlt, FaCalendarDay, FaUpload, FaVideo, FaUser, FaCog, FaChevronLeft, FaChevronRight, FaEye, FaDownload, FaSignOutAlt, FaSearch, FaCheckCircle, FaHome, FaBell, FaChartBar } from "react-icons/fa";
import "../styles/calendar-view.scss";
import courtLogo from '../assets/jus.jpg.jpeg';

const CalendarView = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1)); // May 2026
  const [viewMode, setViewMode] = useState("Month");
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 4, 12)); // May 12, 2026
  const [searchQuery, setSearchQuery] = useState("");

  // Sample case data
  const cases = [
    { id: 1, caseNo: "HC/2026/0345", type: "Criminal Case", title: "Theft", priority: "Moderate", date: new Date(2026, 4, 2), color: "#FFA500" },
    { id: 2, caseNo: "HC/2026/0335", type: "Criminal Case", title: "Theft", priority: "Moderate", date: new Date(2026, 4, 4), color: "#FFA500" },
    { id: 3, caseNo: "HC/2026/0312", type: "Contract Dispute", title: "Verma vs Patil", priority: "High", date: new Date(2026, 4, 8), color: "#DC2626" },
    { id: 4, caseNo: "HC/2026/0331", type: "Civil Case", title: "Lakhshim vs Sharma", priority: "Low", date: new Date(2026, 4, 11), color: "#22C55E" },
    { id: 5, caseNo: "HC/2026/0234", type: "Property Dispute", title: "Kumar vs Singh", priority: "Low", date: new Date(2026, 4, 12), time: "10:00 AM", lawyer: "Adv. Sunita Joshi" },
    { id: 6, caseNo: "HC/2026/0236", type: "Divorce Case", title: "Mehta vs Arora", priority: "High", date: new Date(2026, 4, 12), time: "13:00 PM", lawyer: "Adv. Rakesh Malhotra" },
    { id: 7, caseNo: "HC/2026/0236", type: "Divorce Case", title: "Mehta vs Arora", priority: "High", date: new Date(2026, 4, 12), time: "1:00 PM", lawyer: "Adv. Rakesh Malehotra" },
    { id: 8, caseNo: "HC/2026/0330", type: "Civil Case", title: "Sharma vs Tiwari", priority: "High", date: new Date(2026, 4, 16), color: "#DC2626" },
    { id: 9, caseNo: "HC/2026/0326", type: "Contract Dispute", title: "Gupta vs Rao", priority: "High", date: new Date(2026, 4, 19), color: "#DC2626" },
    { id: 10, caseNo: "HC/2026/0367", type: "Criminal Case", title: "Fraud", priority: "Moderate", date: new Date(2026, 4, 22), color: "#FFA500" },
    { id: 11, caseNo: "HC/2026/0348", type: "Property Dispute", title: "Mishra vs Yadav", priority: "Moderate", date: new Date(2026, 4, 24), color: "#FFA500" },
  ];

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sut"];

  const getCasesForDate = (day) => {
    return cases.filter(c => 
      c.date.getDate() === day && 
      c.date.getMonth() === currentDate.getMonth() &&
      c.date.getFullYear() === currentDate.getFullYear()
    );
  };

  const getCasesForSelectedDate = () => {
    return cases.filter(c => 
      c.date.getDate() === selectedDate.getDate() && 
      c.date.getMonth() === selectedDate.getMonth() &&
      c.date.getFullYear() === selectedDate.getFullYear() &&
      c.time
    );
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  };

  return (
    <div className="calendar-page">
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
          <Link to="/judge-dashboard/calendar" className="nav-item active">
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
      <main className="calendar-main">
        <header className="calendar-header">
          <div className="header-title-section">
            <Link to="/judge-dashboard" className="back-to-home-btn">
              <FaHome />
            </Link>
            <h1>Calendar View</h1>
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

        {/* Calendar Controls */}
        <div className="calendar-controls">
          <div className="calendar-navigation">
            <button className="nav-btn" onClick={handlePrevMonth}>
              <FaChevronLeft />
            </button>
            <button className="today-btn" onClick={handleToday}>Today</button>
            <button className="nav-btn" onClick={handleNextMonth}>
              <FaChevronRight />
            </button>
          </div>
          
          <h2 className="calendar-month">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
          
          <div className="view-controls">
            <select 
              className="view-select" 
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value)}
            >
              <option>Month</option>
              <option>Week</option>
              <option>Day</option>
            </select>
            <button className="month-btn">Month</button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="calendar-grid-container">
          <div className="calendar-grid">
            <div className="calendar-header-row">
              {dayNames.map((day, index) => (
                <div key={index} className="calendar-header-cell">{day}</div>
              ))}
            </div>
            
            <div className="calendar-body">
              {[...Array(firstDayOfMonth)].map((_, index) => (
                <div key={`empty-${index}`} className="calendar-cell empty"></div>
              ))}
              
              {[...Array(daysInMonth)].map((_, index) => {
                const day = index + 1;
                const dayCases = getCasesForDate(day);
                const isToday = day === new Date().getDate() && 
                               currentDate.getMonth() === new Date().getMonth() &&
                               currentDate.getFullYear() === new Date().getFullYear();
                
                return (
                  <div 
                    key={day} 
                    className={`calendar-cell ${isToday ? 'today' : ''} ${dayCases.length > 0 ? 'has-cases' : ''}`}
                    onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                  >
                    <div className="cell-date">{day}</div>
                    {dayCases.map((caseItem, idx) => (
                      <div 
                        key={idx} 
                        className="calendar-case-card"
                        style={{ borderLeftColor: caseItem.color }}
                      >
                        <div className="case-number">{caseItem.caseNo}</div>
                        <div className="case-info">
                          <span className="case-type-small">{caseItem.type}:</span>
                          <span className="case-title-small">{caseItem.title}</span>
                          <span className={`priority-badge-small ${caseItem.priority.toLowerCase()}`}>
                            {caseItem.priority}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cases Scheduled Section */}
        <div className="scheduled-section">
          <div className="scheduled-header">
            <FaCalendarDay className="scheduled-icon" />
            <h3>Cases Scheduled for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h3>
          </div>
          
          <div className="scheduled-table-container">
            <table className="scheduled-table">
              <thead>
                <tr>
                  <th>CASE NUMBER</th>
                  <th>TYPE</th>
                  <th>STATUS</th>
                  <th>PRIORITY</th>
                  <th>TIME</th>
                  <th>TIME</th>
                  <th>LAWYER</th>
                </tr>
              </thead>
              <tbody>
                {getCasesForSelectedDate().map((caseItem, index) => (
                  <tr key={index}>
                    <td>
                      <div className="case-number-cell">{caseItem.caseNo}</div>
                      <div className="case-subtitle">{caseItem.type}</div>
                    </td>
                    <td>{caseItem.title}</td>
                    <td>
                      <span className={`status-badge ${caseItem.priority.toLowerCase()}`}>
                        {caseItem.priority}
                      </span>
                    </td>
                    <td>{caseItem.time}</td>
                    <td>{caseItem.time}</td>
                    <td>{caseItem.time}</td>
                    <td>
                      <div className="lawyer-cell">
                        <FaUser className="lawyer-icon" />
                        {caseItem.lawyer}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

     
    </div>
    
  );
};

export default CalendarView;
