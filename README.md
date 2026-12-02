# Rajput X Offsecs — Sraban Kumar Singh

Monochrome 3D Offensive Cybersecurity Portfolio built with **React**, **TypeScript**, **Vite**, **Three.js**, **React Three Fiber**, **Drei**, **Framer Motion**, **Tailwind CSS**, and **Lucide React**.

---

## Modular Data Files (`src/data/`)

All portfolio details, repositories, skills, experience, and certifications are editable directly from:

- [`src/data/profile.ts`](src/data/profile.ts) — Identity, bio, education, TryHackMe/CTF stats & profile URL placeholder, contact coordinates.
- [`src/data/expertise.ts`](src/data/expertise.ts) — Six core offensive cybersecurity & research cards.
- [`src/data/projects.ts`](src/data/projects.ts) — Five GitHub projects (`python-port-scanner`, `nmap-recon-tool`, `mini-password-cracker`, `basic-phishing-simulation`, `Swasthya-Triage`).
- [`src/data/skills.ts`](src/data/skills.ts) — Categorized monochrome skills grid without fabricated proficiency bars.
- [`src/data/experience.ts`](src/data/experience.ts) — Cybersecurity Trainee (CyberDojo), CTF Player (TryHackMe), CyberDojo training, and B.Tech CSE (SIET / BPUT).
- [`src/data/certifications.ts`](src/data/certifications.ts) — Five completed certifications with editable `imageUrl` and `verificationUrl` slots.

---

## Local Development

```bash
cd portfolio-3d
npm install
npm run dev
```

Or from the workspace root:

```bash
npm run dev
npm run build
npm run preview
```

---

## Contact Form Behavior

The contact form in `src/components/Contact.tsx` validates inputs client-side and dispatches via `mailto:rajput.offsecs@gmail.com` to open the visitor's default email client without relying on a fake backend. If you later connect a form API (e.g., Formspree, Web3Forms, or a custom endpoint), replace `handleSubmit` in `src/components/Contact.tsx` with a `fetch()` POST call.
