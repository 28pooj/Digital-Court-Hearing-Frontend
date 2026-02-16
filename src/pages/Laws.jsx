import { Link } from "react-router-dom";
import "../styles/laws.scss";
import { FaLandmark, FaBuilding, FaShieldAlt, FaFileContract, FaHome } from "react-icons/fa";

const Laws = () => {
  const lawCards = [
    {
      id: 1,
      icon: <FaLandmark />,
      title: "Supreme Court of India",
      description: "Apex court with jurisdiction over constitutional, civil, and criminal matters",
      articles: "Articles: 32, 136, 141, 142",
      color: "#2563eb",
      about: "The Supreme Court of India is the apex judicial body established under Article 124 of the Indian Constitution. It has original, appellate, and advisory jurisdiction. The court safeguards fundamental rights through writs (Article 32), hears appeals (Article 136), and its decisions are binding on all courts (Article 141). The court consists of a Chief Justice and up to 34 judges, appointed by the President of India.",
    },
    {
      id: 2,
      icon: <FaBuilding />,
      title: "High Courts",
      description: "State-level courts with original and appellate jurisdiction",
      articles: "Articles: 226, 227, 228",
      color: "#9333ea",
      about: "High Courts are the highest judicial authorities at the state level, established under Article 214 of the Indian Constitution. Article 226 grants High Courts the power to issue writs for enforcement of fundamental rights and other legal rights. Article 227 provides supervisory jurisdiction over all courts and tribunals within their territorial jurisdiction. Article 228 allows High Courts to withdraw cases involving substantial questions of law.",
    },
    {
      id: 3,
      icon: <FaShieldAlt />,
      title: "Indian Penal Code",
      description: "Comprehensive criminal law code covering offenses and penalties",
      articles: "Articles: IPC 1860",
      color: "#c026d3",
      about: "The Indian Penal Code (IPC) of 1860 is the primary criminal code of India that defines crimes and prescribes punishments. It covers a wide range of offenses including crimes against the state, public tranquility, human body, property, and public morality. The code consists of 511 sections organized into 23 chapters, covering everything from murder and theft to fraud and defamation. It serves as the foundation of criminal jurisprudence in India.",
    },
    {
      id: 4,
      icon: <FaFileContract />,
      title: "Civil Procedure Code",
      description: "Procedural law for civil suits and proceedings",
      articles: "Articles: CPC 1908",
      color: "#ec4899",
      about: "The Code of Civil Procedure (CPC) of 1908 is a comprehensive procedural law that governs the administration of civil proceedings in India. It provides detailed procedures for filing suits, serving summons, conducting trials, executing decrees, and filing appeals. The code ensures uniformity in civil procedure across all civil courts in India and provides a systematic framework for the resolution of civil disputes, ensuring fairness and efficiency in the judicial process.",
    },
  ];

  return (
    <div className="laws-page flex flex-col min-h-screen">
      <Link to="/" className="back-to-home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <section className="laws-section flex flex-col items-center py-12">
        <div className="laws-container flex flex-col items-center max-w-6xl w-full px-4">
          <div className="laws-badge">Legal Framework</div>
          
          <h1 className="laws-heading">Constitution & Laws</h1>
          
          <p className="laws-subtitle text-center">
            Built on the foundation of Indian constitutional and legal framework
          </p>

          <div className="laws-grid grid gap-6">
            {lawCards.map((law) => (
              <Link key={law.id} to={`/laws/${law.id}`} className="law-card flex flex-col gap-4">
                <div className="law-icon flex items-center justify-center flex-shrink-0" style={{ backgroundColor: law.color, color: "white" }}>
                  {law.icon}
                </div>
                <h3 className="law-title">{law.title}</h3>
                <p className="law-description">{law.description}</p>
                <p className="law-articles">{law.articles}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Laws;
