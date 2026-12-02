export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  category: "Offensive Security" | "Healthcare Support";
  isPrimarySecurity: boolean;
  description: string;
  technologies: string[];
  features?: string[];
  githubUrl: string;
  demoUrl?: string; // Add a live/demo URL only when deployed
  previewType: "port-scanner" | "nmap-recon" | "password-cracker" | "phishing-sim" | "swasthya-triage";
  disclaimerText?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "python-port-scanner",
    code: "PRJ-01",
    title: "Python Port Scanner",
    category: "Offensive Security",
    isPrimarySecurity: true,
    description:
      "Developed a multi-threaded TCP port scanner using Python sockets and threading, supporting customizable target ranges and concurrency for faster scanning.",
    technologies: ["Python", "Socket", "Threading"],
    githubUrl: "https://github.com/ig-rajput/python-port-scanner",
    previewType: "port-scanner",
  },
  {
    id: "nmap-recon-tool",
    code: "PRJ-02",
    title: "Nmap Recon Tool",
    category: "Offensive Security",
    isPrimarySecurity: true,
    description:
      "Developed a Python-based tool to automate Nmap scans with multiple scan types and options. Generates structured reports in text and JSON formats.",
    technologies: ["Python", "Nmap", "JSON"],
    githubUrl: "https://github.com/ig-rajput/nmap-recon-tool",
    previewType: "nmap-recon",
  },
  {
    id: "mini-password-cracker",
    code: "PRJ-03",
    title: "Mini Password Cracker",
    category: "Offensive Security",
    isPrimarySecurity: true,
    description:
      "Built a dictionary-based password cracker supporting SHA256 hashing and customizable wordlists.",
    technologies: ["Python", "SHA256", "Wordlists"],
    githubUrl: "https://github.com/ig-rajput/mini-password-cracker",
    previewType: "password-cracker",
  },
  {
    id: "basic-phishing-simulation",
    code: "PRJ-04",
    title: "Basic Phishing Simulation",
    category: "Offensive Security",
    isPrimarySecurity: true,
    description:
      "Developed a phishing simulation tool using Python and Flask to demonstrate credential-harvesting techniques for security awareness in a controlled environment.",
    technologies: ["Python", "Flask", "HTML"],
    githubUrl: "https://github.com/ig-rajput/basic-phishing-simulation",
    previewType: "phishing-sim",
  },
  {
    id: "swasthya-triage",
    code: "PRJ-05",
    title: "SwasthyaTriage",
    subtitle: "Multimodal Healthcare Triage Assistant",
    category: "Healthcare Support",
    isPrimarySecurity: false,
    description:
      "Developing a multimodal healthcare triage support system that accepts text and voice input, processes medical reports using OCR, constructs patient timelines, and identifies missing information to support human-in-the-loop healthcare review.",
    features: [
      "Text and voice input",
      "Medical report OCR",
      "Patient timeline construction",
      "Missing information detection",
      "Human-in-the-loop healthcare review",
    ],
    // Verified directly from https://github.com/ig-rajput/Swasthya-Triage
    technologies: ["Python", "FastAPI", "React", "Tailwind CSS", "SQLAlchemy", "Tesseract OCR", "Whisper"],
    githubUrl: "https://github.com/ig-rajput/Swasthya-Triage",
    previewType: "swasthya-triage",
    disclaimerText:
      "SwasthyaTriage is strictly a triage support system for human-in-the-loop review, NOT a medical diagnostic system.",
  },
];
