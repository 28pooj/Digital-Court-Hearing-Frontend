import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaIdCard, FaFileAlt, FaCheck, FaArrowLeft, FaUpload, FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../styles/id-verification.scss";

const IDVerification = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    idProofType: "Aadhar Card",
    idNumber: "",
    idFile: null,
  });
  const [errors, setErrors] = useState({});
  const [dragActive, setDragActive] = useState(false);

  const handleChange = (e) => {
    if (e.target.name === "idFile") {
      const file = e.target.files[0];
      if (file) {
        // Validate file type and size
        const validTypes = ["application/pdf", "image/jpeg", "image/jpg", "image/png"];
        const maxSize = 5 * 1024 * 1024; // 5MB

        if (!validTypes.includes(file.type)) {
          setErrors({
            ...errors,
            idFile: "Please upload a PDF, JPG, or PNG file",
          });
          return;
        }

        if (file.size > maxSize) {
          setErrors({
            ...errors,
            idFile: "File size must be less than 5MB",
          });
          return;
        }

        setFormData({
          ...formData,
          idFile: file,
        });
        setErrors({
          ...errors,
          idFile: "",
        });
      }
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
      // Clear error when user starts typing
      if (errors[e.target.name]) {
        setErrors({
          ...errors,
          [e.target.name]: "",
        });
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.idNumber.trim()) {
      newErrors.idNumber = "ID number is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission - complete registration
      console.log("ID Verification:", formData);
      alert("Registration completed successfully!");
      navigate("/login");
    }
  };

  const handleBack = () => {
    navigate("/contact-details");
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const validTypes = ["application/pdf", "image/jpeg", "image/jpg", "image/png"];
      const maxSize = 5 * 1024 * 1024;

      if (!validTypes.includes(file.type)) {
        setErrors({
          ...errors,
          idFile: "Please upload a PDF, JPG, or PNG file",
        });
        return;
      }

      if (file.size > maxSize) {
        setErrors({
          ...errors,
          idFile: "File size must be less than 5MB",
        });
        return;
      }

      setFormData({
        ...formData,
        idFile: file,
      });
      setErrors({
        ...errors,
        idFile: "",
      });
    }
  };

  return (
    <div className="id-verification-page">
      <div className="id-verification-background-overlay"></div>
      
      <Link to="/" className="home-link">
        <FaHome className="home-icon" />
        Back to Home
      </Link>

      <div className="progress-container">
        <div className="progress-header">
          <span className="step-indicator">Step 3 of 3</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "100%" }}></div>
          </div>
          <span className="progress-percentage">100%</span>
        </div>

        <div className="step-indicators">
          <div className="step completed">
            <div className="step-circle completed">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span>Account</span>
          </div>
          <div className="step completed">
            <div className="step-circle completed">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span>Contact</span>
          </div>
          <div className="step active">
            <div className="step-circle active">3</div>
            <span>Verification</span>
          </div>
        </div>
      </div>

      <div className="id-verification-container">
        <div className="id-verification-card">
          <h2 className="id-verification-title">ID Verification</h2>
          <p className="id-verification-subtitle">
            Upload your ID proof for verification and security purposes.
          </p>

          <form className="id-verification-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="idProofType">
                <FaIdCard className="label-icon" />
                ID Proof Type *
              </label>
              <select
                id="idProofType"
                name="idProofType"
                value={formData.idProofType}
                onChange={handleChange}
                className="select-input"
              >
                <option value="Aadhar Card">Aadhar Card</option>
                <option value="PAN Card">PAN Card</option>
                <option value="Driving License">Driving License</option>
                <option value="Passport">Passport</option>
                <option value="Voter ID">Voter ID</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="idNumber">
                <FaFileAlt className="label-icon" />
                ID Number *
              </label>
              <input
                type="text"
                id="idNumber"
                name="idNumber"
                placeholder="Enter ID number"
                value={formData.idNumber}
                onChange={handleChange}
                className={errors.idNumber ? "error-input" : ""}
                required
              />
              {errors.idNumber && <span className="error-message">{errors.idNumber}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="idFile">
                Upload ID Proof (Optional)
              </label>
              <div
                className={`file-upload-area ${dragActive ? "drag-active" : ""} ${formData.idFile ? "has-file" : ""}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  id="idFile"
                  name="idFile"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleChange}
                  className="file-input"
                />
                {formData.idFile ? (
                  <div className="file-upload-content">
                    <FaCheck className="upload-icon success" />
                    <p className="file-name">{formData.idFile.name}</p>
                    <p className="file-size">
                      {(formData.idFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                ) : (
                  <div className="file-upload-content">
                    <FaUpload className="upload-icon" />
                    <p className="upload-text">Click to upload or drag and drop</p>
                    <p className="upload-hint">PDF, JPG, PNG up to 5MB</p>
                  </div>
                )}
              </div>
              {errors.idFile && <span className="error-message">{errors.idFile}</span>}
            </div>

            <div className="role-specific-box">
              <div className="role-specific-header">
                <FaCheck className="check-icon" />
                <h3 className="role-specific-title">Role-Specific Details</h3>
              </div>
              <p className="role-specific-description">
                Based on your email, additional verification details may be required:
              </p>
              <ul className="role-specific-list">
                <li>Lawyers: Bar Council Registration Number (backend)</li>
                <li>Judges: Judicial Service ID (backend)</li>
                <li>Clerks: Office ID (backend)</li>
              </ul>
            </div>

            <div className="form-actions">
              <button type="button" className="back-button" onClick={handleBack}>
                <FaArrowLeft className="button-icon" />
                Back
              </button>
              <button type="submit" className="complete-button">
                <FaCheck className="button-icon" />
                Complete Registration
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default IDVerification;
