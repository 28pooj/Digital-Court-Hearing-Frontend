import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaExclamationTriangle,
  FaSearch,
  FaBell,
  FaCheck,
  FaTimes,
  FaFileAlt,
  FaChartBar,
} from "react-icons/fa";
import "../styles/clerk-dashboard.scss";

const DataValidation = () => {
  const navigate = useNavigate();
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showCaseDetailsModal, setShowCaseDetailsModal] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verificationRemarks, setVerificationRemarks] = useState("");

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const validationRequests = [
    {
      caseId: "SC/2026/0123",
      caseName: "State vs. Ramesh Kumar",
      submittedBy: "Ravi Kumar",
      submissionDate: "2026-01-10",
      documents: 3,
    },
    {
      caseId: "HC/2026/0456",
      caseName: "ABC Corp vs. XYZ Ltd",
      submittedBy: "ABC Corporation",
      submissionDate: "2026-01-09",
      documents: 2,
    },
    {
      caseId: "SC/2026/0234",
      caseName: "Constitutional Petition",
      submittedBy: "Citizens Welfare Association",
      submissionDate: "2026-01-11",
      documents: 4,
    },
  ];

  const handleValidate = (request) => {
    setSelectedRequest(request);
    setShowCaseDetailsModal(true);
  };

  const handleViewCaseDetails = () => {
    setShowCaseDetailsModal(false);
    setShowVerifyModal(true);
  };

  const handleApprove = () => {
    if (selectedRequest) {
      alert(`Request for ${selectedRequest.caseId} has been approved and verified.`);
      setShowVerifyModal(false);
      setSelectedRequest(null);
      setVerificationRemarks("");
    }
  };

  const handleReject = () => {
    if (selectedRequest) {
      alert(`Request for ${selectedRequest.caseId} has been rejected.`);
      setShowVerifyModal(false);
      setSelectedRequest(null);
      setVerificationRemarks("");
    }
  };

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>Data Validation</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
      </div>

      {/* Data Validation Section */}
      <section className="data-validation-section">
        <div className="validation-container">
          <div className="validation-header">
            <FaExclamationTriangle className="title-icon" />
            <h2>Data Validation</h2>
            <p className="section-subtitle">Validate case data and information accuracy</p>
          </div>

          <div className="validation-requests-list">
            {validationRequests.map((request, index) => (
              <div key={index} className="validation-request-card">
                <div className="validation-request-icon">
                  <FaExclamationTriangle />
                </div>
                <div className="validation-request-content">
                  <div className="validation-case-info">
                    <div className="validation-case-id">{request.caseId}</div>
                    <div className="validation-case-name">{request.caseName}</div>
                    <div className="validation-details">
                      <div className="validation-detail-item">
                        <span className="detail-label">Submitted by:</span>
                        <span className="detail-value">{request.submittedBy}</span>
                      </div>
                      <div className="validation-detail-item">
                        <span className="detail-label">Submission date:</span>
                        <span className="detail-value">{request.submissionDate}</span>
                      </div>
                      <div className="validation-detail-item">
                        <span className="detail-label">Documents:</span>
                        <span className="detail-value">{request.documents} files</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button 
                  className="validate-btn"
                  onClick={() => handleValidate(request)}
                >
                  <FaCheck />
                  <span>Validate</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Details Modal */}
      {showCaseDetailsModal && selectedRequest && (
        <div className="modal-overlay" onClick={() => setShowCaseDetailsModal(false)}>
          <div className="case-details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowCaseDetailsModal(false)}>
              ×
            </button>
            <h3>Case Details - {selectedRequest.caseId}</h3>
            <p className="modal-subtitle">{selectedRequest.caseName}</p>
            
            <div className="case-details-content">
              <div className="detail-row">
                <span className="detail-label">Case ID:</span>
                <span className="detail-value">{selectedRequest.caseId}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Case Name:</span>
                <span className="detail-value">{selectedRequest.caseName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Submitted By:</span>
                <span className="detail-value">{selectedRequest.submittedBy}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Submission Date:</span>
                <span className="detail-value">{selectedRequest.submissionDate}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Documents:</span>
                <span className="detail-value">{selectedRequest.documents} files</span>
              </div>
            </div>

            <div className="modal-actions">
              <button className="close-modal-btn" onClick={() => setShowCaseDetailsModal(false)}>
                <FaTimes />
                <span>Close</span>
              </button>
              <button className="validate-proceed-btn" onClick={handleViewCaseDetails}>
                <FaCheck />
                <span>Proceed to Validate</span>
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
            <h3>Verify Request - VR-001</h3>
            <p className="modal-subtitle">{selectedRequest.caseId} - {selectedRequest.caseName}</p>
            
            <div className="modal-form">
              <label>
                Verification Remarks (Optional)
                <textarea
                  placeholder="Enter any notes or remarks for this verification..."
                  rows="4"
                  value={verificationRemarks}
                  onChange={(e) => setVerificationRemarks(e.target.value)}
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

export default DataValidation;
