import { Link } from "react-router-dom";
import AdvocateCard from "../components/AdvocateCard";
import "../styles/advocates.scss";
import { FaHome } from "react-icons/fa";
import { advocatesList } from "../data/advocatesData";

const Advocates = () => {
  return (
    <div className="advocates-page flex flex-col min-h-screen">
      <Link to="/" className="back-to-home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <section className="advocates-section flex flex-col items-center py-12">
        <div className="advocates-container flex flex-col items-center max-w-6xl w-full px-4">
          <div className="advocates-badge">Legal Professionals</div>
          
          <h1 className="advocates-heading">Verified Advocates</h1>
          
          <p className="advocates-subtitle text-center">
            Connect with experienced legal professionals for your case
          </p>

          <div className="advocates-grid grid gap-6">
            {advocatesList.map((advocate) => (
              <AdvocateCard key={advocate.id} advocate={advocate} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Advocates;
