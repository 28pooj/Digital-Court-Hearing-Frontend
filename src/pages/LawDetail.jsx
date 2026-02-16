import { useParams, Link } from "react-router-dom";
import "../styles/law-detail.scss";
import { FaLandmark, FaBuilding, FaShieldAlt, FaFileContract, FaHome } from "react-icons/fa";

const LawDetail = () => {
  const { id } = useParams();

  const laws = {
    1: {
      icon: <FaLandmark />,
      title: "Supreme Court of India",
      description: "Apex court with jurisdiction over constitutional, civil, and criminal matters",
      articles: "Articles: 32, 136, 141, 142",
      color: "#2563eb",
      about: "The Supreme Court of India is the apex judicial body established under Article 124 of the Indian Constitution. It has original, appellate, and advisory jurisdiction. The court safeguards fundamental rights through writs (Article 32), hears appeals (Article 136), and its decisions are binding on all courts (Article 141). The court consists of a Chief Justice and up to 34 judges, appointed by the President of India.",
    },
    2: {
      icon: <FaBuilding />,
      title: "High Courts",
      description: "State-level courts with original and appellate jurisdiction",
      articles: "Articles: 226, 227, 228",
      color: "#9333ea",
      about: "High Courts are the highest judicial authorities at the state level, established under Article 214 of the Indian Constitution. Article 226 grants High Courts the power to issue writs for enforcement of fundamental rights and other legal rights. Article 227 provides supervisory jurisdiction over all courts and tribunals within their territorial jurisdiction. Article 228 allows High Courts to withdraw cases involving substantial questions of law.",
    },
    3: {
      icon: <FaShieldAlt />,
      title: "Indian Penal Code",
      description: "Comprehensive criminal law code covering offenses and penalties",
      articles: "Articles: IPC 1860",
      color: "#c026d3",
      about: "The Indian Penal Code (IPC) of 1860 is the primary criminal code of India that defines crimes and prescribes punishments. It covers a wide range of offenses including crimes against the state, public tranquility, human body, property, and public morality. The code consists of 511 sections organized into 23 chapters, covering everything from murder and theft to fraud and defamation. It serves as the foundation of criminal jurisprudence in India.",
    },
    4: {
      icon: <FaFileContract />,
      title: "Civil Procedure Code",
      description: "Procedural law for civil suits and proceedings",
      articles: "Articles: CPC 1908",
      color: "#ec4899",
      about: "The Code of Civil Procedure (CPC) of 1908 is a comprehensive procedural law that governs the administration of civil proceedings in India. It provides detailed procedures for filing suits, serving summons, conducting trials, executing decrees, and filing appeals. The code ensures uniformity in civil procedure across all civil courts in India and provides a systematic framework for the resolution of civil disputes, ensuring fairness and efficiency in the judicial process.",
    },
  };

  const law = laws[id];

  if (!law) {
    return (
      <div className="law-detail-page flex flex-col min-h-screen items-center justify-center">
        <div className="law-detail-container flex flex-col gap-4 text-center max-w-md">
          <h1>Law Not Found</h1>
          <p>The requested law could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="law-detail-page flex flex-col min-h-screen">
      <Link to="/" className="back-to-home-link flex items-center gap-2">
        <FaHome className="home-icon" />
        Back to Home
      </Link>
      <div className="law-detail-container flex flex-col max-w-4xl w-full mx-auto px-4 py-8">
        <div className="law-header flex flex-col md:flex-row gap-6 items-start">
          <div className="law-icon-large flex items-center justify-center flex-shrink-0" style={{ backgroundColor: law.color, color: "white" }}>
            {law.icon}
          </div>
          <div className="law-info flex flex-col gap-2 flex-1">
            <h1 className="law-title-large">{law.title}</h1>
            <p className="law-description-large">{law.description}</p>
            <p className="law-articles-large">{law.articles}</p>
          </div>
        </div>

        <div className="law-content flex flex-col gap-8">
          <section className="law-section flex flex-col gap-2">
            <h2>About</h2>
            <p>{law.about}</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default LawDetail;
