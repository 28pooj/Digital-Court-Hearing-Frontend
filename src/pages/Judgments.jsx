import { useNavigate } from "react-router-dom";
import {
  FaGavel,
  FaPlus,
} from "react-icons/fa";
import "../styles/user-dashboard.scss";

const Judgments = () => {
  const navigate = useNavigate();

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>Judgments</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
      </div>

      {/* Judgments Section */}
      <section className="judgments-section">
        <div className="judgments-container">
          <div className="judgments-header">
            <FaGavel className="title-icon purple" />
            <h2>Case Judgments</h2>
            <p className="section-subtitle">View and download final judgments</p>
          </div>

          <div className="empty-state">
            <FaGavel className="empty-icon" />
            <h3>No judgments available yet</h3>
            <p>Final judgments will appear here once issued</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Judgments;
