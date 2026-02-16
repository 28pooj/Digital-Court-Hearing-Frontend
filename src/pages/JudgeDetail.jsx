import { useParams, Link } from "react-router-dom";
import "../styles/judge-detail.scss";
import { FaHome, FaGraduationCap, FaGavel } from "react-icons/fa";
import { judgesDetail } from "../data/judgesData";

const JudgeDetail = () => {
  const { id } = useParams();
  const judge = judgesDetail[id];

  if (!judge) {
    return (
      <div className="judge-detail-page">
        <div className="judge-detail-container">
          <h1>Judge Not Found</h1>
          <p>The requested judge could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="judge-detail-page flex flex-col min-h-screen">
      <Link to="/" className="back-to-home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <div className="judge-detail-container flex flex-col max-w-4xl w-full mx-auto px-4">
        <div className="judge-header flex flex-col md:flex-row gap-6 items-start">
          <div className="judge-image-container relative overflow-hidden flex-shrink-0">
            <img src={judge.image} alt={judge.name} className="judge-image-large object-cover w-full h-full" />
            <div className="judge-badge-overlay">{judge.court}</div>
          </div>
          <div className="judge-info">
            <h1 className="judge-name-large">{judge.name}</h1>
            <p className="judge-designation-large">{judge.designation}</p>
            <p className="judge-court">{judge.court}</p>
            <div className="judge-stats">
              <div className="stat-item">
                <FaGraduationCap className="stat-icon" />
                <span>{judge.specialization}</span>
              </div>
              <div className="stat-item">
                <span className="experience-text-large">{judge.experience} years experience</span>
              </div>
            </div>
          </div>
        </div>

        <div className="judge-content flex flex-col gap-8">
          <section className="judge-section flex flex-col gap-2">
            <h2>About</h2>
            <p>{judge.about}</p>
          </section>

          <section className="judge-section">
            <h2>Judicial Role & Responsibilities</h2>
            <p>{judge.role}</p>
          </section>

          <section className="judge-section">
            <h2>
              <FaGraduationCap className="section-icon" />
              Qualifications
            </h2>
            <p>{judge.qualifications}</p>
          </section>

          <section className="judge-section">
            <h2>
              <FaGavel className="section-icon" />
              Notable Cases
            </h2>
            <p>{judge.notableCases}</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default JudgeDetail;
