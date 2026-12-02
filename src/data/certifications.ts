export interface CertificationItem {
  id: string;
  title: string;
  issuerHint?: string;
  imageUrl?: string; // Add certificate image path or URL when ready
  verificationUrl?: string; // Add official verification URL when available
}

export const certificationsData: CertificationItem[] = [
  {
    id: "google-cybersecurity",
    title: "Google Cybersecurity Professional Certificate",
  },
  {
    id: "ethical-hacking-essentials",
    title: "Ethical Hacking Essentials (EHE)",
  },
  {
    id: "connect-and-protect",
    title: "Connect and Protect: Networks and Network Security",
  },
  {
    id: "tools-of-the-trade",
    title: "Tools of the Trade: Linux and SQL",
  },
  {
    id: "automate-cybersecurity-python",
    title: "Automate Cybersecurity Tasks with Python",
  },
];
