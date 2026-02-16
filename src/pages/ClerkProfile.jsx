import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaSearch,
  FaBell,
  FaPhone,
  FaEnvelope,
  FaIdCard,
  FaEdit,
  FaBriefcase,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaSave,
  FaTimes,
  FaBuilding,
  FaCalendarAlt,
  FaChartBar,
} from "react-icons/fa";
import "../styles/clerk-dashboard.scss";

const ClerkProfile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [clerkData, setClerkData] = useState({
    fullName: "Mr. Ramesh Clerk",
    designation: "Court Clerk",
    courtName: "Delhi District Court",
    courtId: "CLK-2024-1523",
    yearsOfService: 8,
    processedRequests: 1247,
    email: "ramesh.clerk@delhicourt.in",
    phone: "+91 98765 43210",
    officePhone: "+91 11 2345 6789",
    address: "District Court Complex, Tis Hazari, Delhi - 110054",
    status: "Active",
    qualification: "Bachelor's in Law, Diploma in Court Management",
    enrollmentYear: "2016",
  });
  const [editedData, setEditedData] = useState({});

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const handleEdit = () => {
    setEditedData({ ...clerkData });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({});
  };

  const handleSave = () => {
    setClerkData({ ...editedData });
    setIsEditing(false);
    setEditedData({});
    alert("Profile updated successfully!");
  };

  const handleInputChange = (field, value) => {
    setEditedData({ ...editedData, [field]: value });
  };

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>Clerk Profile</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
       
        {!isEditing ? (
          <button className="edit-profile-btn" onClick={handleEdit}>
            <FaEdit />
            <span>Edit Profile</span>
          </button>
        ) : (
          <div className="edit-actions">
            <button className="save-btn" onClick={handleSave}>
              <FaSave />
              <span>Save</span>
            </button>
            <button className="cancel-btn" onClick={handleCancel}>
              <FaTimes />
              <span>Cancel</span>
            </button>
          </div>
        )}
      </div>

      {/* Profile Overview Card */}
      <section className="clerk-profile-section">
        <div className="profile-overview-card">
          <div className="profile-photo-section">
            <div className="profile-photo-large">
              <div className="clerk-avatar-large">MRC</div>
            </div>
          </div>
          
          <div className="profile-info-section">
            {isEditing ? (
              <>
                <input
                  type="text"
                  className="profile-edit-input"
                  value={editedData.fullName || clerkData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                />
                <input
                  type="text"
                  className="profile-edit-input"
                  value={editedData.designation || clerkData.designation}
                  onChange={(e) => handleInputChange("designation", e.target.value)}
                />
                <input
                  type="text"
                  className="profile-edit-input"
                  value={editedData.courtName || clerkData.courtName}
                  onChange={(e) => handleInputChange("courtName", e.target.value)}
                />
              </>
            ) : (
              <>
                <h1 className="profile-name">{clerkData.fullName}</h1>
                <p className="profile-designation">{clerkData.designation}</p>
                <p className="profile-court">{clerkData.courtName}</p>
              </>
            )}
            
            <div className="profile-stats">
              <div className="stat-box">
                <div className="stat-value">{clerkData.yearsOfService}</div>
                <div className="stat-label">Years of Service</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">{clerkData.processedRequests}</div>
                <div className="stat-label">Processed Requests</div>
              </div>
              <div className="stat-box">
                <div className="stat-value status-active">
                  <FaCheckCircle />
                  {clerkData.status}
                </div>
                <div className="stat-label">Status</div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information Cards */}
        <div className="info-grid">
          <div className="info-card">
            <h3 className="info-card-title">Professional Details</h3>
            <div className="info-row">
              <FaBuilding className="info-icon" />
              <div className="info-content">
                <label>Court Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.courtName || clerkData.courtName}
                    onChange={(e) => handleInputChange("courtName", e.target.value)}
                  />
                ) : (
                  <p>{clerkData.courtName}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaIdCard className="info-icon" />
              <div className="info-content">
                <label>Court ID</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.courtId || clerkData.courtId}
                    onChange={(e) => handleInputChange("courtId", e.target.value)}
                  />
                ) : (
                  <p>{clerkData.courtId}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaCalendarAlt className="info-icon" />
              <div className="info-content">
                <label>Enrollment Year</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.enrollmentYear || clerkData.enrollmentYear}
                    onChange={(e) => handleInputChange("enrollmentYear", e.target.value)}
                  />
                ) : (
                  <p>{clerkData.enrollmentYear}</p>
                )}
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3 className="info-card-title">Contact Information</h3>
            <div className="info-row">
              <FaEnvelope className="info-icon" />
              <div className="info-content">
                <label>Official Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    className="info-edit-input"
                    value={editedData.email || clerkData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                ) : (
                  <p>{clerkData.email}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaPhone className="info-icon" />
              <div className="info-content">
                <label>Mobile Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    className="info-edit-input"
                    value={editedData.phone || clerkData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                ) : (
                  <p>{clerkData.phone}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaPhone className="info-icon" />
              <div className="info-content">
                <label>Office Phone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    className="info-edit-input"
                    value={editedData.officePhone || clerkData.officePhone}
                    onChange={(e) => handleInputChange("officePhone", e.target.value)}
                  />
                ) : (
                  <p>{clerkData.officePhone}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaMapMarkerAlt className="info-icon" />
              <div className="info-content">
                <label>Office Address</label>
                {isEditing ? (
                  <textarea
                    className="info-edit-input"
                    value={editedData.address || clerkData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    rows="2"
                  />
                ) : (
                  <p>{clerkData.address}</p>
                )}
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3 className="info-card-title">Qualifications</h3>
            <div className="info-row">
              <FaBriefcase className="info-icon" />
              <div className="info-content">
                <label>Education</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.qualification || clerkData.qualification}
                    onChange={(e) => handleInputChange("qualification", e.target.value)}
                  />
                ) : (
                  <p>{clerkData.qualification}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ClerkProfile;
