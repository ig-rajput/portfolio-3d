export interface ExpertiseItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
}

export const expertiseData: ExpertiseItem[] = [
  {
    id: "ethical-hacking",
    title: "Ethical Hacking",
    category: "Offensive Mindset",
    description: "Understanding security weaknesses and ethical hacking methodologies.",
    icon: "ShieldAlert",
  },
  {
    id: "penetration-testing",
    title: "Penetration Testing",
    category: "Controlled Assessment",
    description: "Practicing penetration-testing techniques in controlled environments.",
    icon: "Crosshair",
  },
  {
    id: "vulnerability-assessment",
    title: "Vulnerability Assessment",
    category: "Weakness Analysis",
    description: "Identifying and analyzing application and system vulnerabilities.",
    icon: "SearchCode",
  },
  {
    id: "network-reconnaissance",
    title: "Network Reconnaissance",
    category: "Enumeration & Mapping",
    description: "Network discovery, service enumeration and information gathering.",
    icon: "Network",
  },
  {
    id: "python-automation",
    title: "Python Automation",
    category: "Security Tooling",
    description: "Developing Python scripts and tools for security automation.",
    icon: "TerminalSquare",
  },
  {
    id: "security-research",
    title: "Security Research",
    category: "CTF & Practical Labs",
    description: "Exploring security concepts, CTF challenges and practical security labs.",
    icon: "Bug",
  },
];
