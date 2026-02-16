import "../styles/how-it-works.scss";
import { FaUsers, FaShieldAlt, FaClock, FaBell, FaFileAlt } from "react-icons/fa";

const HowItWorks = () => {
  return (
    <section className="how-it-works flex flex-col items-center py-16 px-4">
      <div className="how-it-works-container flex flex-col gap-8 max-w-6xl w-full">
        <h2 className="how-it-works-title text-center">How JusticeLink Works</h2>
        <p className="how-it-works-subtitle text-center">
          A seamless platform connecting all stakeholders in the justice system
        </p>

        <div className="workflow-section grid gap-8">
          <div className="workflow-step flex flex-col gap-4">
            <div className="step-icon flex items-center justify-center flex-shrink-0">
              <FaUsers />
            </div>
            <h3>For Citizens</h3>
            <p>
              Start by registering with your details. Browse our comprehensive database of verified advocates, 
              read reviews, and connect with legal professionals. Submit your case documents digitally, 
              receive real-time updates on hearing dates, and access virtual court proceedings from anywhere.
            </p>
          </div>

          <div className="workflow-step flex flex-col gap-4">
            <div className="step-icon flex items-center justify-center flex-shrink-0">
              <FaShieldAlt />
            </div>
            <h3>For Advocates</h3>
            <p>
              Register with your credentials to create your professional profile. Manage your case portfolio, 
              schedule client meetings, receive automated notifications for upcoming hearings, and submit 
              documents securely through our digital filing system.
            </p>
          </div>

          <div className="workflow-step flex flex-col gap-4">
            <div className="step-icon flex items-center justify-center flex-shrink-0">
              <FaClock />
            </div>
            <h3>For Judges</h3>
            <p>
              Access your judicial dashboard to view scheduled hearings, review case documents, conduct 
              virtual proceedings, and manage court calendars efficiently. All case information is 
              centralized for quick access and decision-making.
            </p>
          </div>

          <div className="workflow-step flex flex-col gap-4">
            <div className="step-icon flex items-center justify-center flex-shrink-0">
              <FaBell />
            </div>
            <h3>For Court Clerks</h3>
            <p>
              Manage case filings, update hearing schedules, maintain court records, and coordinate 
              between judges, advocates, and citizens. Our system streamlines administrative tasks 
              and ensures all stakeholders stay informed.
            </p>
          </div>
        </div>

        <div className="features-integration flex flex-col gap-4">
          <h3>How Features Work Together</h3>
          <p>
            JusticeLink integrates all key functionalities into a unified ecosystem:
          </p>
          <ul className="flex flex-col gap-2 list-disc list-inside">
            <li>
              <strong>Digital Scheduling</strong> automatically coordinates hearing dates across all parties, 
              eliminating conflicts and reducing manual coordination efforts.
            </li>
            <li>
              <strong>Virtual Hearings</strong> enable remote participation, making justice accessible to 
              everyone regardless of location, while maintaining the same level of formality and security.
            </li>
            <li>
              <strong>Real-time Alerts</strong> keep all stakeholders informed of case updates, hearing changes, 
              and important deadlines through instant notifications.
            </li>
            <li>
              <strong>Document Management</strong> ensures secure, centralized storage of all case files, 
              accessible to authorized parties with complete audit trails.
            </li>
            <li>
              <strong>Security & Compliance</strong> protects sensitive legal information with enterprise-grade 
              encryption and ensures adherence to legal data protection standards.
            </li>
            <li>
              <strong>Analytics Dashboard</strong> provides insights into case progress, court performance, 
              and system-wide statistics for informed decision-making.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
