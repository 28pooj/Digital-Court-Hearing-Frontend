import { useState } from "react";
import {
  FaFileAlt,
  FaEye,
  FaDownload,
  FaBell,
} from "react-icons/fa";
import "../styles/user-dashboard.scss";
import "../styles/document-preview.scss";
import { createSimplePdfBytes } from "../utils/pdf";

const UserDocuments = () => {
  const [preview, setPreview] = useState(null);

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const caseDocuments = [
    {
      caseId: "SC/2026/0789",
      caseTitle: "Civil Dispute - Property Matter",
      documents: [
        { name: "Petition.pdf", id: 1 },
        { name: "Evidence.pdf", id: 2 },
        { name: "Affidavit.pdf", id: 3 },
      ],
    },
    {
      caseId: "DC/2026/0234",
      caseTitle: "Consumer Complaint",
      documents: [
        { name: "Complaint.pdf", id: 1 },
        { name: "Bill Copy.pdf", id: 2 },
      ],
    },
  ];

  const buildPdfBlobUrl = ({ caseId, caseTitle, docName }) => {
    const pdfBytes = createSimplePdfBytes({
      title: docName,
      lines: [
        `Case ID: ${caseId}`,
        `Case Title: ${caseTitle}`,
        `Generated: ${new Date().toLocaleString()}`,
      ],
    });

    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    return URL.createObjectURL(blob);
  };

  const closePreview = () => {
    setPreview((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
  };

  const handleViewDocument = (caseDoc, doc) => {
    const url = buildPdfBlobUrl({
      caseId: caseDoc.caseId,
      caseTitle: caseDoc.caseTitle,
      docName: doc.name,
    });

    setPreview((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return {
        url,
        caseId: caseDoc.caseId,
        caseTitle: caseDoc.caseTitle,
        docName: doc.name,
      };
    });
  };

  const handleDownloadDocument = (caseDoc, doc) => {
    const url = buildPdfBlobUrl({
      caseId: caseDoc.caseId,
      caseTitle: caseDoc.caseTitle,
      docName: doc.name,
    });

    const link = window.document.createElement("a");
    link.href = url;
    link.download = doc.name;
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>Documents</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
        
      </div>

      {/* Case Documents Section */}
      <section className="user-documents-section">
        <div className="documents-container">
          <div className="documents-header">
            <FaFileAlt className="title-icon" />
            <h2>Case Documents</h2>
            <p className="section-subtitle">View and download case documents (read-only)</p>
          </div>

          <div className="documents-list">
            {caseDocuments.map((caseDoc, caseIndex) => (
              <div key={caseIndex} className="case-document-group">
                <div className="case-document-header">
                  <span className="case-document-number">{caseDoc.caseId}</span>
                  <span className="case-document-name">{caseDoc.caseTitle}</span>
                </div>
                <div className="case-document-items">
                  {caseDoc.documents.map((doc) => (
                    <div key={doc.id} className="document-item">
                      <div className="document-info">
                        <FaFileAlt className="document-icon" />
                        <span className="document-name">{doc.name}</span>
                      </div>
                      <div className="document-actions">
                        <button
                          className="document-action-btn view-btn"
                          onClick={() => handleViewDocument(caseDoc, doc)}
                        >
                          <FaEye />
                          <span>View</span>
                        </button>
                        <button
                          className="document-action-btn download-btn"
                          onClick={() => handleDownloadDocument(caseDoc, doc)}
                        >
                          <FaDownload />
                          <span>Download</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {preview && (
        <div className="doc-preview-overlay" onClick={closePreview}>
          <div className="doc-preview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="doc-preview-header">
              <div className="doc-preview-title">
                <h3>{preview.docName}</h3>
                <p>
                  {preview.caseId} • {preview.caseTitle}
                </p>
              </div>
              <button className="doc-preview-close" onClick={closePreview} aria-label="Close preview">
                ×
              </button>
            </div>

            <iframe className="doc-preview-frame" src={preview.url} title={`Preview ${preview.docName}`} />

            <div className="doc-preview-actions">
              <button
                className="doc-preview-btn"
                onClick={() => window.open(preview.url, "_blank", "noopener,noreferrer")}
              >
                Open in new tab
              </button>
              <button
                className="doc-preview-btn primary"
                onClick={() =>
                  handleDownloadDocument(
                    { caseId: preview.caseId, caseTitle: preview.caseTitle },
                    { name: preview.docName }
                  )
                }
              >
                <FaDownload />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserDocuments;
