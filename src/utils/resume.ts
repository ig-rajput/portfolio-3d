import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { skillsData } from '../data/skills';
import { experienceData } from '../data/experience';
import { certificationsData } from '../data/certifications';

/**
 * Generates and downloads an up-to-date plain-text resume derived directly
 * from the editable portfolio data files.
 */
export function downloadPortfolioResume(): void {
  const experienceBlock = experienceData
    .map((entry) => {
      const lines = [`[${entry.badge}] ${entry.title} — ${entry.organization} (${entry.period})`];
      if (entry.subtitle) lines.push(`  ${entry.subtitle}`);
      if (entry.location) lines.push(`  Location: ${entry.location}`);
      if (entry.mode) lines.push(`  Mode: ${entry.mode}`);
      if (entry.description) lines.push(`  ${entry.description}`);
      if (entry.highlights && entry.highlights.length > 0) {
        lines.push(`  Highlights: ${entry.highlights.join(' | ')}`);
      }
      return lines.join('\n');
    })
    .join('\n\n');

  const projectsBlock = projectsData
    .map(
      (project, idx) =>
        `${idx + 1}. ${project.title}${project.subtitle ? ` — ${project.subtitle}` : ''}\n   ${project.description}\n   Stack: ${project.technologies.join(', ')}\n   Repo: ${project.githubUrl}`
    )
    .join('\n\n');

  const skillsBlock = skillsData
    .map((cat) => `${cat.title.toUpperCase()}: ${cat.skills.join(', ')}`)
    .join('\n');

  const certsBlock = certificationsData.map((c) => `- ${c.title}`).join('\n');

  const resumeText = `${profileData.name.toUpperCase()}
${profileData.identity}
Email: ${profileData.contact.email}
Phone: ${profileData.contact.phone}
Location: ${profileData.contact.location}
GitHub: ${profileData.contact.github}
LinkedIn: ${profileData.contact.linkedin}

PRIMARY CAREER FOCUS
${profileData.primaryFocus.join(' | ')}

EDUCATION
${profileData.education.degree}
${profileData.education.institution}
${profileData.education.affiliation}
${profileData.education.location} (${profileData.education.period})

EXPERIENCE & CYBERSECURITY TRAINING
${experienceBlock}

CTF & HANDS-ON PRACTICE
${profileData.ctf.platform} — ${profileData.ctf.stats.map((s) => `${s.label}: ${s.value}`).join(' | ')}

FEATURED PROJECTS
${projectsBlock}

TECHNICAL SKILLS
${skillsBlock}

CERTIFICATIONS
${certsBlock}
`;

  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Sraban_Kumar_Singh_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
