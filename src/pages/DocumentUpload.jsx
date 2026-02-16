import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUpload,
  FaSearch,
  FaBell,
  FaCheckCircle,
  FaTimes,
  FaFileAlt,
  FaChartBar,
} from "react-icons/fa";
import "../styles/clerk-dashboard.scss";

const DocumentUpload = () => {
  const navigate = useNavigate();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const uploadedDocuments = [
    {
      caseId: "DC/2026/0789",
      caseTitle: "Property Dispute",
      submittedBy: "Rajesh Kumar",
      status: "Verified",
      verifiedDate: "2026-01-08",
    },
  ];

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      alert(`Document "${selectedFile.name}" uploaded successfully!`);
      setShowUploadModal(false);
      setSelectedFile(null);
    } else {
      alert("Please select a file to upload.");
    }
  };

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>Document Upload</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
      </div>

      {/* Document Upload Section */}
      <section className="document-upload-section">
        <div className="upload-container">
          <div className="upload-header">
            <FaFileAlt className="title-icon" />
            <h2>Upload Official Documents</h2>
            <p className="section-subtitle">Upload verified case documents</p>
          </div>

          <div className="uploaded-documents-list">
            {uploadedDocuments.map((doc, index) => (
              <div key={index} className="document-entry">
                <div className="document-entry-info">
                  <div className="document-case-id">{doc.caseId}</div>
                  <div className="document-case-title">{doc.caseTitle}</div>
                  <div className="document-submitted-by">Submitted by: {doc.submittedBy}</div>
                </div>
                <div className="document-entry-status">
                  <span className="status-badge status-verified">{doc.status}</span>
                  <div className="verified-date">Verified on: {doc.verifiedDate}</div>
                </div>
              </div>
            ))}

            <button 
              className="upload-document-btn"
              onClick={() => setShowUploadModal(true)}
            >
              <FaUpload />
              <span>Upload Official Document</span>
            </button>
          </div>
        </div>
      </section>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="upload-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowUploadModal(false)}>
              ×
            </button>
            <h3>Upload Official Document</h3>
            <p className="modal-subtitle">Upload verified case documents to the system</p>
            
            <div className="upload-area">
              <input
                type="file"
                id="file-upload"
                accept=".pdf,.doc,.docx"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              <label htmlFor="file-upload" className="upload-dropzone">
                <FaUpload className="upload-icon" />
                <span>Click to upload document</span>
                <small>PDF, DOC, DOCX up to 10MB</small>
                {selectedFile && (
                  <div className="selected-file">
                    <FaFileAlt />
                    <span>{selectedFile.name}</span>
                  </div>
                )}
              </label>
            </div>

            <div className="modal-actions">
              <button className="upload-submit-btn" onClick={handleUpload}>
                <FaUpload />
                <span>Upload Document</span>
              </button>
              <button className="cancel-btn" onClick={() => setShowUploadModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DocumentUpload;
