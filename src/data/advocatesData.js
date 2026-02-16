// Single source of truth for advocates – list and detail use same image and data
const ADVOCATE_IMAGES = {
  adv1: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces",
  adv2: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces",
  adv3: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=faces",
  adv4: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop&crop=faces",
};

export const advocatesList = [
  {
    id: 1,
    name: "Rajesh Kumar",
    practiceArea: "Constitutional Law",
    court: "Supreme Court of India",
    experience: 25,
    cases: 450,
    designation: "Senior Advocate",
    about: "Rajesh Kumar is a senior advocate with over 25 years of experience in constitutional law. He has represented clients in landmark cases before the Supreme Court and is recognized for his expertise in fundamental rights, administrative law, and constitutional interpretation.",
    image: ADVOCATE_IMAGES.adv1,
  },
  {
    id: 2,
    name: "Priya Sharma",
    practiceArea: "Criminal Law",
    court: "Delhi High Court",
    experience: 20,
    cases: 380,
    designation: "Criminal Defense Attorney",
    about: "Priya Sharma is a distinguished criminal lawyer with two decades of experience defending clients in complex criminal cases. She is known for her meticulous case preparation, strong courtroom presence, and commitment to ensuring fair trials and protecting the rights of the accused.",
    image: ADVOCATE_IMAGES.adv2,
  },
  {
    id: 3,
    name: "Amit Patel",
    practiceArea: "Civil Law",
    court: "Bombay High Court",
    experience: 18,
    cases: 320,
    designation: "Civil Litigation Attorney",
    about: "Amit Patel specializes in civil litigation with expertise in property disputes, contract law, and family matters. His strategic approach and negotiation skills have successfully resolved numerous complex civil disputes, earning him a reputation for excellence in civil law practice.",
    image: ADVOCATE_IMAGES.adv3,
  },
  {
    id: 4,
    name: "Meera Reddy",
    practiceArea: "Corporate Law",
    court: "Supreme Court of India",
    experience: 22,
    cases: 400,
    designation: "Corporate Law Attorney",
    about: "Meera Reddy is a leading corporate lawyer with extensive experience in mergers and acquisitions, securities law, and corporate governance. She advises major corporations on complex business transactions and regulatory compliance matters, with a track record of successful high-stakes deals.",
    image: ADVOCATE_IMAGES.adv4,
  },
];

export const advocatesDetail = {
  1: {
    ...advocatesList[0],
    role: "As a Senior Advocate practicing before the Supreme Court, Rajesh Kumar specializes in constitutional matters, fundamental rights cases, and administrative law disputes. He provides expert legal counsel to individuals, organizations, and government bodies on matters of constitutional importance, ensuring proper interpretation and application of constitutional principles.",
    qualifications: "LLB from National Law School, Master's in Constitutional Law, Member of Supreme Court Bar Association",
    notableCases: "Represented clients in landmark constitutional cases involving fundamental rights, administrative law, and constitutional interpretation.",
  },
  2: {
    ...advocatesList[1],
    role: "As a Criminal Defense Attorney practicing before the High Court, Priya Sharma specializes in defending individuals and organizations facing criminal charges. She provides expert legal representation, ensuring that clients receive fair trials and that their constitutional rights are protected throughout the criminal justice process.",
    qualifications: "LLB from University Law College, Specialization in Criminal Law, Certified Criminal Defense Attorney",
    notableCases: "Successfully defended clients in high-profile criminal cases, including white-collar crimes, violent offenses, and complex fraud cases.",
  },
  3: {
    ...advocatesList[2],
    role: "As a Civil Litigation Attorney, Amit Patel represents clients in property disputes, contract matters, family law cases, and commercial litigation. He provides comprehensive legal services including case preparation, negotiation, mediation, and courtroom representation to achieve favorable outcomes for his clients.",
    qualifications: "LLB from State Law University, Specialization in Civil and Commercial Law, Certified Mediator",
    notableCases: "Successfully represented clients in complex property disputes, contract breaches, family law matters, and commercial litigation.",
  },
  4: {
    ...advocatesList[3],
    role: "As a Corporate Law Attorney, Meera Reddy provides comprehensive legal services to corporations, including mergers and acquisitions, securities compliance, corporate governance, and regulatory matters. She advises on complex business transactions and ensures clients comply with applicable laws and regulations.",
    qualifications: "LLB from National Law University, Master's in Corporate Law, MBA in Finance, Member of Corporate Law Association",
    notableCases: "Led legal teams in major M&A transactions, corporate restructuring, securities offerings, and corporate governance matters.",
  },
};
