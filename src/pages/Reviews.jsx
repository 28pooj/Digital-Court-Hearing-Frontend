import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import Testimonials from "../components/Testimonials";
import "../styles/reviews.scss";

const Reviews = () => {
  return (
    <div className="reviews-page flex flex-col min-h-screen">
      <Link to="/" className="back-to-home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <Testimonials />
    </div>
  );
};

export default Reviews;
