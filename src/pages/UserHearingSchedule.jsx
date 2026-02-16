import { useNavigate } from "react-router-dom";
import {
  FaCalendarDay,
  FaPlus,
  FaBuilding,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import "../styles/user-dashboard.scss";

const UserHearingSchedule = () => {
  const navigate = useNavigate();

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const upcomingHearings = [
    {
      caseId: "SC/2026/0789",
      caseDescription: "Civil Dispute - Property Matter",
      hearingDate: "2026-01-20",
      court: "District Court Mumbai",
      type: "Civil",
    },
    {
      caseId: "DC/2026/0234",
      caseDescription: "Consumer Complaint",
      hearingDate: "2026-02-10",
      court: "Consumer Court Delhi",
      type: "Consumer",
    },
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case "Civil":
        return "type-civil";
      case "Consumer":
        return "type-consumer";
      default:
        return "type-default";
    }
  };

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>Hearing Schedule</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
        
      </div>

      {/* Upcoming Hearings Section */}
      <section className="user-hearing-schedule-section">
        <div className="hearings-container">
          <div className="hearings-header">
            <FaCalendarDay className="title-icon green" />
            <h2>Upcoming Hearings</h2>
            <p className="section-subtitle">Your scheduled court dates</p>
          </div>

          <div className="hearings-list">
            {upcomingHearings.map((hearing, index) => (
              <div key={index} className="hearing-card">
                <div className="hearing-main-info">
                  <div className="hearing-case-id">{hearing.caseId}</div>
                  <div className="hearing-case-description">{hearing.caseDescription}</div>
                  <span className={`type-badge ${getTypeColor(hearing.type)}`}>
                    {hearing.type}
                  </span>
                </div>
                <div className="hearing-details-panel">
                  <div className="hearing-detail-item">
                    <FaCalendarDay className="hearing-detail-icon" />
                    <div className="hearing-detail-content">
                      <span className="hearing-detail-label">Hearing Date</span>
                      <span className="hearing-detail-value">{hearing.hearingDate}</span>
                    </div>
                  </div>
                  <div className="hearing-detail-item">
                    <FaBuilding className="hearing-detail-icon" />
                    <div className="hearing-detail-content">
                      <span className="hearing-detail-label">Court</span>
                      <span className="hearing-detail-value">{hearing.court}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default UserHearingSchedule;
