import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaSearch,
  FaBell,
  FaFilter,
  FaEye,
  FaCheck,
  FaClock,
  FaExclamationCircle,
  FaFileAlt,
  FaTimes,
  FaChartBar,
} from "react-icons/fa";
import "../styles/clerk-dashboard.scss";

const VerificationRequests = () => {
  const navigate = useNavigate();
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const verificationRequests = [
    {
      requestId: "VR-001",
      caseId: "SC/2026/0123",
      caseTitle: "State vs. Ramesh Kumar",
      submittedBy: "Ravi Kumar",
      date: "2026-01-10",
      status: "Pending",
      priority: "High",
    },
    {
      requestId: "VR-002",
      caseId: "HC/2026/0456",
      caseTitle: "ABC Corp vs. XYZ Ltd",
      submittedBy: "ABC Corporation",
      date: "2026-01-09",
      status: "Pending",
      priority: "Medium",
    },
    {
      requestId: "VR-003",
      caseId: "DC/2026/0789",
      caseTitle: "Property Dispute",
      submittedBy: "Rajesh Kumar",
      date: "2026-01-08",
      status: "Verified",
      priority: "Low",
    },
    {
      requestId: "VR-004",
      caseId: "SC/2026/0234",
      caseTitle: "Constitutional Petition",
      submittedBy: "Citizens Welfare Association",
      date: "2026-01-11",
      status: "Pending",
      priority: "High",
    },
  ];

  const totalRequests = verificationRequests.length;
  const pendingRequests = verificationRequests.filter(r => r.status === "Pending").length;
  const verifiedRequests = verificationRequests.filter(r => r.status === "Verified").length;
  const highPriorityRequests = verificationRequests.filter(r => r.priority === "High").length;

  const handleVerify = (request) => {
    setSelectedRequest(request);
    setShowVerifyModal(true);
  };

  const handleApprove = () => {
    alert(`Request ${selectedRequest?.requestId} has been verified and approved.`);
    setShowVerifyModal(false);
    setSelectedRequest(null);
  };

  const handleReject = () => {
    alert(`Request ${selectedRequest?.requestId} has been rejected.`);
    setShowVerifyModal(false);
    setSelectedRequest(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "status-pending";
      case "Verified":
        return "status-verified";
      default:
        return "";
    }
  };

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
  const filteredRequests = normalizedQuery
    ? verificationRequests.filter((r) => {
        const haystack = [
          r.requestId,
          r.caseId,
          r.caseTitle,
          r.submittedBy,
          r.status,
          r.priority,
          r.date,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      })
    : verificationRequests;

  const openRequestDetails = (request) => {
    setSelectedRequest(request);
    setShowDetailsModal(true);
  };

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>Verification Requests</h2>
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
            <h3>{totalRequests}</h3>
            <p>Total Requests</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>{pendingRequests}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <FaCheckCircle />
          </div>
          <div className="stat-content">
            <h3>{verifiedRequests}</h3>
            <p>Verified</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon red">
            <FaExclamationCircle />
          </div>
          <div className="stat-content">
            <h3>{highPriorityRequests}</h3>
            <p>High Priority</p>
          </div>
        </div>
      </div>

      {/* Verification Queue Section */}
      <section className="verification-queue-section">
        <div className="section-header">
          <div className="section-title">
            <FaCheckCircle className="title-icon" />
            <h2>Verification Queue</h2>
            <p className="section-subtitle">Review and verify case submission requests</p>
          </div>
          <div className="section-actions">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search by case id / title / request id"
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
          <table className="verification-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Case ID</th>
                <th>Case Title</th>
                <th>Submitted By</th>
                <th>Date</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.length === 0 ? (
                <tr>
                  <td className="empty-state-cell" colSpan={8}>
                    Case not available{normalizedQuery ? ` for "${searchQuery.trim()}"` : ""}.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((request, index) => (
                  <tr key={index}>
                  <td className="request-number">{request.requestId}</td>
                  <td className="case-number">{request.caseId}</td>
                  <td>{request.caseTitle}</td>
                  <td>{request.submittedBy}</td>
                  <td>{request.date}</td>
                  <td>
                    <span className={`status-badge ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </td>
                  <td>
                    <span className={`priority-badge ${getPriorityColor(request.priority)}`}>
                      {request.priority}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button
                      className="action-btn"
                      onClick={() => openRequestDetails(request)}
                      title="View Details"
                      type="button"
                    >
                      <FaEye />
                    </button>
                    <button
                      className="action-btn verify-btn"
                      onClick={() => handleVerify(request)}
                      title="Verify"
                      type="button"
                    >
                      <FaCheck />
                    </button>
                  </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Details Modal */}
      {showDetailsModal && selectedRequest && (
        <div className="modal-overlay" onClick={() => setShowDetailsModal(false)}>
          <div className="verify-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowDetailsModal(false)}>
              ×
            </button>
            <h3>Request Details - {selectedRequest.requestId}</h3>
            <p className="modal-subtitle">
              {selectedRequest.caseId} - {selectedRequest.caseTitle}
            </p>

            <div className="case-details-content">
              <div className="detail-row">
                <span className="detail-label">Submitted By:</span>
                <span className="detail-value">{selectedRequest.submittedBy}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Date:</span>
                <span className="detail-value">{selectedRequest.date}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span className={`status-badge ${getStatusColor(selectedRequest.status)}`}>
                  {selectedRequest.status}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Priority:</span>
                <span className={`priority-badge ${getPriorityColor(selectedRequest.priority)}`}>
                  {selectedRequest.priority}
                </span>
              </div>
            </div>

            <div className="modal-actions">
              <button className="close-modal-btn" onClick={() => setShowDetailsModal(false)}>
                <FaTimes />
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Verify Modal */}
      {showVerifyModal && selectedRequest && (
        <div className="modal-overlay" onClick={() => setShowVerifyModal(false)}>
          <div className="verify-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowVerifyModal(false)}>
              ×
            </button>
            <h3>Verify Request - {selectedRequest.requestId}</h3>
            <p className="modal-subtitle">{selectedRequest.caseId} - {selectedRequest.caseTitle}</p>
            
            <div className="modal-form">
              <label>
                Verification Remarks (Optional)
                <textarea
                  placeholder="Enter any notes or remarks for this verification..."
                  rows="4"
                />
              </label>
              
              <div className="modal-actions">
                <button className="approve-btn" onClick={handleApprove}>
                  <FaCheck />
                  <span>Approve & Verify</span>
                </button>
                <button className="reject-btn" onClick={handleReject}>
                  <FaTimes />
                  <span>Reject Request</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VerificationRequests;
