import { useState } from "react";
import {
  FaUser,
  FaPlus,
  FaPhone,
  FaEnvelope,
  FaIdCard,
  FaEdit,
  FaBriefcase,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaSave,
  FaTimes,
  FaCalendarAlt,
  FaBell,

} from "react-icons/fa";
import "../styles/user-dashboard.scss";

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    fullName: "Ravi Kumar",
    designation: "User",
    email: "ravi.kumar@example.com",
    phone: "+91 98765 43210",
    address: "123 Main Street, New Delhi - 110001",
    status: "Active",
    registrationDate: "2024-01-15",
    totalCases: 2,
  });
  const [editedData, setEditedData] = useState({});

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const handleEdit = () => {
    setEditedData({ ...userData });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({});
  };

  const handleSave = () => {
    setUserData({ ...editedData });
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
          <h2>Profile</h2>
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
      <section className="user-profile-section">
        <div className="profile-overview-card">
          <div className="profile-photo-section">
            <div className="profile-photo-large">
              <div className="user-avatar-large">RK</div>
            </div>
          </div>
          
          <div className="profile-info-section">
            {isEditing ? (
              <>
                <input
                  type="text"
                  className="profile-edit-input"
                  value={editedData.fullName || userData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                />
                <input
                  type="text"
                  className="profile-edit-input"
                  value={editedData.designation || userData.designation}
                  onChange={(e) => handleInputChange("designation", e.target.value)}
                />
              </>
            ) : (
              <>
                <h1 className="profile-name">{userData.fullName}</h1>
                <p className="profile-designation">{userData.designation}</p>
              </>
            )}
            
            <div className="profile-stats">
              <div className="stat-box">
                <div className="stat-value">{userData.totalCases}</div>
                <div className="stat-label">Total Cases</div>
              </div>
              <div className="stat-box">
                <div className="stat-value status-active">
                  <FaCheckCircle />
                  {userData.status}
                </div>
                <div className="stat-label">Status</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">{userData.registrationDate}</div>
                <div className="stat-label">Registered On</div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information Cards */}
        <div className="info-grid">
          <div className="info-card">
            <h3 className="info-card-title">Personal Details</h3>
            <div className="info-row">
              <FaIdCard className="info-icon" />
              <div className="info-content">
                <label>Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.fullName || userData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                  />
                ) : (
                  <p>{userData.fullName}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaBriefcase className="info-icon" />
              <div className="info-content">
                <label>Designation</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-edit-input"
                    value={editedData.designation || userData.designation}
                    onChange={(e) => handleInputChange("designation", e.target.value)}
                  />
                ) : (
                  <p>{userData.designation}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaCalendarAlt className="info-icon" />
              <div className="info-content">
                <label>Registration Date</label>
                <p>{userData.registrationDate}</p>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3 className="info-card-title">Contact Information</h3>
            <div className="info-row">
              <FaEnvelope className="info-icon" />
              <div className="info-content">
                <label>Email Address</label>
                {isEditing ? (
                  <input
                    type="email"
                    className="info-edit-input"
                    value={editedData.email || userData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                ) : (
                  <p>{userData.email}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaPhone className="info-icon" />
              <div className="info-content">
                <label>Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    className="info-edit-input"
                    value={editedData.phone || userData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                ) : (
                  <p>{userData.phone}</p>
                )}
              </div>
            </div>
            <div className="info-row">
              <FaMapMarkerAlt className="info-icon" />
              <div className="info-content">
                <label>Address</label>
                {isEditing ? (
                  <textarea
                    className="info-edit-input"
                    value={editedData.address || userData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    rows="2"
                  />
                ) : (
                  <p>{userData.address}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default UserProfile;
