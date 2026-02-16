import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaSearch,
  FaGavel,
  FaPhone,
  FaEnvelope,
  FaIdCard,
  FaEdit,
  FaBriefcase,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaSave,
  FaTimes,
  FaBuilding,
  FaCalendarAlt,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import "../styles/lawyer-dashboard.scss";

const LawyerProfile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [lawyerData, setLawyerData] = useState({
    fullName: "Adv. Sanjay Mohan Sharma",
    designation: "Senior Advocate",
    specialization: "Criminal Law, Constitutional Law, Commercial Law",
    barCouncilId: "BC/2020/12345",
    barCouncil: "Bar Council of Delhi",
    enrollmentYear: "2010",
    yearsOfPractice: 14,
    totalCases: 342,
    activeCases: 18,
    email: "sanjay.sharma@lawfirm.in",
    phone: "+91 98765 43210",
    officePhone: "+91 11 2345 6789",
    address: "Law Chambers, Sector 18, Noida - 201301, Uttar Pradesh",
    status: "Active",
    qualification: "LLB, LLM - Delhi University",
    additionalQualification: "Diploma in Intellectual Property Rights",
    practiceAreas: ["Criminal Law", "Constitutional Law", "Commercial Law", "Property Law"],
    languages: ["Hindi", "English", "Punjabi"],
  });
  const [editedData, setEditedData] = useState({});

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const handleEdit = () => {
    setEditedData({ ...lawyerData });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({});
  };

  const handleSave = () => {
    setLawyerData({ ...editedData });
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
          <h2>Lawyer Profile</h2>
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
      <section className="lawyer-profile-section">
        <div className="profile-overview-card">
          <div className="profile-photo-section">
            <div className="profile-photo-large">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces" 
                alt="Lawyer Profile" 
                className="profile-photo-img"
              />
            </div>
          </div>
          
          <div className="profile-info-section">
            {isEditing ? (
              <>
                <input
                  type="text"
                  className="profile-edit-input"
                  value={editedData.fullName || lawyerData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                />
                <input
                  type="text"
                  className="profile-edit-input"
                  value={editedData.designation || lawyerData.designation}
                  onChange={(e) => handleInputChange("designation", e.target.value)}
                />
                <input
                  type="text"
                  className="profile-edit-input"
                  value={editedData.specialization || lawyerData.specialization}
                  onChange={(e) => handleInputChange("specialization", e.target.value)}
                />
              </>
            ) : (
              <>
                <h1 className="profile-name">{lawyerData.fullName}</h1>
                <p className="profile-designation">{lawyerData.designation}</p>
                <p className="profile-specialization">{lawyerData.specialization}</p>
              </>
            )}
            
            <div className="profile-stats">
              <div className="stat-box">
                <div className="stat-value">{lawyerData.yearsOfPractice}</div>
                <div className="stat-label">Years of Practice</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">{lawyerData.totalCases}</div>
                <div className="stat-label">Total Cases</div>
              </div>
              <div className="stat-box">
                <div className="stat-value status-active">
                  <FaCheckCircle />
                  {lawyerData.status}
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
              <FaBriefcase className="info-icon" />
              <div className="info-content">
                <label>Bar Council Registration</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.barCouncilId || lawyerData.barCouncilId}
                    onChange={(e) => handleInputChange("barCouncilId", e.target.value)}
                  />
                ) : (
                  <p>{lawyerData.barCouncilId}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaIdCard className="info-icon" />
              <div className="info-content">
                <label>Bar Council</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.barCouncil || lawyerData.barCouncil}
                    onChange={(e) => handleInputChange("barCouncil", e.target.value)}
                  />
                ) : (
                  <p>{lawyerData.barCouncil}</p>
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
                    value={editedData.enrollmentYear || lawyerData.enrollmentYear}
                    onChange={(e) => handleInputChange("enrollmentYear", e.target.value)}
                  />
                ) : (
                  <p>{lawyerData.enrollmentYear}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaBuilding className="info-icon" />
              <div className="info-content">
                <label>Active Cases</label>
                <p>{lawyerData.activeCases}</p>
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
                    value={editedData.email || lawyerData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                ) : (
                  <p>{lawyerData.email}</p>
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
                    value={editedData.phone || lawyerData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                ) : (
                  <p>{lawyerData.phone}</p>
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
                    value={editedData.officePhone || lawyerData.officePhone}
                    onChange={(e) => handleInputChange("officePhone", e.target.value)}
                  />
                ) : (
                  <p>{lawyerData.officePhone}</p>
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
                    value={editedData.address || lawyerData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    rows="2"
                  />
                ) : (
                  <p>{lawyerData.address}</p>
                )}
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3 className="info-card-title">Qualifications</h3>
            <div className="info-row">
              <FaGraduationCap className="info-icon" />
              <div className="info-content">
                <label>Education</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.qualification || lawyerData.qualification}
                    onChange={(e) => handleInputChange("qualification", e.target.value)}
                  />
                ) : (
                  <p>{lawyerData.qualification}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaGraduationCap className="info-icon" />
              <div className="info-content">
                <label>Additional Qualifications</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.additionalQualification || lawyerData.additionalQualification}
                    onChange={(e) => handleInputChange("additionalQualification", e.target.value)}
                  />
                ) : (
                  <p>{lawyerData.additionalQualification}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaBriefcase className="info-icon" />
              <div className="info-content">
                <label>Practice Areas</label>
                <div className="practice-areas">
                  {lawyerData.practiceAreas.map((area, index) => (
                    <span key={index} className="practice-area-tag">{area}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="info-row">
              <FaUser className="info-icon" />
              <div className="info-content">
                <label>Languages</label>
                <div className="languages">
                  {lawyerData.languages.map((lang, index) => (
                    <span key={index} className="language-tag">{lang}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LawyerProfile;
