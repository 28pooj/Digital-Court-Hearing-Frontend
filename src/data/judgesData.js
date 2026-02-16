// Single source of truth for judges – list and detail use same image and data
const JUDGE_IMAGES = {
  judge1: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces",
  judge2: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces",
  judge3: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=faces",
  judge4: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop&crop=faces",
};

export const judgesList = [
  {
    id: 1,
    name: "Hon. Justice Rajesh Kumar",
    designation: "Supreme Court Judge",
    court: "Supreme Court of India",
    experience: 25,
    specialization: "Constitutional Law",
    about: "Hon. Justice Rajesh Kumar has served on the Supreme Court bench for over 10 years, with a distinguished career spanning constitutional law, administrative law, and civil liberties. He is known for his meticulous approach to legal interpretation and commitment to upholding the principles of justice and fairness.",
    image: JUDGE_IMAGES.judge1,
  },
  {
    id: 2,
    name: "Hon. Justice Priya Sharma",
    designation: "High Court Judge",
    court: "Delhi High Court",
    experience: 20,
    specialization: "Criminal Law",
    about: "Hon. Justice Priya Sharma brings extensive experience in criminal jurisprudence to the High Court. She has presided over numerous landmark cases and is recognized for her progressive stance on criminal justice reform and victim rights advocacy.",
    image: JUDGE_IMAGES.judge2,
  },
  {
    id: 3,
    name: "Hon. Justice Amit Patel",
    designation: "High Court Judge",
    court: "Bombay High Court",
    experience: 18,
    specialization: "Civil Law",
    about: "Hon. Justice Amit Patel specializes in civil litigation and commercial disputes. His expertise in contract law, property disputes, and corporate matters has earned him respect within the legal community for delivering balanced and well-reasoned judgments.",
    image: JUDGE_IMAGES.judge3,
  },
  {
    id: 4,
    name: "Hon. Justice Meera Reddy",
    designation: "Supreme Court Judge",
    court: "Supreme Court of India",
    experience: 22,
    specialization: "Corporate Law",
    about: "Hon. Justice Meera Reddy is a distinguished jurist with deep expertise in corporate law, securities regulation, and business jurisprudence. Her judgments have shaped corporate governance standards and she is widely regarded as an authority on complex commercial disputes.",
    image: JUDGE_IMAGES.judge4,
  },
];

export const judgesDetail = {
  1: {
    ...judgesList[0],
    role: "As a Supreme Court Judge, Hon. Justice Rajesh Kumar presides over cases of national importance, interprets constitutional provisions, and ensures the protection of fundamental rights. He plays a crucial role in maintaining the balance of power between different branches of government and upholding the principles enshrined in the Indian Constitution.",
    qualifications: "LLB from National Law School, Master's in Constitutional Law",
    notableCases: "Presided over landmark cases in constitutional interpretation, fundamental rights, and administrative law.",
  },
  2: {
    ...judgesList[1],
    role: "As a High Court Judge, Hon. Justice Priya Sharma adjudicates criminal cases, reviews lower court decisions, and ensures the proper application of criminal law. She plays a vital role in maintaining the integrity of the criminal justice system and protecting the rights of both victims and accused persons.",
    qualifications: "LLB from University Law College, Specialization in Criminal Law",
    notableCases: "Known for landmark judgments in criminal justice reform and protection of victim rights.",
  },
  3: {
    ...judgesList[2],
    role: "As a High Court Judge, Hon. Justice Amit Patel presides over civil and commercial matters, reviews decisions from lower courts, and ensures the proper application of civil law. His expertise in commercial and property matters makes him instrumental in resolving complex business and civil disputes.",
    qualifications: "LLB from State Law University, Specialization in Civil and Commercial Law",
    notableCases: "Presided over significant cases in property disputes, contract law, and commercial litigation.",
  },
  4: {
    ...judgesList[3],
    role: "As a Supreme Court Judge, Hon. Justice Meera Reddy adjudicates complex corporate and commercial disputes of national importance. She interprets corporate law, securities regulations, and ensures proper corporate governance standards. Her expertise makes her instrumental in shaping India's corporate legal framework.",
    qualifications: "LLB from National Law University, Master's in Corporate Law",
    notableCases: "Landmark cases in corporate governance, securities regulation, and business law.",
  },
};
