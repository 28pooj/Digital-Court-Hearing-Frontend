import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFileAlt,
  FaEye,
  FaDownload,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import "../styles/lawyer-dashboard.scss";
import "../styles/document-preview.scss";
import { createSimplePdfBytes } from "../utils/pdf";

const LawyerDocuments = () => {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const caseDocuments = [
    {
      caseNo: "SC/2026/0123",
      caseName: "State vs. Ramesh Kumar",
      documents: [
        { name: "FIR Copy.pdf", id: 1 },
        { name: "Charge Sheet.pdf", id: 2 },
        { name: "Evidence.pdf", id: 3 },
        { name: "Witness Statements.pdf", id: 4 },
      ],
    },
    {
      caseNo: "HC/2026/0456",
      caseName: "ABC Corp vs. XYZ Ltd",
      documents: [
        { name: "Plaint.pdf", id: 1 },
      ],
    },
  ];

  const buildPdfBlobUrl = ({ caseNo, caseName, docName }) => {
    const pdfBytes = createSimplePdfBytes({
      title: docName,
      lines: [
        `Case No: ${caseNo}`,
        `Case Name: ${caseName}`,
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
      caseNo: caseDoc.caseNo,
      caseName: caseDoc.caseName,
      docName: doc.name,
    });

    setPreview((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return {
        url,
        caseNo: caseDoc.caseNo,
        caseName: caseDoc.caseName,
        docName: doc.name,
      };
    });
  };

  const handleDownloadDocument = (caseDoc, doc) => {
    const url = buildPdfBlobUrl({
      caseNo: caseDoc.caseNo,
      caseName: caseDoc.caseName,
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
      <section className="case-documents-section">
        <div className="documents-container">
          <div className="documents-header">
            <FaFileAlt className="title-icon" />
            <h2>Case Documents</h2>
            <p className="section-subtitle">View and download case documents</p>
          </div>

          <div className="documents-list">
            {caseDocuments.map((caseDoc, caseIndex) => (
              <div key={caseIndex} className="case-document-group">
                <div className="case-document-header">
                  <span className="case-document-number">{caseDoc.caseNo}</span>
                  <span className="case-document-name">{caseDoc.caseName}</span>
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
                  {preview.caseNo} • {preview.caseName}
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
                    { caseNo: preview.caseNo, caseName: preview.caseName },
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

export default LawyerDocuments;
