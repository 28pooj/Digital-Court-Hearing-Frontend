import { useState } from "react";

import {
  FaCalendarDay,
  FaSearch,
  FaGavel,
  FaChevronLeft,
  FaChevronRight,
  FaBuilding,
  FaBell,
  
} from "react-icons/fa";
import "../styles/lawyer-dashboard.scss";

const LawyerCalendarView = () => {

  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const upcomingHearings = [
    {
      caseNo: "SC/2026/0123",
      title: "State vs. Ramesh Kumar",
      date: new Date(2026, 0, 15),
      court: "Supreme Court of India",
      type: "Criminal",
    },
    {
      caseNo: "HC/2026/0456",
      title: "ABC Corp vs. XYZ Ltd",
      date: new Date(2026, 0, 20),
      court: "High Court Delhi",
      type: "Civil",
    },
    {
      caseNo: "DC/2026/0789",
      title: "Property Dispute - Kumar Family",
      date: new Date(2026, 0, 18),
      court: "District Court Mumbai",
      type: "Civil",
    },
    {
      caseNo: "SC/2026/0999",
      title: "Constitutional Matter",
      date: new Date(2026, 0, 22),
      court: "Supreme Court of India",
      type: "Constitutional",
    },
  ];

  const getHearingsForDate = (day) => {
    return upcomingHearings.filter(h => 
      h.date.getDate() === day && 
      h.date.getMonth() === currentDate.getMonth() &&
      h.date.getFullYear() === currentDate.getFullYear()
    );
  };

  const getUpcomingThisMonth = () => {
    return upcomingHearings.filter(h => 
      h.date.getMonth() === currentDate.getMonth() &&
      h.date.getFullYear() === currentDate.getFullYear()
    );
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  return (
    <>
    
      <div className="page-title-section">
        <div className="title-with-back">
          
          <h2>Calendar View</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
      
      </div>

      <div className="calendar-view-container">
        {/* Calendar Card */}
        <div className="calendar-card">
          <div className="calendar-header-controls">
            <button className="calendar-nav-btn" onClick={handlePrevMonth}>
              <FaChevronLeft />
            </button>
            <h3 className="calendar-month-title">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <button className="calendar-nav-btn" onClick={handleNextMonth}>
              <FaChevronRight />
            </button>
          </div>

          <div className="calendar-grid-wrapper">
            <div className="calendar-weekdays">
              {dayNames.map((day, index) => (
                <div key={index} className="calendar-weekday">{day}</div>
              ))}
            </div>

            <div className="calendar-days-grid">
              {[...Array(firstDayOfMonth)].map((_, index) => (
                <div key={`empty-${index}`} className="calendar-day empty"></div>
              ))}
              
              {[...Array(daysInMonth)].map((_, index) => {
                const day = index + 1;
                const dayHearings = getHearingsForDate(day);
                const hasHearing = dayHearings.length > 0;
                
                return (
                  <div 
                    key={day} 
                    className={`calendar-day ${hasHearing ? 'has-hearing' : ''}`}
                  >
                    <span className="calendar-day-number">{day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="calendar-legend">
            <div className="legend-item">
              <div className="legend-dot hearing-scheduled"></div>
              <span>Hearing Scheduled</span>
            </div>
          </div>
        </div>

        {/* Upcoming This Month Card */}
        <div className="upcoming-month-card">
          <div className="upcoming-month-header">
            <h3>Upcoming This Month</h3>
            <p className="upcoming-count">{getUpcomingThisMonth().length} hearing(s) scheduled</p>
          </div>

          <div className="upcoming-hearings-list">
            {getUpcomingThisMonth().map((hearing, index) => (
              <div key={index} className="upcoming-hearing-item">
                <div className="upcoming-hearing-info">
                  <span className="upcoming-case-no">{hearing.caseNo}</span>
                  <h4 className="upcoming-case-title">{hearing.title}</h4>
                  <div className="upcoming-hearing-details">
                    <div className="upcoming-detail-item">
                      <FaCalendarDay className="upcoming-detail-icon" />
                      <span>{hearing.date.toISOString().split('T')[0]}</span>
                    </div>
                    <div className="upcoming-detail-item">
                      <FaBuilding className="upcoming-detail-icon" />
                      <span>{hearing.court}</span>
                    </div>
                  </div>
                </div>
                <span className="upcoming-case-type">{hearing.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default LawyerCalendarView;
