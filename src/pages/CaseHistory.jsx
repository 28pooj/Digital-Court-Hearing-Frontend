import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaClock,
  FaSearch,
  FaEye,
  FaCalendarCheck,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import CaseDetailsModal from "../components/CaseDetailsModal";
import "../styles/lawyer-dashboard.scss";

const CaseHistory = () => {
  const navigate = useNavigate();
  const [selectedCase, setSelectedCase] = useState(null);
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const caseHistory = [
    {
      caseNo: "SC/2025/0123",
      title: "State of Maharashtra vs. Ramesh Kumar",
      type: "Criminal",
      court: "Supreme Court of India",
      filedDate: "2024-03-15",
      closedDate: "2025-12-15",
      status: "Closed",
      outcome: "Convicted",
      judgmentDate: "2025-12-10",
      client: "State of Maharashtra",
      opposingParty: "Ramesh Kumar",
      caseValue: "N/A",
      feesEarned: "₹2,50,000",
      duration: "9 months",
    },
    {
      caseNo: "HC/2025/0456",
      title: "ABC Corporation vs. XYZ Limited",
      type: "Commercial",
      court: "High Court of Delhi",
      filedDate: "2024-06-20",
      closedDate: "2025-11-20",
      status: "Closed",
      outcome: "Settled",
      judgmentDate: "2025-11-15",
      client: "ABC Corporation",
      opposingParty: "XYZ Limited",
      caseValue: "₹5,00,00,000",
      feesEarned: "₹8,00,000",
      duration: "17 months",
    },
    {
      caseNo: "DC/2025/0789",
      title: "Property Dispute - Kumar Family vs. Singh Family",
      type: "Civil",
      court: "District Court Mumbai",
      filedDate: "2023-11-10",
      closedDate: "2025-10-05",
      status: "Closed",
      outcome: "Won",
      judgmentDate: "2025-09-28",
      client: "Kumar Family",
      opposingParty: "Singh Family",
      caseValue: "₹1,20,00,000",
      feesEarned: "₹3,50,000",
      duration: "23 months",
    },
    {
      caseNo: "HC/2025/0234",
      title: "Writ Petition - Citizens Forum vs. State Government",
      type: "Constitutional",
      court: "High Court of Delhi",
      filedDate: "2024-01-08",
      closedDate: "2025-09-12",
      status: "Closed",
      outcome: "Partially Allowed",
      judgmentDate: "2025-08-30",
      client: "Citizens Forum",
      opposingParty: "State Government",
      caseValue: "N/A",
      feesEarned: "₹1,80,000",
      duration: "20 months",
    },
    {
      caseNo: "SC/2025/0567",
      title: "Divorce Case - Mehta vs. Mehta",
      type: "Family",
      court: "Supreme Court of India",
      filedDate: "2023-08-15",
      closedDate: "2025-08-20",
      status: "Closed",
      outcome: "Settled",
      judgmentDate: "2025-08-10",
      client: "Mrs. Priya Mehta",
      opposingParty: "Mr. Rajesh Mehta",
      caseValue: "N/A",
      feesEarned: "₹1,20,000",
      duration: "24 months",
    },
    {
      caseNo: "DC/2025/0890",
      title: "Contract Breach - Tech Solutions Pvt Ltd vs. Global Services",
      type: "Commercial",
      court: "District Court Bangalore",
      filedDate: "2024-02-12",
      closedDate: "2025-07-15",
      status: "Closed",
      outcome: "Won",
      judgmentDate: "2025-07-01",
      client: "Tech Solutions Pvt Ltd",
      opposingParty: "Global Services",
      caseValue: "₹2,50,00,000",
      feesEarned: "₹5,00,000",
      duration: "17 months",
    },
    {
      caseNo: "HC/2025/0345",
      title: "Land Acquisition - Farmers Union vs. State",
      type: "Constitutional",
      court: "High Court of Punjab",
      filedDate: "2023-12-05",
      closedDate: "2025-06-30",
      status: "Closed",
      outcome: "Allowed",
      judgmentDate: "2025-06-20",
      client: "Farmers Union",
      opposingParty: "State of Punjab",
      caseValue: "₹10,00,00,000",
      feesEarned: "₹4,50,000",
      duration: "19 months",
    },
    {
      caseNo: "SC/2025/0678",
      title: "Tax Dispute - MNC Corporation vs. Income Tax Department",
      type: "Tax",
      court: "Supreme Court of India",
      filedDate: "2024-04-22",
      closedDate: "2025-05-18",
      status: "Closed",
      outcome: "Partially Allowed",
      judgmentDate: "2025-05-05",
      client: "MNC Corporation",
      opposingParty: "Income Tax Department",
      caseValue: "₹15,00,00,000",
      feesEarned: "₹12,00,000",
      duration: "13 months",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Closed":
        return "status-closed";
      default:
        return "";
    }
  };

  const getOutcomeColor = (outcome) => {
    switch (outcome.toLowerCase()) {
      case "won":
      case "allowed":
      case "convicted":
        return "outcome-success";
      case "settled":
        return "outcome-settled";
      case "partially allowed":
        return "outcome-partial";
      default:
        return "outcome-default";
    }
  };

  const totalCases = caseHistory.length;
  const wonCases = caseHistory.filter(c => 
    c.outcome.toLowerCase() === "won" || 
    c.outcome.toLowerCase() === "allowed" ||
    c.outcome.toLowerCase() === "convicted"
  ).length;
  const settledCases = caseHistory.filter(c => 
    c.outcome.toLowerCase() === "settled"
  ).length;
  const totalFees = caseHistory.reduce((sum, c) => {
    const fees = parseInt(c.feesEarned.replace(/[₹,]/g, ''));
    return sum + (isNaN(fees) ? 0 : fees);
  }, 0);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredHistory = useMemo(() => {
    if (!normalizedQuery) return caseHistory;
    return caseHistory.filter((c) => {
      const haystack = [
        c.caseNo,
        c.title,
        c.type,
        c.court,
        c.client,
        c.opposingParty,
        c.outcome,
        c.status,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [caseHistory, normalizedQuery]);

  const openCaseDetails = (caseItem) => {
    const mapped = {
      caseNo: caseItem.caseNo,
      title: caseItem.title,
      type: caseItem.type,
      court: caseItem.court,
      nextHearing: "N/A",
      status: caseItem.status ?? "Closed",
      priority: "N/A",
      petitioner: caseItem.client,
      respondent: caseItem.opposingParty,
      documents: [
        { id: 1, name: "Judgment.pdf" },
        { id: 2, name: "Order Sheet.pdf" },
      ],
    };
    setSelectedCase(mapped);
    setShowCaseModal(true);
  };

  return (
    <>
    
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>Case History</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
      </div>

      {/* Case History Section */}
      <section className="case-history-section">
        <div className="section-header">
          <div className="section-title">
            <FaClock className="title-icon" />
            <h2>Past Cases</h2>
            <p className="section-subtitle">Your completed cases and outcomes</p>
          </div>
          <div className="section-actions">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search case history (case no / title / party)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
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
                <th>Client</th>
                <th>Closed Date</th>
                <th>Outcome</th>
                <th>Fees</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.length === 0 ? (
                <tr>
                  <td className="empty-state-cell" colSpan={9}>
                    Case not available{normalizedQuery ? ` for "${searchQuery.trim()}"` : ""}.
                  </td>
                </tr>
              ) : (
                filteredHistory.map((caseItem, index) => (
                  <tr key={index}>
                    <td className="case-number">{caseItem.caseNo}</td>
                  <td>
                    <div className="case-title-cell">
                      <strong>{caseItem.title}</strong>
                      <span className="case-meta">Filed: {caseItem.filedDate}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`type-badge type-${caseItem.type.toLowerCase()}`}>
                      {caseItem.type}
                    </span>
                  </td>
                  <td>{caseItem.court}</td>
                  <td>{caseItem.client}</td>
                  <td>
                    <div className="date-cell">
                      <FaCalendarCheck className="date-icon" />
                      {caseItem.closedDate}
                    </div>
                  </td>
                  <td>
                    <span className={`outcome-badge ${getOutcomeColor(caseItem.outcome)}`}>
                      {caseItem.outcome}
                    </span>
                  </td>
                  <td className="fees-cell">{caseItem.feesEarned}</td>
                  <td className="actions-cell">
                    <button
                      className="action-btn"
                      onClick={() => openCaseDetails(caseItem)}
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

export default CaseHistory;
