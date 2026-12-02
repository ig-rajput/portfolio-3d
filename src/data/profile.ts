export interface ProfileData {
  brandName: string;
  brandInitials: string;
  name: string;
  firstName: string;
  lastName: string;
  identity: string;
  heroRoleLine1: string;
  heroRoleLine2: string;
  heroIntro: string;
  aboutParagraphs: string[];
  primaryFocus: string[];
  education: {
    degree: string;
    field: string;
    institution: string;
    shortInstitution: string;
    affiliation: string;
    location: string;
    period: string;
  };
  ctf: {
    heading: string;
    description: string;
    platform: string;
    tryHackMeUrl: string; // Add your TryHackMe profile URL here when ready
    hackTheBoxUrl: string; // Add your Hack The Box profile URL here when ready
    stats: {
      label: string;
      value: string;
      detail: string;
    }[];
    highlights: string[];
  };
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    location: string;
  };
}

export const profileData: ProfileData = {
  brandName: "Rajput X Offsecs",
  brandInitials: "RX",
  name: "Sraban Kumar Singh",
  firstName: "SRABAN",
  lastName: "KUMAR SINGH",
  identity: "OFFENSIVE CYBERSECURITY STUDENT | PENETRATION TESTING | CTF PLAYER",
  heroRoleLine1: "OFFENSIVE CYBERSECURITY STUDENT",
  heroRoleLine2: "PENETRATION TESTING | ETHICAL HACKING | CTF PLAYER",
  heroIntro:
    "Exploring vulnerabilities, understanding systems and building practical security tools through offensive cybersecurity, penetration testing and code.",
  aboutParagraphs: [
    "I am a Computer Science and Engineering student at Synergy Institute of Engineering and Technology, Dhenkanal, with a strong focus on offensive cybersecurity.",
    "My interests include ethical hacking, penetration testing, vulnerability assessment, reconnaissance and red-team methodologies.",
    "I actively practice cybersecurity through hands-on labs, CTF challenges and personal security projects. I also develop Python-based security tools to automate tasks and improve my technical understanding.",
    "I believe practical experimentation and continuous learning are essential to becoming a skilled security professional.",
  ],
  primaryFocus: [
    "Offensive Cybersecurity",
    "Ethical Hacking",
    "Penetration Testing",
    "Vulnerability Assessment",
    "Network Reconnaissance",
    "Python Security Automation",
    "CTF Challenges",
  ],
  education: {
    degree: "B.Tech — Computer Science and Engineering",
    field: "Computer Science and Engineering",
    institution: "Synergy Institute of Engineering and Technology (SIET)",
    shortInstitution: "SIET, Dhenkanal",
    affiliation: "Affiliated to Biju Patnaik University of Technology (BPUT), Odisha",
    location: "Dhenkanal, Odisha, India",
    period: "September 2024 – March 2028",
  },
  ctf: {
    heading: "PRACTICE. EXPLORE. EXPLOIT.",
    description:
      "Continuously improving practical cybersecurity skills through interactive labs, CTF challenges and hands-on security exercises.",
    platform: "TryHackMe & Hack The Box",
    tryHackMeUrl: "", // Editable placeholder: paste your TryHackMe public profile URL
    hackTheBoxUrl: "", // Editable placeholder: paste your Hack The Box public profile URL
    stats: [
      {
        label: "TryHackMe Rank",
        value: "Top 15%",
        detail: "Global platform ranking",
      },
      {
        label: "Skill Tier",
        value: "Adept",
        detail: "TryHackMe progression level",
      },
      {
        label: "Labs Completed",
        value: "40+",
        detail: "Interactive security rooms",
      },
      {
        label: "Achievements",
        value: "6 Badges",
        detail: "Earned on TryHackMe",
      },
    ],
    highlights: [
      "Hands-on practice through TryHackMe and Hack The Box",
      "Participation in CTF competitions and security labs",
      "Linux fundamentals, networking and penetration-testing methodologies",
    ],
  },
  contact: {
    email: "rajput.offsecs@gmail.com",
    phone: "+91 6371666866",
    github: "https://github.com/ig-rajput",
    linkedin: "https://www.linkedin.com/in/sraban-kumar-singh-972583249/",
    location: "Dhenkanal, Odisha, India",
  },
};
