import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaInfoCircle, FaArrowLeft, FaArrowRight, FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../styles/register.scss";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle registration logic here
      console.log("Registration attempt:", formData);
      // Navigate to contact details page
      navigate("/contact-details");
    }
  };

  const handleBack = () => {
    navigate("/");
  };

  return (
    <div className="register-page flex flex-col min-h-screen relative">
      <div className="register-background-overlay absolute inset-0"></div>
      
      <Link to="/" className="home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>

      <div className="progress-container flex flex-col gap-4 max-w-2xl w-full mx-auto px-4">
        <div className="progress-header flex items-center gap-4">
          <span className="step-indicator">Step 1 of 3</span>
          <div className="progress-bar flex-1">
            <div className="progress-fill" style={{ width: "0%" }}></div>
          </div>
          <span className="progress-percentage">0%</span>
        </div>

        <div className="step-indicators flex justify-between gap-4">
          <div className="step active flex flex-col items-center gap-2">
            <div className="step-circle active flex items-center justify-center">1</div>
            <span>Account</span>
          </div>
          <div className="step flex flex-col items-center gap-2">
            <div className="step-circle flex items-center justify-center">2</div>
            <span>Contact</span>
          </div>
          <div className="step flex flex-col items-center gap-2">
            <div className="step-circle flex items-center justify-center">3</div>
            <span>Verification</span>
          </div>
        </div>
      </div>

      <div className="register-container flex flex-col items-center justify-center flex-1 px-4 py-8">
        <div className="register-card flex flex-col gap-6 max-w-2xl w-full">
          <h2 className="register-title">Account Information</h2>
          <p className="register-subtitle">
            Create your JusticeLink account. Your role will be automatically detected based on your email domain.
          </p>

          <div className="role-detection-box flex flex-col gap-4 p-4">
            <div className="role-detection-header flex items-center gap-3">
              <FaInfoCircle className="info-icon flex-shrink-0" />
              <h3 className="role-detection-title">Role Auto-Detection</h3>
            </div>
            <p className="role-detection-description">
              Your role (Judge, Lawyer, Clerk, or User) will be automatically identified from your email address. Use official email for role-specific access.
            </p>
            <ul className="role-detection-list">
              <li>Judges: *@justice.gov.in with judge prefix</li>
              <li>Lawyers: *@justice.gov.in with lawyer prefix</li>
              <li>Clerks: *@justice.gov.in with clerk prefix</li>
              <li>Users: Any other email</li>
            </ul>
          </div>

          <form className="register-form flex flex-col gap-6" onSubmit={handleSubmit}>
            <div className="form-row flex flex-col md:flex-row gap-6">
              <div className="form-group flex flex-col gap-2 flex-1">
                <label htmlFor="fullName">
                  <FaUser className="label-icon" />
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={errors.fullName ? "error-input" : ""}
                  required
                />
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>

              <div className="form-group flex flex-col gap-2 flex-1">
                <label htmlFor="email">
                  <FaEnvelope className="label-icon" />
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="your.email@justice.gov.in"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? "error-input" : ""}
                  required
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
            </div>

            <div className="form-row flex flex-col md:flex-row gap-6">
              <div className="form-group flex flex-col gap-2 flex-1">
                <label htmlFor="password">
                  <FaLock className="label-icon" />
                  Password *
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Minimum 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? "error-input" : ""}
                  required
                  minLength={6}
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>

              <div className="form-group flex flex-col gap-2 flex-1">
                <label htmlFor="confirmPassword">
                  <FaLock className="label-icon" />
                  Confirm Password *
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={errors.confirmPassword ? "error-input" : ""}
                  required
                />
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>
            </div>

            <div className="form-actions flex gap-4 items-center justify-between">
              <button type="button" className="back-button" onClick={handleBack}>
                <FaArrowLeft className="button-icon" />
                Back
              </button>
              <button type="submit" className="next-button">
                Next Step
                <FaArrowRight className="button-icon" />
              </button>
            </div>

            <div className="login-link-section">
              <p>
                Already have an account?{" "}
                <Link to="/login" className="login-link">
                  Login Here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
