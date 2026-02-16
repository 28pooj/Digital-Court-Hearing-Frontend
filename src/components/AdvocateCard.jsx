import { Link } from "react-router-dom";
import { FaClock, FaFileAlt, FaGraduationCap } from "react-icons/fa";
import "../styles/advocate-card.scss";

const AdvocateCard = ({ advocate }) => {
  return (
    <Link to={`/advocates/${advocate.id}`} className="advocate-card">
      <div className="advocate-image-container">
        <img src={advocate.image} alt={advocate.name} className="advocate-image" />
        <span className="court-tag">
          {advocate.court}
        </span>
      </div>
      <div className="advocate-details">
        <h3 className="advocate-name">{advocate.name}</h3>
        <p className="advocate-designation">{advocate.designation}</p>
        <div className="advocate-info">
          <div className="advocate-info-item">
            <FaGraduationCap className="info-icon" />
            <span>{advocate.practiceArea}</span>
          </div>
          <div className="advocate-stats">
            <div className="stat-item">
              <FaClock className="stat-icon" />
              <span className="stat-text">{advocate.experience} years</span>
            </div>
            <div className="stat-item">
              <FaFileAlt className="stat-icon" />
              <span className="stat-text">{advocate.cases}+ cases</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AdvocateCard;
