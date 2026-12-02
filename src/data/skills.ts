export interface SkillCategory {
  title: string;
  categoryKey: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Offensive Security",
    categoryKey: "offensive-security",
    skills: ["Penetration Testing", "Vulnerability Assessment", "Exploitation"],
  },
  {
    title: "Network & Systems",
    categoryKey: "network-systems",
    skills: ["Networking", "TCP/IP", "DNS", "Active Directory Basics"],
  },
  {
    title: "Security Tools",
    categoryKey: "security-tools",
    skills: [
      "Kali Linux",
      "Nmap",
      "Wireshark",
      "Burp Suite",
      "Gobuster",
      "Hydra",
      "John the Ripper",
      "Netcat",
    ],
  },
  {
    title: "Programming",
    categoryKey: "programming",
    skills: ["Python", "Bash", "SQL", "HTML", "CSS"],
  },
  {
    title: "Platforms",
    categoryKey: "platforms",
    skills: ["TryHackMe", "Hack The Box", "Git", "GitHub"],
  },
  {
    title: "Operating Systems",
    categoryKey: "operating-systems",
    skills: ["Kali Linux", "Ubuntu", "Windows"],
  },
];
