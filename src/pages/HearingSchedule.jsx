import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarDay,
  FaSearch,
  FaEye,
  FaFileAlt,
  FaBuilding,
  FaUser,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import CaseDetailsModal from "../components/CaseDetailsModal";
import "../styles/lawyer-dashboard.scss";

const HearingSchedule = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCase, setSelectedCase] = useState(null);
  const [showCaseModal, setShowCaseModal] = useState(false);

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const upcomingHearings = [
    {
      caseNo: "SC/2026/0123",
      title: "State vs. Ramesh Kumar",
      date: "2026-01-15",
      client: "State of Maharashtra",
      court: "Supreme Court of India",
      documentsCount: 4,
      priority: "High",
    },
    {
      caseNo: "HC/2026/0456",
      title: "ABC Corp vs. XYZ Ltd",
      date: "2026-01-20",
      client: "ABC Corporation",
      court: "High Court Delhi",
      documentsCount: 3,
      priority: "Medium",
    },
  ];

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

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredHearings = useMemo(() => {
    if (!normalizedQuery) return upcomingHearings;
    return upcomingHearings.filter((h) => {
      const haystack = [h.caseNo, h.title, h.client, h.court, h.date, h.priority]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [upcomingHearings, normalizedQuery]);

  const openHearingDetails = (hearing) => {
    const docs = Array.from({ length: hearing.documentsCount ?? 0 }, (_, i) => ({
      id: i + 1,
      name: `Document ${i + 1}.pdf`,
    }));

    setSelectedCase({
      caseNo: hearing.caseNo,
      title: hearing.title,
      type: "N/A",
      court: hearing.court,
      nextHearing: hearing.date,
      status: "Scheduled",
      priority: hearing.priority,
      petitioner: hearing.client,
      respondent: "N/A",
      documents: docs,
    });
    setShowCaseModal(true);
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
      <section className="upcoming-hearings">
        <div className="section-header">
          <div className="section-title">
            <FaCalendarDay className="title-icon" />
            <h2>Upcoming Hearings</h2>
            <p className="section-subtitle">Your scheduled court appearances</p>
          </div>
          <div className="section-actions">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search hearings (case no / title / client)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="hearings-list">
          {filteredHearings.length === 0 ? (
            <div className="empty-state-box">
              Case not available{normalizedQuery ? ` for "${searchQuery.trim()}"` : ""}.
            </div>
          ) : (
            filteredHearings.map((hearing, index) => (
              <div key={index} className="hearing-card">
              <div className="hearing-header">
                <div className="hearing-case-info">
                  <span className="hearing-case-no">{hearing.caseNo}</span>
                  <span className={`priority-badge ${getPriorityColor(hearing.priority)}`}>
                    {hearing.priority}
                  </span>
                </div>
                <h3 className="hearing-title">{hearing.title}</h3>
              </div>

              <div className="hearing-details">
                <div className="hearing-detail-item">
                  <FaCalendarDay className="detail-icon blue" />
                  <span>{hearing.date}</span>
                </div>
                <div className="hearing-detail-item">
                  <FaUser className="detail-icon green" />
                  <span>{hearing.client}</span>
                </div>
                <div className="hearing-detail-item">
                  <FaBuilding className="detail-icon purple" />
                  <span>{hearing.court}</span>
                </div>
                <div className="hearing-detail-item">
                  <FaFileAlt className="detail-icon orange" />
                  <span>{hearing.documentsCount} Documents</span>
                </div>
              </div>

              <div className="hearing-actions">
                <button className="view-details-btn" type="button" onClick={() => openHearingDetails(hearing)}>
                  <FaEye />
                  <span>View Details</span>
                </button>
                <button
                  className="documents-btn"
                  type="button"
                  onClick={() => navigate("/lawyer-dashboard/documents")}
                >
                  <FaFileAlt />
                  <span>Documents</span>
                </button>
              </div>
            </div>
            ))
          )}
        </div>
      </section>

      {showCaseModal && selectedCase && (
        <CaseDetailsModal
          caseData={selectedCase}
          onClose={() => {
            setShowCaseModal(false);
            setSelectedCase(null);
          }}
        />
      )}
    </>
  );
};

export default HearingSchedule;
