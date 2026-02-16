import { Link } from "react-router-dom";
import "../styles/about.scss";
import { FaCalendarAlt, FaVideo, FaBell, FaFileContract, FaShieldAlt, FaChartBar, FaHome, FaGavel, FaFileAlt } from "react-icons/fa";

const About = () => {
  const features = [
    {
      icon: <FaCalendarAlt />,
      title: "Digital Scheduling",
      description: "Automated hearing date management",
      color: "#2563eb",
      slug: "digital-scheduling",
    },
    {
      icon: <FaVideo />,
      title: "Virtual Hearings",
      description: "Remote court proceedings support",
      color: "#9333ea",
      slug: "virtual-hearings",
    },
    {
      icon: <FaBell />,
      title: "Real-time Alerts",
      description: "Instant case status notifications",
      color: "#c026d3",
      slug: "real-time-alerts",
    },
    {
      icon: <FaFileContract />,
      title: "Document Management",
      description: "Secure digital filing system",
      color: "#ec4899",
      slug: "document-management",
    },
    {
      icon: <FaShieldAlt />,
      title: "Security & Compliance",
      description: "Enterprise-grade data protection",
      color: "#10b981",
      slug: "security-compliance",
    },
    {
      icon: <FaChartBar />,
      title: "Analytics Dashboard",
      description: "Comprehensive case insights",
      color: "#f59e0b",
      slug: "analytics-dashboard",
    },
    {
      icon: <FaGavel />,
      title: "Update Judgment",
      description: "Efficient judgment update system",
      color: "#dc2626",
      slug: "update-judgment",
    },
    {
      icon: <FaFileAlt />,
      title: "About",
      description: "Learn more about our platform",
      color: "#059669",
      slug: "about",
    },
  ];

  return (
    <div className="about-page flex flex-col min-h-screen">
      <Link to="/" className="back-to-home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <section className="about-section flex flex-col items-center py-12">
        <div className="about-container flex flex-col items-center max-w-6xl w-full px-4">
          <div className="about-badge">About JusticeLink</div>
          
          <h1 className="about-heading">Modern Legal Practice Management</h1>
          
          <p className="about-description text-center">
            Empowering the judicial system with cutting-edge technology for transparent, efficient, and accessible justice delivery.
          </p>

          <div className="features-grid grid gap-6">
            {features.map((feature, index) => (
              <Link key={index} to={`/about/${feature.slug}`} className="feature-card flex flex-col gap-4">
                <div className="feature-icon flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${feature.color}15`, color: feature.color }}>
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
