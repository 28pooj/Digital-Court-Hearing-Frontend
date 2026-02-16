import { FaStar, FaQuoteLeft } from "react-icons/fa";
import "../styles/testimonials.scss";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "Excellent platform for managing court hearings. Very professional and efficient. The digital case tracking feature saved me countless hours.",
      name: "Ravi Kumar",
      role: "Business Owner",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
    },
    {
      id: 2,
      text: "The scheduling system is intuitive and saves a lot of time. Highly recommended! Found the perfect advocate for my case within minutes.",
      name: "Pooja",
      role: "Citizen",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
    },
    {
      id: 3,
      text: "Great service with good advocate listings. Made my case handling much easier. The transparency in the process is commendable.",
      name: "Vikram Rao",
      role: "Corporate Lawyer",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces",
    },
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <h2 className="testimonials-title">What Our Users Say</h2>
        <p className="testimonials-subtitle">
          Join thousands of satisfied users who trust JusticeLink
        </p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="quote-icon">
                <FaQuoteLeft />
              </div>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="star" />
                ))}
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-user">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="user-avatar"
                />
                <div className="user-info">
                  <h4 className="user-name">{testimonial.name}</h4>
                  <p className="user-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
