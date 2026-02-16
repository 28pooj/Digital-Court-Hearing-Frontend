import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFileAlt,
  FaPlus,
  FaClock,
  FaExclamationCircle,
  FaEye,
  FaCalendarDay,
  FaBuilding,
  FaGavel,
  FaUser,
  FaTimes,
  FaSearch,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import "../styles/user-dashboard.scss";

const UserMyCases = () => {
  const navigate = useNavigate();
  const [selectedCase, setSelectedCase] = useState(null);
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const cases = [
    {
      caseId: "SC/2026/0789",
      status: "Ongoing",
      matter: "Civil Dispute - Property Matter",
      description: "This case involves a property dispute between two parties regarding the ownership and boundary demarcation of a residential property located in South Mumbai. The case includes issues related to documentation, inheritance rights, and legal possession claims.",
      filedOn: "2025-12-15",
      nextHearing: "2026-01-20",
      court: "District Court Mumbai",
      type: "Civil",
      lawyer: "Adv. Sanjay Mehta",
      judge: "Hon'ble Justice Rajesh Kumar",
    },
    {
      caseId: "DC/2026/0234",
      status: "Under Review",
      matter: "Consumer Complaint",
      description: "Consumer complaint regarding defective electronic appliance purchased from retail store. The complaint seeks replacement of the product and compensation for damages. The consumer had filed a complaint within 30 days of purchase as per consumer protection guidelines.",
      filedOn: "2026-01-05",
      nextHearing: "2026-02-10",
      court: "Consumer Court Delhi",
      type: "Consumer",
      lawyer: "Adv. Priya Sharma",
      judge: "Hon'ble Justice Sunita Verma",
    },
  ];

  const totalCases = cases.length;
  const ongoingCases = cases.filter(c => c.status === "Ongoing").length;
  const underReviewCases = cases.filter(c => c.status === "Under Review").length;

  const getStatusColor = (status) => {
    switch (status) {
      case "Ongoing":
        return "status-ongoing";
      case "Under Review":
        return "status-under-review";
      default:
        return "";
    }
  };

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

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCases = normalizedQuery
    ? cases.filter((c) => {
        const haystack = [
          c.caseId,
          c.matter,
          c.status,
          c.court,
          c.type,
          c.lawyer,
          c.judge,
          c.filedOn,
          c.nextHearing,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      })
    : cases;

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>My Cases</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
        
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <FaFileAlt />
          </div>
          <div className="stat-content">
            <h3>{totalCases}</h3>
            <p>Total Cases</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>{ongoingCases}</h3>
            <p>Ongoing</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <FaExclamationCircle />
          </div>
          <div className="stat-content">
            <h3>{underReviewCases}</h3>
            <p>Under Review</p>
          </div>
        </div>
      </div>

      {/* Cases List */}
      <section className="user-cases-section">
        <div className="cases-list">
          {filteredCases.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">⌕</div>
              <h3>Case not available</h3>
              <p>{normalizedQuery ? `No results for "${searchQuery.trim()}"` : "No cases found."}</p>
            </div>
          ) : (
            filteredCases.map((caseItem, index) => (
              <div key={index} className="case-card">
              <div className="case-header">
                <div className="case-id">{caseItem.caseId}</div>
                <span className={`status-badge ${getStatusColor(caseItem.status)}`}>
                  {caseItem.status}
                </span>
              </div>

              <h3 className="case-matter">{caseItem.matter}</h3>

              <div className="case-details">
                <div className="case-detail-item">
                  <FaCalendarDay className="detail-icon" />
                  <div className="detail-content">
                    <span className="detail-label">Filed On</span>
                    <span className="detail-value">{caseItem.filedOn}</span>
                  </div>
                </div>
                <div className="case-detail-item">
                  <FaClock className="detail-icon" />
                  <div className="detail-content">
                    <span className="detail-label">Next Hearing</span>
                    <span className="detail-value">{caseItem.nextHearing}</span>
                  </div>
                </div>
                <div className="case-detail-item">
                  <FaBuilding className="detail-icon" />
                  <div className="detail-content">
                    <span className="detail-label">Court</span>
                    <span className="detail-value">{caseItem.court}</span>
                  </div>
                </div>
                <div className="case-detail-item">
                  <FaGavel className="detail-icon" />
                  <div className="detail-content">
                    <span className="detail-label">Type</span>
                    <span className={`type-badge ${getTypeColor(caseItem.type)}`}>
                      {caseItem.type}
                    </span>
                  </div>
                </div>
              </div>

              <div className="case-parties">
                <div className="party-item">
                  <FaUser className="party-icon" />
                  <span className="party-label">Lawyer:</span>
                  <span className="party-name">{caseItem.lawyer}</span>
                </div>
                <div className="party-item">
                  <FaGavel className="party-icon" />
                  <span className="party-label">Judge:</span>
                  <span className="party-name">{caseItem.judge}</span>
                </div>
              </div>

              <div className="case-actions">
                <button 
                  className="view-details-btn"
                  onClick={() => {
                    setSelectedCase(caseItem);
                    setShowCaseModal(true);
                  }}
                >
                  <FaEye />
                  <span>View Details</span>
                </button>
              </div>
            </div>
            ))
          )}
        </div>
      </section>

      {/* Case Details Modal */}
      {showCaseModal && selectedCase && (
        <div className="modal-overlay" onClick={() => setShowCaseModal(false)}>
          <div className="case-details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowCaseModal(false)}>
              ×
            </button>
            <h3>Case Details: {selectedCase.caseId}</h3>
            <p className="modal-subtitle">{selectedCase.matter}</p>
            
            <div className="case-details-content">
              <div className="detail-row">
                <span className="detail-label">Description:</span>
                <span className="detail-value">{selectedCase.description}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Case ID:</span>
                <span className="detail-value">{selectedCase.caseId}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span className={`status-badge ${getStatusColor(selectedCase.status)}`}>
                  {selectedCase.status}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Matter:</span>
                <span className="detail-value">{selectedCase.matter}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Filed On:</span>
                <span className="detail-value">{selectedCase.filedOn}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Next Hearing:</span>
                <span className="detail-value">{selectedCase.nextHearing}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Court:</span>
                <span className="detail-value">{selectedCase.court}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Type:</span>
                <span className={`type-badge ${getTypeColor(selectedCase.type)}`}>
                  {selectedCase.type}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Lawyer:</span>
                <span className="detail-value">{selectedCase.lawyer}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Judge:</span>
                <span className="detail-value">{selectedCase.judge}</span>
              </div>
            </div>

            <div className="modal-actions">
              <button className="close-modal-btn" onClick={() => setShowCaseModal(false)}>
                <FaTimes />
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserMyCases;
