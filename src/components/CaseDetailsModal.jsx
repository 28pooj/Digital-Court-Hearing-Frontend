import { FaTimes, FaFileAlt, FaEye, FaDownload, FaUpload, FaVideo } from "react-icons/fa";
import "../styles/case-details-modal.scss";

const CaseDetailsModal = ({ caseData, onClose, onUploadJudgment }) => {
  const documents = Array.isArray(caseData?.documents) ? caseData.documents : [];

  // Sample PDF for view/download demo (Mozilla sample)
  const SAMPLE_PDF_URL = "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf";

  const handleViewDocument = (doc) => {
    window.open(SAMPLE_PDF_URL, "_blank", "noopener,noreferrer");
  };

  const handleDownloadDocument = (doc) => {
    fetch(SAMPLE_PDF_URL)
      .then((res) => res.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = doc.name || "document.pdf";
        link.click();
        URL.revokeObjectURL(url);
      })
      .catch(() => {
        const blob = new Blob(["Document: " + (doc.name || "document")], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = doc.name || "document.pdf";
        link.click();
        URL.revokeObjectURL(url);
      });
  };

  const handleJoinVirtualCourt = () => {
    console.log("Joining virtual court for case:", caseData.caseNo);
    // In a real app, this would join a video conference
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="modal-header">
          <h2>Case Details: {caseData.caseNo}</h2>
          <p className="case-subtitle">{caseData.title}</p>
        </div>

        <div className="modal-body">
          <div className="details-grid">
            <div className="detail-item">
              <label>Case Type</label>
              <p>{caseData.type}</p>
            </div>
            <div className="detail-item">
              <label>Next Hearing</label>
              <p>{caseData.nextHearing}</p>
            </div>
            <div className="detail-item">
              <label>Status</label>
              <p>{caseData.status}</p>
            </div>
            <div className="detail-item">
              <label>Priority</label>
              <p>{caseData.priority}</p>
            </div>
          </div>

          <div className="parties-section">
            <h3>Parties Involved</h3>
            <div className="parties-grid">
              <div className="party-card">
                <label>Petitioner</label>
                <p>{caseData.petitioner}</p>
              </div>
              <div className="party-card">
                <label>Respondent</label>
                <p>{caseData.respondent}</p>
              </div>
            </div>
          </div>

          <div className="documents-section">
            <h3>Case Documents</h3>
            <div className="documents-list">
              {documents.map((doc) => (
                <div key={doc.id} className="document-item">
                  <div className="document-info">
                    <FaFileAlt className="document-icon" />
                    <span>{doc.name}</span>
                  </div>
                  <div className="document-actions">
                    <button
                      className="doc-action-btn"
                      onClick={() => handleViewDocument(doc)}
                    >
                      <FaEye />
                      <span>View</span>
                    </button>
                    <button
                      className="doc-action-btn"
                      onClick={() => handleDownloadDocument(doc)}
                    >
                      <FaDownload />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            {typeof onUploadJudgment === "function" && (
              <button className="upload-judgment-btn" onClick={onUploadJudgment}>
                <FaUpload />
                <span>Upload Judgment</span>
              </button>
            )}
            <button className="virtual-court-btn" onClick={handleJoinVirtualCourt}>
              <FaVideo />
              <span>Join Virtual Court</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDetailsModal;
