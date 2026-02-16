import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPhone, FaBuilding, FaMapMarkerAlt, FaArrowLeft, FaArrowRight, FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../styles/contact-details.scss";

const ContactDetails = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phoneNumber: "",
    city: "",
    state: "",
    pincode: "",
    fullAddress: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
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
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be 10 digits";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!formData.pincode.trim()) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Pincode must be 6 digits";
    }

    if (!formData.fullAddress.trim()) {
      newErrors.fullAddress = "Full address is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission - navigate to next step
      console.log("Contact details:", formData);
      navigate("/verification");
    }
  };

  const handleBack = () => {
    navigate("/register");
  };

  return (
    <div className="contact-details-page">
      <div className="contact-details-background-overlay"></div>
      
      <Link to="/" className="home-link">
        <FaHome className="home-icon" />
        Back to Home
      </Link>

      <div className="progress-container">
        <div className="progress-header">
          <span className="step-indicator">Step 2 of 3</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "67%" }}></div>
          </div>
          <span className="progress-percentage">67%</span>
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
          <div className="step active">
            <div className="step-circle active">2</div>
            <span>Contact</span>
          </div>
          <div className="step">
            <div className="step-circle">3</div>
            <span>Verification</span>
          </div>
        </div>
      </div>

      <div className="contact-details-container">
        <div className="contact-details-card">
          <h2 className="contact-details-title">Contact Details</h2>
          <p className="contact-details-subtitle">
            Provide your contact information for communication and notifications.
          </p>

          <form className="contact-details-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phoneNumber">
                  <FaPhone className="label-icon" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  placeholder="10-digit mobile number"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className={errors.phoneNumber ? "error-input" : ""}
                  maxLength={10}
                  required
                />
                {errors.phoneNumber && <span className="error-message">{errors.phoneNumber}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="city">
                  <FaBuilding className="label-icon" />
                  City *
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="Your city"
                  value={formData.city}
                  onChange={handleChange}
                  className={errors.city ? "error-input" : ""}
                  required
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="state">
                  <FaMapMarkerAlt className="label-icon" />
                  State *
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  placeholder="Your state"
                  value={formData.state}
                  onChange={handleChange}
                  className={errors.state ? "error-input" : ""}
                  required
                />
                {errors.state && <span className="error-message">{errors.state}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="pincode">
                  <FaMapMarkerAlt className="label-icon" />
                  Pincode *
                </label>
                <input
                  type="text"
                  id="pincode"
                  name="pincode"
                  placeholder="6-digit pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  className={errors.pincode ? "error-input" : ""}
                  maxLength={6}
                  required
                />
                {errors.pincode && <span className="error-message">{errors.pincode}</span>}
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="fullAddress">
                <FaMapMarkerAlt className="label-icon" />
                Full Address *
              </label>
              <textarea
                id="fullAddress"
                name="fullAddress"
                placeholder="Complete address with street, locality"
                value={formData.fullAddress}
                onChange={handleChange}
                className={errors.fullAddress ? "error-input" : ""}
                rows={3}
                required
              />
              {errors.fullAddress && <span className="error-message">{errors.fullAddress}</span>}
            </div>

            <div className="form-actions">
              <button type="button" className="back-button" onClick={handleBack}>
                <FaArrowLeft className="button-icon" />
                Back
              </button>
              <button type="submit" className="next-button">
                Next Step
                <FaArrowRight className="button-icon" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
