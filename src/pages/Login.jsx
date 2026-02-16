import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaArrowRight, FaHome } from "react-icons/fa";
import { GiScales } from "react-icons/gi";
import "../styles/login.scss";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt:", { email, password });
    
    // Check email to determine user role and redirect accordingly
    const emailLower = email.toLowerCase();
    
    if (emailLower.includes("judge") || emailLower.includes("justice")) {
      // Navigate to judge dashboard
      navigate("/judge-dashboard");
    } else if (
      emailLower.includes("lawyer") ||
      emailLower.includes("advocate") ||
      // common shorthand patterns for advocates/lawyers
      emailLower.startsWith("adv") ||
      emailLower.includes("adv.") ||
      emailLower.includes("adv_") ||
      emailLower.includes("adv-")
    ) {
      // Navigate to lawyer dashboard
      navigate("/lawyer-dashboard");
    } else if (emailLower.includes("clerk")) {
      // Navigate to clerk dashboard
      navigate("/clerk-dashboard");
    } else if (emailLower.includes("user") || emailLower.includes("@")) {
      // Navigate to user dashboard (default for regular users)
      navigate("/user-dashboard");
    } else {
      // Navigate to home for other users
      navigate("/");
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setShowForgotPassword(true);
  };

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    if (forgotEmail) {
      alert(`Password reset link has been sent to ${forgotEmail}`);
      setShowForgotPassword(false);
      setForgotEmail("");
    }
  };

  return (
    <div className="login-page flex flex-col min-h-screen relative">
      <div className="login-background-overlay absolute inset-0"></div>
      
      <Link to="/" className="home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>

      <div className="login-header flex items-center justify-center py-6">
        <div className="login-brand-inline flex items-center gap-4">
          <div className="login-logo-inline flex items-center justify-center">
            <GiScales className="login-logo-icon" />
          </div>
          <div className="login-brand-text flex flex-col gap-1">
            <h1>JusticeLink</h1>
            <span>Court Management System</span>
          </div>
        </div>
      </div>

      <div className="login-container flex flex-col items-center justify-center flex-1 px-4 py-8">
        <div className="login-card flex flex-col gap-6 max-w-md w-full">
          {!showForgotPassword ? (
            <>
              <h2 className="login-title">Secure Login</h2>
              <p className="login-subtitle">Access your JusticeLink account</p>
              <p className="login-hint">
                Your role is automatically detected from your email.
              </p>

              <form className="login-form flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="form-group flex flex-col gap-2">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="your.email@justice.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group flex flex-col gap-2">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="forgot-password">
                  <a href="#" className="forgot-link" onClick={handleForgotPassword}>
                    Forgot Password?
                  </a>
                </div>

                <button type="submit" className="login-button">
                  Login to Dashboard
                  <FaArrowRight className="button-arrow" />
                </button>

                <div className="register-link-section">
                  <p>
                    Don't have an account?{" "}
                    <Link to="/register" className="register-link">
                      Register Here
                    </Link>
                  </p>
                </div>
              </form>
            </>
          ) : (
            <div className="forgot-password-form flex flex-col gap-6">
              <h2 className="login-title">Forgot Password</h2>
              <p className="login-subtitle">Enter your email to receive a password reset link</p>
              
              <form className="login-form flex flex-col gap-4" onSubmit={handleForgotPasswordSubmit}>
                <div className="form-group flex flex-col gap-2">
                  <label htmlFor="forgotEmail">Email Address</label>
                  <input
                    type="email"
                    id="forgotEmail"
                    name="forgotEmail"
                    placeholder="your.email@justice.gov.in"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-actions-forgot flex gap-4 items-center justify-between">
                  <button 
                    type="button" 
                    className="back-to-login-button"
                    onClick={() => setShowForgotPassword(false)}
                  >
                    Back to Login
                  </button>
                  <button type="submit" className="login-button">
                    Send Reset Link
                    <FaArrowRight className="button-arrow" />
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
