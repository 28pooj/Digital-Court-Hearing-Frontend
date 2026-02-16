import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaSearch,
  FaCheckCircle,
  FaExclamationCircle,
  FaInfoCircle,
  FaChartBar,
} from "react-icons/fa";
import "../styles/clerk-dashboard.scss";

const ClerkNotifications = () => {
  const navigate = useNavigate();

  const getCurrentDate = () => {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
  };

  const notifications = [
    {
      id: 1,
      type: "verification",
      icon: <FaInfoCircle />,
      message: "New verification request received for SC/2026/0234",
      timestamp: "2 hours ago",
      color: "blue",
    },
    {
      id: 2,
      type: "priority",
      icon: <FaExclamationCircle />,
      message: "High priority case VR-001 requires immediate attention",
      timestamp: "5 hours ago",
      color: "red",
    },
    {
      id: 3,
      type: "success",
      icon: <FaCheckCircle />,
      message: "Case HC/2026/0456 successfully verified and processed",
      timestamp: "1 day ago",
      color: "green",
    },
  ];

  return (
    <>
      <div className="page-title-section">
        <div className="title-with-back">
          <h2>Notifications</h2>
          <p className="date-text">{getCurrentDate()}</p>
        </div>
        
      </div>

      {/* Notifications Section */}
      <section className="notifications-section">
        <div className="notifications-container">
          <div className="notifications-header">
            <FaBell className="title-icon" />
            <h2>Notifications</h2>
            <p className="section-subtitle">Recent activity and alerts</p>
          </div>

          <div className="notifications-list">
            {notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`notification-item notification-${notification.color}`}
              >
                <div className="notification-icon">
                  {notification.icon}
                </div>
                <div className="notification-content">
                  <p className="notification-message">{notification.message}</p>
                  <span className="notification-timestamp">{notification.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ClerkNotifications;
