import { FaTimes } from "react-icons/fa";
import "../styles/_notification-panel.scss";

const NotificationPanel = ({ notifications = [], isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="notifications-panel">
      <div className="notifications-panel-header">
        <h3>Notifications</h3>
        <button type="button" className="notifications-close" onClick={onClose} aria-label="Close">
          <FaTimes />
        </button>
      </div>
      <ul className="notifications-list">
        {notifications.map((n) => (
          <li key={n.id} className={`notification-item ${n.unread ? "unread" : ""}`}>
            <strong>{n.title}</strong>
            <p>{n.text}</p>
            <span className="notification-time">{n.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationPanel;
