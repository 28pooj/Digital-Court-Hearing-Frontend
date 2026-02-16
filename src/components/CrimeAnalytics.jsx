import React from "react";
import { FaMapMarkerAlt, FaChartBar, FaChartPie } from "react-icons/fa";
import "../styles/crime-analytics.scss";

const CrimeAnalytics = () => {
  // Analytics data
  const analyticsCards = [
    {
      id: 1,
      title: "Total Cases",
      value: "2,450",
      trend: "-12% from last month",
      trendType: "negative",
    },
    {
      id: 2,
      title: "Resolved Cases",
      value: "1,890",
      trend: "77% resolution rate",
      trendType: "positive",
    },
    {
      id: 3,
      title: "Pending Cases",
      value: "560",
      trend: "Under investigation",
      trendType: "neutral",
    },
    {
      id: 4,
      title: "Average Resolution Time",
      value: "45",
      trend: "Days",
      trendType: "neutral",
    },
  ];

  const locationData = [
    { city: "Delhi", cases: 450 },
    { city: "Mumbai", cases: 380 },
    { city: "Bangalore", cases: 290 },
    { city: "Hyderabad", cases: 200 },
    { city: "Chennai", cases: 150 },
  ];

  const crimeTypes = [
    { type: "Theft", percentage: 31, color: "#003087" },
    { type: "Assault", percentage: 24, color: "#0052CC" },
    { type: "Fraud", percentage: 22, color: "#0066FF" },
    { type: "Others", percentage: 23, color: "#3385FF" },
  ];

  const maxCases = Math.max(...locationData.map((item) => item.cases));

  // Simple pie chart calculation
  let currentAngle = 0;
  const pieSlices = crimeTypes.map((crime) => {
    const sliceAngle = (crime.percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;
    currentAngle = endAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;
    const radius = 60;
    const centerX = 80;
    const centerY = 80;

    const x1 = centerX + radius * Math.cos(startRad);
    const y1 = centerY + radius * Math.sin(startRad);
    const x2 = centerX + radius * Math.cos(endRad);
    const y2 = centerY + radius * Math.sin(endRad);

    const largeArc = sliceAngle > 180 ? 1 : 0;

    return {
      ...crime,
      path: `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`,
    };
  });

  return (
    <div className="crime-analytics-section">
      <div className="analytics-header">
        <h2>Crime Analytics</h2>
        <p>Comprehensive crime data analysis across jurisdictions</p>
      </div>

      {/* Analytics Cards */}
      <div className="analytics-cards-grid">
        {analyticsCards.map((card) => (
          <div key={card.id} className="analytics-card">
            <h3>{card.title}</h3>
            <p className="analytics-value">{card.value}</p>
            <span className={`analytics-trend ${card.trendType}`}>
              {card.trend}
            </span>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Bar Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <FaMapMarkerAlt className="chart-icon" />
            <div>
              <h3>Crime Cases by Location</h3>
              <p>Distribution of cases across major cities</p>
            </div>
          </div>
          <svg viewBox="0 0 600 300" className="bar-chart">
            {/* Y-axis labels and grid */}
            {[0, 150, 300, 450].map((value, idx) => (
              <g key={`grid-${idx}`}>
                <line
                  x1="50"
                  y1={250 - (value / maxCases) * 200}
                  x2="580"
                  y2={250 - (value / maxCases) * 200}
                  stroke="#e0e0e0"
                  strokeWidth="1"
                />
                <text
                  x="40"
                  y={255 - (value / maxCases) * 200}
                  textAnchor="end"
                  fontSize="12"
                  fill="#666"
                >
                  {value}
                </text>
              </g>
            ))}

            {/* Bars */}
            {locationData.map((item, idx) => {
              const barHeight = (item.cases / maxCases) * 200;
              const barX = 80 + idx * 100;
              return (
                <g key={`bar-${idx}`}>
                  <rect
                    x={barX}
                    y={250 - barHeight}
                    width="50"
                    height={barHeight}
                    fill={["#003087", "#0052CC", "#0066FF", "#3385FF", "#6BB6FF"][idx]}
                  />
                  <text
                    x={barX + 25}
                    y="275"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#333"
                  >
                    {item.city}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line x1="50" y1="50" x2="50" y2="250" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="250" x2="580" y2="250" stroke="#333" strokeWidth="2" />
          </svg>
        </div>

        {/* Pie Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <FaChartPie className="chart-icon" />
            <div>
              <h3>Crime Distribution by Type</h3>
              <p>Breakdown of cases by crime category</p>
            </div>
          </div>
          <div className="pie-chart-wrapper">
            <svg viewBox="0 0 200 200" className="pie-chart">
              {pieSlices.map((slice, idx) => (
                <path
                  key={`slice-${idx}`}
                  d={slice.path}
                  fill={slice.color}
                  stroke="white"
                  strokeWidth="2"
                />
              ))}
            </svg>
            <div className="pie-legend">
              {crimeTypes.map((crime, idx) => (
                <div key={`legend-${idx}`} className="legend-item">
                  <span
                    className="legend-color"
                    style={{ backgroundColor: crime.color }}
                  ></span>
                  <span>
                    {crime.type} {crime.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrimeAnalytics;
