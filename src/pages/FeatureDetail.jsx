import { useParams, Link } from "react-router-dom";
import "../styles/feature-detail.scss";
import { FaCalendarAlt, FaVideo, FaBell, FaFileContract, FaShieldAlt, FaChartBar, FaHome } from "react-icons/fa";

const FeatureDetail = () => {
  const { slug } = useParams();

  const features = {
    "digital-scheduling": {
      icon: <FaCalendarAlt />,
      title: "Digital Scheduling",
      color: "#2563eb",
      description: "Automated hearing date management",
      howItWorks: "The Digital Scheduling system uses intelligent algorithms to coordinate hearing dates across all parties involved in a case. When a judge schedules a hearing, the system automatically checks availability for all participants—including advocates, court clerks, and other stakeholders. The platform sends automated calendar invites, prevents double-booking, and can suggest alternative dates when conflicts arise. All participants receive immediate notifications and can confirm or request rescheduling directly through the system.",
      roleInSystem: "Digital Scheduling serves as the central coordination hub for all court proceedings. It integrates with the case management database to pull relevant case information, connects with the notification system to alert all parties, and works in tandem with the virtual hearing platform to reserve video conference resources when needed. The system maintains a complete audit trail of all scheduling actions and changes, ensuring transparency and accountability.",
      benefits: {
        courts: "Reduces administrative overhead, minimizes scheduling conflicts, and ensures optimal utilization of court resources. Judges can view their complete calendar at a glance and make informed scheduling decisions.",
        judges: "Provides a clear overview of upcoming hearings, enables efficient time management, and reduces the time spent on manual scheduling coordination.",
        advocates: "Allows easy access to all scheduled hearings, helps manage multiple cases efficiently, and provides automatic reminders to prevent missed appointments.",
        citizens: "Offers transparency into hearing schedules, provides advance notice of dates, and reduces the need for repeated court visits for scheduling matters."
      }
    },
    "virtual-hearings": {
      icon: <FaVideo />,
      title: "Virtual Hearings",
      color: "#9333ea",
      description: "Remote court proceedings support",
      howItWorks: "Virtual Hearings enable secure, real-time video conferencing for court proceedings. The system provides encrypted video sessions that can accommodate multiple participants simultaneously—including judges, advocates, citizens, witnesses, and court clerks. Participants receive secure access links prior to the hearing, and the system supports document sharing, screen sharing, and recording capabilities. The platform maintains the same level of formality as in-person proceedings, with features like waiting rooms, muting controls, and official case displays.",
      roleInSystem: "Virtual Hearings integrate seamlessly with Digital Scheduling to automatically set up video conference sessions when hearings are scheduled. The system connects with Document Management to enable real-time access to case files during proceedings, and it records attendance automatically for court records. All virtual hearings are logged and can be archived for future reference, maintaining a complete record of all proceedings.",
      benefits: {
        courts: "Reduces infrastructure costs, enables efficient use of judicial time, and allows courts to handle more cases without physical space constraints.",
        judges: "Provides flexibility in conducting proceedings, maintains full control over the hearing environment, and enables efficient case management from any location.",
        advocates: "Saves travel time and costs, allows participation from any location, and enables easy client consultation during proceedings.",
        citizens: "Makes justice more accessible by eliminating travel requirements, reduces costs associated with court appearances, and allows participation from home or office."
      }
    },
    "real-time-alerts": {
      icon: <FaBell />,
      title: "Real-time Alerts",
      color: "#c026d3",
      description: "Instant case status notifications",
      howItWorks: "The Real-time Alerts system monitors all case activities and automatically sends notifications to relevant parties when important events occur. Users can configure their notification preferences to receive updates via email, SMS, or in-app notifications. The system tracks case status changes, hearing schedule modifications, document submissions, court orders, and deadline reminders. Smart filtering ensures users only receive relevant notifications based on their role and case involvement.",
      roleInSystem: "Real-time Alerts acts as the communication backbone of the JusticeLink platform, connecting all other modules. When the Scheduling system updates a hearing date, alerts are triggered. When documents are filed, notifications are sent. When judges issue orders, all parties are immediately informed. The system ensures that critical information reaches stakeholders instantly, reducing delays and improving response times across the entire justice delivery process.",
      benefits: {
        courts: "Improves communication efficiency, reduces missed appointments, and ensures all parties stay informed of case developments.",
        judges: "Provides timely notifications of case updates, enables quick responses to urgent matters, and helps maintain case momentum.",
        advocates: "Ensures no important deadlines are missed, provides instant updates on case progress, and enables proactive client communication.",
        citizens: "Keeps individuals informed about their case status without constant follow-up, provides peace of mind through transparency, and ensures important dates are not forgotten."
      }
    },
    "document-management": {
      icon: <FaFileContract />,
      title: "Document Management",
      color: "#ec4899",
      description: "Secure digital filing system",
      howItWorks: "Document Management provides a centralized, secure repository for all case-related documents. Users can upload, organize, and access files with role-based permissions ensuring that sensitive information is only accessible to authorized parties. The system supports multiple file formats, version control, digital signatures, and automatic categorization. Documents are encrypted both in transit and at rest, with complete audit trails tracking all access and modifications. The system includes advanced search capabilities, allowing users to quickly locate specific documents using keywords, dates, or document types.",
      roleInSystem: "Document Management integrates with all other system modules to ensure seamless document access. Virtual Hearings can access documents in real-time, the Scheduling system attaches relevant case files to hearing notifications, and the Analytics Dashboard tracks document submission trends. The system automatically organizes documents by case, maintains relationships between related files, and ensures compliance with legal document retention requirements. All documents are linked to specific cases and parties, creating a comprehensive digital case file.",
      benefits: {
        courts: "Reduces physical storage requirements, improves document accessibility, and ensures better organization of case files with complete audit trails.",
        judges: "Provides instant access to all case documents, enables efficient document review, and maintains organized case records for informed decision-making.",
        advocates: "Simplifies document submission processes, enables secure client document sharing, and provides organized case file management for better case preparation.",
        citizens: "Allows easy document upload from anywhere, provides secure document storage, and enables access to case-related documents without physical visits to court."
      }
    },
    "security-compliance": {
      icon: <FaShieldAlt />,
      title: "Security & Compliance",
      color: "#10b981",
      description: "Enterprise-grade data protection",
      howItWorks: "Security & Compliance ensures that all data within the JusticeLink platform meets the highest standards of protection. The system employs multi-layered security including end-to-end encryption, multi-factor authentication, role-based access controls, and regular security audits. All data is encrypted using industry-standard algorithms, and sensitive information is protected both during transmission and while at rest. The system maintains comprehensive audit logs of all system activities, ensuring complete traceability. Regular vulnerability assessments and penetration testing ensure the platform remains secure against emerging threats. The system is designed to comply with legal data protection regulations and court security requirements.",
      roleInSystem: "Security & Compliance is the foundational layer that protects all system operations. Every module—from user authentication to document storage to virtual hearings—relies on these security measures. The system ensures that only authorized users can access specific information, maintains the integrity of all data, and provides complete audit trails for compliance purposes. Security measures are continuously updated to address new threats, and the system maintains compliance certifications required for legal technology platforms.",
      benefits: {
        courts: "Ensures compliance with legal data protection requirements, protects sensitive court information, and maintains public trust in digital justice systems.",
        judges: "Provides secure access to confidential case information, ensures data integrity, and protects judicial communications and decisions.",
        advocates: "Enables secure handling of confidential client information, ensures professional privilege is maintained, and provides confidence in digital case management.",
        citizens: "Protects personal information, ensures confidentiality of case details, and provides trust in the security of digital justice delivery."
      }
    },
    "analytics-dashboard": {
      icon: <FaChartBar />,
      title: "Analytics Dashboard",
      color: "#f59e0b",
      description: "Comprehensive case insights",
      howItWorks: "The Analytics Dashboard aggregates data from all system modules to provide comprehensive insights into case progress, court operations, and system performance. The dashboard presents information through interactive charts, graphs, and reports that can be customized based on user roles. Judges can view their case load, hearing schedules, and case resolution timelines. Advocates can track their case portfolio performance and client engagement. Court administrators can monitor overall court operations, case throughput, and resource utilization. The system uses data visualization techniques to make complex information easily understandable, and users can export reports for further analysis.",
      roleInSystem: "The Analytics Dashboard serves as the intelligence layer of the JusticeLink platform, providing visibility into system-wide operations and individual case progress. It aggregates data from Scheduling (hearing patterns), Virtual Hearings (participation rates), Document Management (filing trends), and Real-time Alerts (notification effectiveness). This comprehensive view enables data-driven decision-making, helps identify bottlenecks, and supports continuous improvement of justice delivery processes. The dashboard also provides predictive insights, such as case timeline estimates based on historical data.",
      benefits: {
        courts: "Provides insights into court operations, enables data-driven resource allocation, identifies efficiency opportunities, and supports strategic planning and policy decisions.",
        judges: "Offers clear visibility into case load and progress, helps identify cases requiring attention, and enables efficient time management and case prioritization.",
        advocates: "Provides portfolio performance insights, helps track case milestones, enables client reporting, and supports business management and planning.",
        citizens: "Offers transparency into case progress, provides estimated timelines, and enables better understanding of the legal process through clear visualizations."
      }
    }
  };

  const feature = features[slug];

  if (!feature) {
    return (
      <div className="feature-detail-page">
        <div className="feature-detail-container">
          <h1>Feature Not Found</h1>
          <p>The requested feature could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feature-detail-page">
      <Link to="/" className="back-to-home-link">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <div className="feature-detail-container">
        <div className="feature-header">
          <div className="feature-icon-large" style={{ backgroundColor: `${feature.color}15`, color: feature.color }}>
            {feature.icon}
          </div>
          <h1 className="feature-title-large">{feature.title}</h1>
          <p className="feature-subtitle">{feature.description}</p>
        </div>

        <div className="feature-content">
          <section className="feature-section">
            <h2>How It Works</h2>
            <p>{feature.howItWorks}</p>
          </section>

          <section className="feature-section">
            <h2>Role in System Operation</h2>
            <p>{feature.roleInSystem}</p>
          </section>

          <section className="feature-section">
            <h2>Benefits</h2>
            <div className="benefits-grid">
              <div className="benefit-card">
                <h3>For Courts</h3>
                <p>{feature.benefits.courts}</p>
              </div>
              <div className="benefit-card">
                <h3>For Judges</h3>
                <p>{feature.benefits.judges}</p>
              </div>
              <div className="benefit-card">
                <h3>For Advocates</h3>
                <p>{feature.benefits.advocates}</p>
              </div>
              <div className="benefit-card">
                <h3>For Citizens</h3>
                <p>{feature.benefits.citizens}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default FeatureDetail;
