import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBriefcase,
  FaClock,
  FaExclamationCircle,
  FaCalendarDay,
  FaFilter,
  FaEye,
  FaSearch,
  FaGavel,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import CaseDetailsModal from "../components/CaseDetailsModal";
import "../styles/lawyer-dashboard.scss";

const MyCases = () => {
  const navigate = useNavigate();
  const [selectedCase, setSelectedCase] = useState(null);
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const allCases = [
    {
      caseNo: "SC/2026/0123",
      title: "State vs. Ramesh Kumar",
      type: "Criminal",
      court: "Supreme Court of India",
      nextHearing: "2026-01-15",
      status: "Ongoing",
      priority: "High",
      petitioner: "State of Maharashtra",
      respondent: "Ramesh Kumar",
      documents: [
        { name: "FIR Copy.pdf", id: 1 },
        { name: "Charge Sheet.pdf", id: 2 },
        { name: "Evidence.pdf", id: 3 },
        { name: "Witness Statements.pdf", id: 4 },
      ],
    },
    {
      caseNo: "HC/2026/0456",
      title: "ABC Corp vs. XYZ Ltd",
      type: "Civil",
      court: "High Court Delhi",
      nextHearing: "2026-01-20",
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
      court: "Supreme Court of India",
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
      court: "High Court Delhi",
      nextHearing: "2026-01-20",
      status: "Ongoing",
      priority: "Low",
      petitioner: "Rajesh Kumar",
      respondent: "Amit Singh",
      documents: [
        { name: "Title Deed.pdf", id: 1 },
        { name: "Sale Agreement.pdf", id: 2 },
      ],
    },
  ];

  const totalCases = allCases.length;
  const ongoingCases = allCases.filter(c => c.status === "Ongoing").length;
  const highPriorityCases = allCases.filter(c => c.priority === "High").length;
  const thisWeekCases = allCases.filter(c => {
    const hearingDate = new Date(c.nextHearing);
    const today = new Date();
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    return hearingDate >= today && hearingDate <= weekFromNow;
  }).length;

  const handleCaseClick = (caseData) => {
    setSelectedCase(caseData);
    setShowCaseModal(true);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCases = normalizedQuery
    ? allCases.filter((c) => {
        const haystack = [
          c.caseNo,
          c.title,
          c.type,
          c.court,
          c.nextHearing,
          c.status,
          c.priority,
          c.petitioner,
          c.respondent,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      })
    : allCases;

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

  const getTypeColor = (type) => {
    switch (type) {
      case "Criminal":
        return "type-criminal";
      case "Civil":
        return "type-civil";
      case "Constitutional":
        return "type-constitutional";
      default:
        return "type-default";
    }
  };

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
            <FaBriefcase />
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
          <div className="stat-icon red">
            <FaExclamationCircle />
          </div>
          <div className="stat-content">
            <h3>{highPriorityCases}</h3>
            <p>High Priority</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <FaCalendarDay />
          </div>
          <div className="stat-content">
            <h3>{thisWeekCases}</h3>
            <p>This Week</p>
          </div>
        </div>
      </div>

      {/* All Cases Table */}
      <section className="all-cases">
        <div className="section-header">
          <div className="section-title">
            <FaBriefcase className="title-icon" />
            <h2>All Cases</h2>
            <p className="section-subtitle">Cases you are handling</p>
          </div>
          <div className="section-actions">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search by Case No / Title / Party"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="filter-btn" type="button">
              <FaFilter />
              <span>Filter</span>
            </button>
          </div>
        </div>

        <div className="table-container">
          <table className="cases-table">
            <thead>
              <tr>
                <th>Case No.</th>
                <th>Title</th>
                <th>Type</th>
                <th>Court</th>
                <th>Next Hearing</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCases.length === 0 ? (
                <tr>
                  <td className="empty-state-cell" colSpan={8}>
                    Case not available{normalizedQuery ? ` for "${searchQuery.trim()}"` : ""}.
                  </td>
                </tr>
              ) : (
                filteredCases.map((caseItem, index) => (
                  <tr key={index}>
                    <td className="case-number">{caseItem.caseNo}</td>
                    <td>{caseItem.title}</td>
                    <td>
                      <span className={`type-badge ${getTypeColor(caseItem.type)}`}>
                        {caseItem.type}
                      </span>
                    </td>
                    <td>{caseItem.court}</td>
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
                        type="button"
                      >
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Case Details Modal */}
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

export default MyCases;
