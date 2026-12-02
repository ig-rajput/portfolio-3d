export interface ExperienceEntry {
  id: string;
  type: "experience" | "training" | "education";
  badge: string;
  title: string;
  organization: string;
  subtitle?: string;
  location?: string;
  mode?: string;
  period: string;
  description?: string;
  highlights?: string[];
}

export const experienceData: ExperienceEntry[] = [
  {
    id: "cyberdojo-trainee",
    type: "experience",
    badge: "EXPERIENCE 01",
    title: "Cybersecurity Trainee",
    organization: "CyberDojo: The School of Cyberdefense",
    mode: "On-site",
    period: "April 2025 – Present",
    description:
      "Training in ethical hacking and red teaming with a hands-on focus on Linux and cybersecurity ethics.",
  },
  {
    id: "tryhackme-ctf-player",
    type: "experience",
    badge: "EXPERIENCE 02",
    title: "CTF Player",
    organization: "TryHackMe",
    mode: "Remote",
    period: "August 2025 – Present",
    description:
      "Practicing cybersecurity through interactive labs covering Linux fundamentals, networking and penetration-testing methodologies.",
    highlights: ["Top 15%", "Adept level", "40+ rooms completed", "6 badges earned"],
  },
  {
    id: "cyberdojo-training",
    type: "training",
    badge: "CYBERSECURITY TRAINING",
    title: "CyberDojo: The School of Cyberdefense",
    organization: "Specialized Security Training Program",
    period: "2025 – 2028",
    highlights: [
      "Ethical Hacking",
      "Penetration Testing",
      "Vulnerability Assessment",
      "Red-Team Methodologies",
    ],
  },
  {
    id: "btech-cse-siet",
    type: "education",
    badge: "EDUCATION",
    title: "B.Tech — Computer Science and Engineering",
    organization: "Synergy Institute of Engineering and Technology (SIET)",
    subtitle: "Affiliated to Biju Patnaik University of Technology (BPUT), Odisha",
    location: "Dhenkanal, Odisha, India",
    period: "September 2024 – March 2028",
  },
];
