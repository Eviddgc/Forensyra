/** Per-page social card copy for static pages (path -> card text). */
export const OG_PAGES: Record<string, { kind: string; title: string; subtitle: string }> = {
  about: { kind: "About", title: "About FORENSYRA", subtitle: "A student-led digital forensics and DFIR collective for India." },
  roles: { kind: "Roles", title: "Digital Forensics Team Roles", subtitle: "Thirteen roles on a realistic mock investigation." },
  team: { kind: "Team", title: "Meet the FORENSYRA Team", subtitle: "Students and early-career professionals learning DFIR together." },
  join: { kind: "Join", title: "Join FORENSYRA", subtitle: "How the collective works and how to get involved." },
  projects: { kind: "Case Files", title: "Cyber Forensics Case Studies", subtitle: "Realistic, legal mock investigations from FORENSYRA." },
  writeups: { kind: "Write-ups", title: "Digital Forensics Guides and Write-ups", subtitle: "Beginner guides and notes from the collective." },
  roadmap: { kind: "Roadmap", title: "FORENSYRA Roadmap", subtitle: "Where the collective is heading, phase by phase." },
  resources: { kind: "Resources", title: "Digital Forensics Resources", subtitle: "Free datasets, tools and learning material." },
  ethics: { kind: "Ethics", title: "Ethics and Legal Use", subtitle: "Legal, authorised material only." },
  mentors: { kind: "Mentors", title: "FORENSYRA Mentors", subtitle: "Guidance for student investigators." },
  contact: { kind: "Contact", title: "Contact FORENSYRA", subtitle: "Questions, mentoring and collaboration." },
  playground: { kind: "Playground", title: "Forensics Playground", subtitle: "Try beginner commands in a safe terminal." },
};
