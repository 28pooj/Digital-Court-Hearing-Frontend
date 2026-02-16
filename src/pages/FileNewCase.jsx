import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaFileAlt,
  FaTimes,
  FaSave,
  FaCalendarDay,
  FaBuilding,
  FaGavel,
  FaUser,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import "../styles/user-dashboard.scss";

const FileNewCase = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    caseType: "",
    matter: "",
    description: "",
    court: "",
    filingDate: "",
    petitionerName: "",
    respondentName: "",
    lawyerName: "",
    documents: [],
  });

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({
      ...prev,
      documents: [...prev.documents, ...files],
    }));
  };

  const handleRemoveDocument = (index) => {
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Filing new case:", formData);
    alert("Case filed successfully! Your case will be reviewed.");
    navigate("/user-dashboard");
  };

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>File New Case</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
        
        <button 
          className="back-btn"
          onClick={() => navigate("/user-dashboard")}
        >
          <FaTimes />
          <span>Cancel</span>
        </button>
      </div>

      {/* File New Case Form */}
      <section className="file-new-case-section">
        <div className="file-case-container">
          <div className="file-case-header">
            <FaFileAlt className="title-icon" />
            <h2>Case Filing Form</h2>
            <p className="section-subtitle">Fill in the details to file a new case</p>
          </div>

          <form className="file-case-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="caseType">
                  <FaGavel className="label-icon" />
                  Case Type *
                </label>
                <select
                  id="caseType"
                  name="caseType"
                  value={formData.caseType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Case Type</option>
                  <option value="Civil">Civil</option>
                  <option value="Criminal">Criminal</option>
                  <option value="Consumer">Consumer</option>
                  <option value="Family">Family</option>
                  <option value="Property">Property</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="court">
                  <FaBuilding className="label-icon" />
                  Court *
                </label>
                <select
                  id="court"
                  name="court"
                  value={formData.court}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Court</option>
                  <option value="Supreme Court of India">Supreme Court of India</option>
                  <option value="High Court Delhi">High Court Delhi</option>
                  <option value="District Court Mumbai">District Court Mumbai</option>
                  <option value="Consumer Court Delhi">Consumer Court Delhi</option>
                  <option value="Family Court Delhi">Family Court Delhi</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="matter">
                <FaFileAlt className="label-icon" />
                Matter/Subject *
              </label>
              <input
                type="text"
                id="matter"
                name="matter"
                value={formData.matter}
                onChange={handleInputChange}
                placeholder="e.g., Civil Dispute - Property Matter"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">
                Case Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Provide a detailed description of your case..."
                rows="5"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="filingDate">
                  <FaCalendarDay className="label-icon" />
                  Filing Date *
                </label>
                <input
                  type="date"
                  id="filingDate"
                  name="filingDate"
                  value={formData.filingDate}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="lawyerName">
                  <FaUser className="label-icon" />
                  Lawyer Name
                </label>
                <input
                  type="text"
                  id="lawyerName"
                  name="lawyerName"
                  value={formData.lawyerName}
                  onChange={handleInputChange}
                  placeholder="e.g., Adv. Sanjay Mehta"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="petitionerName">
                  Petitioner Name *
                </label>
                <input
                  type="text"
                  id="petitionerName"
                  name="petitionerName"
                  value={formData.petitionerName}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="respondentName">
                  Respondent Name *
                </label>
                <input
                  type="text"
                  id="respondentName"
                  name="respondentName"
                  value={formData.respondentName}
                  onChange={handleInputChange}
                  placeholder="Opposing party name"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="documents">
                Supporting Documents
              </label>
              <div className="file-upload-area">
                <input
                  type="file"
                  id="documents"
                  name="documents"
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
                <label htmlFor="documents" className="file-upload-label">
                  <FaPlus />
                  <span>Click to upload documents</span>
                  <small>PDF, DOC, DOCX, JPG, PNG up to 10MB each</small>
                </label>
              </div>

              {formData.documents.length > 0 && (
                <div className="uploaded-files-list">
                  {formData.documents.map((file, index) => (
                    <div key={index} className="uploaded-file-item">
                      <FaFileAlt />
                      <span>{file.name}</span>
                      <button
                        type="button"
                        className="remove-file-btn"
                        onClick={() => handleRemoveDocument(index)}
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-form-btn" onClick={() => navigate("/user-dashboard")}>
                Cancel
              </button>
              <button type="submit" className="submit-form-btn">
                <FaSave />
                <span>File Case</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default FileNewCase;
