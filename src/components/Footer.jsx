import { Link } from "react-router-dom";
import { GiScales } from "react-icons/gi";
import "../styles/footer.scss";

const Footer = () => {
  return (
    <footer className="footer flex flex-col">
      <div className="footer-container flex flex-col gap-8 max-w-6xl w-full mx-auto px-4 py-12">
        <div className="footer-content flex flex-col md:flex-row flex-wrap gap-8 justify-between">
          <div className="footer-column footer-brand flex-1 min-w-[200px]">
            <div className="footer-logo flex items-start gap-4">
              <GiScales className="footer-logo-icon flex-shrink-0" />
              <div className="footer-brand-text flex flex-col gap-2">
                <h3>JusticeLink</h3>
                <p className="footer-tagline">
                  Empowering justice through digital innovation. Connecting citizens with the legal system.
                </p>
              </div>
            </div>
          </div>

          <div className="footer-column flex flex-col gap-4 flex-1 min-w-[160px]">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links flex flex-col gap-2 list-none">
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/laws">Laws</Link>
              </li>
              <li>
                <Link to="/judges">Judges</Link>
              </li>
              <li>
                <Link to="/advocates">Advocates</Link>
              </li>
            </ul>
          </div>

          <div className="footer-column flex flex-col gap-4 flex-1 min-w-[160px]">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links flex flex-col gap-2 list-none">
              <li>
                <Link to="/">Case Filing</Link>
              </li>
              <li>
                <Link to="/">Hearing Schedule</Link>
              </li>
              <li>
                <Link to="/advocates">Find Advocate</Link>
              </li>
              <li>
                <Link to="/">Track Case</Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-contact">
              <li>Supreme Court Complex</li>
              <li>New Delhi - 110001</li>
              <li>Tel: 1800-123-4567</li>
              <li>info@justicelink.gov.in</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom flex flex-col md:flex-row gap-4 items-center justify-between pt-8 border-t border-white/20">
          <div className="footer-copyright flex-1 text-center md:text-left">
            <p>© 2026 JusticeLink. All rights reserved. | Government of India</p>
          </div>
          <div className="footer-legal flex flex-wrap gap-4 justify-center md:justify-end">
            <Link to="/">Privacy Policy</Link>
            <Link to="/">Terms of Service</Link>
            <Link to="/">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
