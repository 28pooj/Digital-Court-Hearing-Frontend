import { Link } from "react-router-dom";
import { FaHome, FaArrowUp } from "react-icons/fa";
import "../styles/crime-analytics.scss";
import "../assets/jus.jpg.jpeg";

const CrimeAnalytics = () => {
  return (
    <div className="analytics-page">
      {/* Navigation */}
      <nav className="analytics-nav">
        <div className="nav-brand">
          <img 
            src="/assets/jus.jpg.jpeg" 
            alt="JusticeLink Logo" 
            className="logo-image"
            style={{ width: '48px', height: '48px', objectFit: 'contain' }}
          />
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/judge-dashboard" className="nav-link">
            Dashboard
          </Link>
          <Link to="/" className="nav-link logout">
            <span>Logout</span>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="analytics-container">
        <header className="analytics-header">
          <div className="header-title-section">
            <Link to="/judge-dashboard" className="back-to-home-btn">
              <FaHome />
            </Link>
            <div>
              <h1>Crime Analytics Dashboard</h1>
              <p>Comprehensive crime data analysis across jurisdictions</p>
            </div>
          </div>
        </header>

        {/* Statistics Grid */}
        <div className="analytics-stats-grid">
          <div className="analytics-stat-card">
            <h2>Total Cases</h2>
            <div className="stat-number">2,450</div>
            <div className="stat-trend positive">
              <FaArrowUp />
              <span>-12% from last month</span>
            </div>
          </div>

          <div className="analytics-stat-card">
            <h2>Resolved Cases</h2>
            <div className="stat-number">1,890</div>
            <div className="stat-info">77% resolution rate</div>
          </div>

          <div className="analytics-stat-card">
            <h2>Pending Cases</h2>
            <div className="stat-number">560</div>
            <div className="stat-info">Under investigation</div>
          </div>

          <div className="analytics-stat-card">
            <h2>Average Resolution Time</h2>
            <div className="stat-number">45</div>
            <div className="stat-info">Days</div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-grid">
          {/* Location Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <div className="chart-icon">📍</div>
              <div className="chart-title">
                <h3>Crime Cases by Location</h3>
                <p>Distribution of cases across major cities</p>
              </div>
            </div>
            <div className="chart-content">
              <div className="bar-chart">
                <div className="bar-item">
                  <div className="bar-label">Mumbai</div>
                  <div className="bar-container">
                    <div className="bar-fill" style={{ width: "90%" }}>
                      <span className="bar-value">450</span>
                    </div>
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Delhi</div>
                  <div className="bar-container">
                    <div className="bar-fill" style={{ width: "75%" }}>
                      <span className="bar-value">380</span>
                    </div>
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Bangalore</div>
                  <div className="bar-container">
                    <div className="bar-fill" style={{ width: "60%" }}>
                      <span className="bar-value">290</span>
                    </div>
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Chennai</div>
                  <div className="bar-container">
                    <div className="bar-fill" style={{ width: "50%" }}>
                      <span className="bar-value">240</span>
                    </div>
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Kolkata</div>
                  <div className="bar-container">
                    <div className="bar-fill" style={{ width: "20%" }}>
                      <span className="bar-value">90</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Distribution Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <div className="chart-icon">📊</div>
              <div className="chart-title">
                <h3>Crime Distribution by Type</h3>
                <p>Breakdown of cases by crime category</p>
              </div>
            </div>
            <div className="chart-content">
              <div className="pie-chart">
                <svg viewBox="0 0 200 200" className="pie-svg">
                  {/* Theft - 31% */}
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="transparent"
                    stroke="#1e3a8a"
                    strokeWidth="60"
                    strokeDasharray="155 345"
                    strokeDashoffset="0"
                    transform="rotate(-90 100 100)"
                  />
                  {/* Assault - 24% */}
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="transparent"
                    stroke="#3b82f6"
                    strokeWidth="60"
                    strokeDasharray="120 380"
                    strokeDashoffset="-155"
                    transform="rotate(-90 100 100)"
                  />
                  {/* Fraud - 18% */}
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="transparent"
                    stroke="#60a5fa"
                    strokeWidth="60"
                    strokeDasharray="90 410"
                    strokeDashoffset="-275"
                    transform="rotate(-90 100 100)"
                  />
                  {/* Others - 27% */}
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="transparent"
                    stroke="#93c5fd"
                    strokeWidth="60"
                    strokeDasharray="135 365"
                    strokeDashoffset="-365"
                    transform="rotate(-90 100 100)"
                  />
                </svg>
                <div className="pie-legend">
                  <div className="legend-item">
                    <div className="legend-color" style={{ background: "#1e3a8a" }}></div>
                    <span>Theft 31%</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color" style={{ background: "#3b82f6" }}></div>
                    <span>Assault 24%</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color" style={{ background: "#60a5fa" }}></div>
                    <span>Fraud 18%</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color" style={{ background: "#93c5fd" }}></div>
                    <span>Others 27%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrimeAnalytics;
