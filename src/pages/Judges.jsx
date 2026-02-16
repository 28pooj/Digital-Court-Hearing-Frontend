import { Link } from "react-router-dom";
import "../styles/judges.scss";
import { FaHome, FaGraduationCap } from "react-icons/fa";
import { judgesList } from "../data/judgesData";

const Judges = () => {
  return (
    <div className="judges-page flex flex-col min-h-screen">
      <Link to="/" className="back-to-home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <section className="judges-section flex flex-col items-center py-12">
        <div className="judges-container flex flex-col items-center max-w-6xl w-full px-4">
          <div className="judges-badge">Our Judiciary</div>
          
          <h1 className="judges-heading">Honorable Judges</h1>
          
          <p className="judges-subtitle text-center">
            Experienced and dedicated judicial officers ensuring fair justice delivery
          </p>

          <div className="judges-grid grid gap-6">
            {judgesList.map((judge) => (
              <Link key={judge.id} to={`/judges/${judge.id}`} className="judge-card flex flex-col">
                <div className="judge-image-container relative overflow-hidden">
                  <img src={judge.image} alt={judge.name} className="judge-image object-cover w-full h-full" />
                  <div className="judge-badge-overlay">{judge.court}</div>
                </div>
                <div className="judge-info flex flex-col gap-2">
                  <h3 className="judge-name">{judge.name}</h3>
                  <p className="judge-designation">{judge.designation}</p>
                  <div className="judge-details flex flex-col gap-1">
                    <div className="judge-detail-item">
                      <FaGraduationCap className="detail-icon" />
                      <span>{judge.specialization}</span>
                    </div>
                    <div className="judge-detail-item">
                      <span className="experience-text">{judge.experience} years experience</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Judges;
