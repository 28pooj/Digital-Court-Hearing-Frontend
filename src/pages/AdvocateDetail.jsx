import { useParams, Link } from "react-router-dom";
import "../styles/advocate-detail.scss";
import { FaHome, FaClock, FaFileAlt, FaGraduationCap } from "react-icons/fa";
import { advocatesDetail } from "../data/advocatesData";

const AdvocateDetail = () => {
  const { id } = useParams();
  const advocate = advocatesDetail[id];

  if (!advocate) {
    return (
      <div className="advocate-detail-page">
        <div className="advocate-detail-container">
          <h1>Advocate Not Found</h1>
          <p>The requested advocate could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="advocate-detail-page flex flex-col min-h-screen">
      <Link to="/" className="back-to-home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <div className="advocate-detail-container flex flex-col max-w-4xl w-full mx-auto px-4">
        <div className="advocate-header flex flex-col md:flex-row gap-6 items-start">
          <div className="advocate-image-container relative overflow-hidden flex-shrink-0">
            <img src={advocate.image} alt={advocate.name} className="advocate-image-large object-cover w-full h-full" />
            <div className="court-tag-large">{advocate.court}</div>
          </div>
          <div className="advocate-info">
            <h1 className="advocate-name-large">{advocate.name}</h1>
            <p className="advocate-designation-large">{advocate.designation}</p>
            <p className="advocate-court-large">{advocate.court}</p>
            <div className="advocate-stats-large">
              <div className="stat-item">
                <FaGraduationCap className="stat-icon" />
                <span>{advocate.practiceArea}</span>
              </div>
              <div className="stat-item">
                <FaClock className="stat-icon" />
                <span>{advocate.experience} years experience</span>
              </div>
              <div className="stat-item">
                <FaFileAlt className="stat-icon" />
                <span>{advocate.cases}+ cases</span>
              </div>
            </div>
          </div>
        </div>

        <div className="advocate-content flex flex-col gap-8">
          <section className="advocate-section flex flex-col gap-2">
            <h2>About</h2>
            <p>{advocate.about}</p>
          </section>

          <section className="advocate-section">
            <h2>Professional Practice & Expertise</h2>
            <p>{advocate.role}</p>
          </section>

          <section className="advocate-section">
            <h2>
              <FaGraduationCap className="section-icon" />
              Qualifications
            </h2>
            <p>{advocate.qualifications}</p>
          </section>

          <section className="advocate-section">
            <h2>
              <FaFileAlt className="section-icon" />
              Notable Cases
            </h2>
            <p>{advocate.notableCases}</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AdvocateDetail;
