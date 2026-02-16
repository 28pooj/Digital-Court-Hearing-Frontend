import { useRef } from "react";
import "../styles/statistics.scss";
import { FaFileAlt, FaUsers, FaChartLine, FaClock } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";

const Statistics = () => {
  const statisticsRef = useRef(null);

  const stats = [
    {
      icon: <FaFileAlt />,
      value: "10,000+",
      label: "Cases Managed",
    },
    {
      icon: <FaUsers />,
      value: "500+",
      label: "Advocates",
    },
    {
      icon: <FaChartLine />,
      value: "98%",
      label: "Success Rate",
    },
    {
      icon: <FaClock />,
      value: "24/7",
      label: "Support",
    },
  ];

  const handleScrollDown = () => {
    if (statisticsRef.current) {
      const nextSection = statisticsRef.current.nextElementSibling;
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        // If no next section, scroll to bottom of current section
        const sectionEnd = statisticsRef.current.offsetTop + statisticsRef.current.offsetHeight;
        window.scrollTo({
          top: sectionEnd,
          behavior: "smooth",
        });
      }
    } else {
      // Fallback: scroll down by viewport height
      window.scrollBy({
        top: window.innerHeight * 0.8,
        behavior: "smooth",
      });
    }
  };

  return (
    <section ref={statisticsRef} className="statistics flex flex-col items-center py-16 px-4">
      <div className="stats-container flex flex-wrap justify-center gap-8 max-w-6xl w-full">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card flex flex-col items-center gap-4 text-center">
            <div className="stat-icon flex items-center justify-center">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="scroll-indicator flex flex-col items-center gap-2 cursor-pointer" onClick={handleScrollDown}>
        <span>Scroll to explore</span>
        <FaChevronDown className="chevron-icon" />
      </div>
    </section>
  );
};

export default Statistics;
