import { useState } from "react";
import { FaTimes, FaUpload, FaCheckCircle } from "react-icons/fa";
import "../styles/upload-judgment-modal.scss";

const UploadJudgmentModal = ({ caseData, onClose }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [judgmentSummary, setJudgmentSummary] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type === "application/pdf" && file.size <= 10 * 1024 * 1024) {
      setSelectedFile(file);
    } else {
      alert("Please select a PDF file up to 10MB");
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/pdf" && file.size <= 10 * 1024 * 1024) {
      setSelectedFile(file);
    } else {
      alert("Please select a PDF file up to 10MB");
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      console.log("Uploading judgment for case:", caseData.caseNo);
      console.log("File:", selectedFile);
      console.log("Summary:", judgmentSummary);
      // In a real app, this would upload the file to the server
      alert("Judgment uploaded successfully!");
      onClose();
    } else {
      alert("Please select a file to upload");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content upload-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="modal-header">
          <h2>Upload Judgment - {caseData.caseNo}</h2>
          <p className="case-subtitle">{caseData.title}</p>
        </div>

        <div className="modal-body">
          <div className="upload-section">
            <label className="upload-label">Upload Judgment File (PDF)</label>
            <div
              className={`upload-area ${isDragging ? "dragging" : ""} ${
                selectedFile ? "has-file" : ""
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById("file-input").click()}
            >
              <input
                type="file"
                id="file-input"
                accept=".pdf"
                onChange={handleFileSelect}
                style={{ display: "none" }}
              />
              {selectedFile ? (
                <div className="file-selected">
                  <FaCheckCircle className="check-icon" />
                  <p className="file-name">{selectedFile.name}</p>
                  <p className="file-size">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <FaUpload className="upload-icon" />
                  <p className="upload-text">Click to upload judgment PDF</p>
                  <p className="upload-hint">PDF up to 10MB</p>
                </div>
              )}
            </div>
          </div>

          <div className="summary-section">
            <label className="summary-label">Judgment Summary (Optional)</label>
            <textarea
              className="summary-textarea"
              placeholder="Enter judgment summary or key points..."
              value={judgmentSummary}
              onChange={(e) => setJudgmentSummary(e.target.value)}
              rows={6}
            />
          </div>

          <div className="modal-actions">
            <button className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button className="upload-btn" onClick={handleUpload}>
              <FaCheckCircle />
              <span>Upload Judgment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadJudgmentModal;
