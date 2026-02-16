import { Link } from "react-router-dom";
import "../styles/hero.scss";
import { FaCheck, FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero relative flex flex-col items-center justify-center min-h-[70vh] py-16 px-4">
      <div className="hero-overlay absolute inset-0"></div>

      <div className="hero-content relative flex flex-col items-center text-center gap-6 max-w-4xl w-full z-10">
        <div className="badge flex items-center gap-2">
          <FaCheck />
          <span>Trusted by 10,000+ Users</span>
        </div>

        <h1 className="flex flex-col gap-2">
          <span className="white-text">Digital Court Hearing</span>
          <span className="gold-text">Management System</span>
        </h1>

        <p className="max-w-2xl">
          Streamline your legal proceedings with our comprehensive platform
          connecting citizens, lawyers, clerks, and judges for transparent and
          efficient justice delivery.
        </p>

        <div className="hero-buttons flex flex-wrap gap-4 justify-center items-center">
          <Link to="/login" className="primary-btn flex items-center gap-2">
            Get Started Free
            <FaArrowRight />
          </Link>
          <Link to="/advocates" className="secondary-btn">Find an Advocate</Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
