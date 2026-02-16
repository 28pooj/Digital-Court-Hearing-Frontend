import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaHome } from "react-icons/fa";
import "../styles/contact.scss";

const Contact = () => {
  return (
    <div className="contact-page flex flex-col min-h-screen">
      <Link to="/" className="back-to-home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <div className="contact-container flex flex-col max-w-6xl w-full mx-auto px-4 py-8">
        <div className="contact-hero flex flex-col items-center text-center gap-4">
          <button className="get-in-touch-btn">Get in Touch</button>
          <h1 className="contact-title">Contact Us</h1>
          <p className="contact-subtitle">
            Have questions? We're here to help you navigate the justice system
          </p>
        </div>

        <div className="contact-content flex flex-col lg:flex-row gap-8 items-stretch">
          <div className="contact-cards flex flex-col gap-6 flex-1">
            <div className="contact-card flex gap-4 items-start">
              <div className="contact-icon blue flex-shrink-0 flex items-center justify-center">
                <FaMapMarkerAlt />
              </div>
              <div className="contact-info flex flex-col gap-2">
                <h3 className="contact-card-title">Visit Us</h3>
                <div className="contact-details flex flex-col gap-1">
                  <p>Supreme Court Complex</p>
                  <p>Tilak Marg, New Delhi - 110001</p>
                  <p>India</p>
                </div>
              </div>
            </div>

            <div className="contact-card flex gap-4 items-start">
              <div className="contact-icon green flex-shrink-0 flex items-center justify-center">
                <FaPhone />
              </div>
              <div className="contact-info flex flex-col gap-2">
                <h3 className="contact-card-title">Call Us</h3>
                <div className="contact-details flex flex-col gap-1">
                  <p>+91 11 4900 4900</p>
                </div>
              </div>
            </div>

            <div className="contact-card flex gap-4 items-start">
              <div className="contact-icon blue flex-shrink-0 flex items-center justify-center">
                <FaEnvelope />
              </div>
              <div className="contact-info flex flex-col gap-2">
                <h3 className="contact-card-title">Email Us</h3>
                <div className="contact-details flex flex-col gap-1">
                  <p>info@justicelink.in</p>
                  <p>support@justicelink.in</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-image-container flex-1 flex items-center justify-center overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop"
              alt="Court Building"
              className="contact-image object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
