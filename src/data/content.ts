/**
 * Single source of truth for all CV content.
 * Fields marked `// TODO` are placeholders to be filled from the user's
 * details + uploaded PDFs (certs, transcript) and project links.
 */

export type Social = {
  label: string
  href: string
  handle?: string
}

export type Skill = {
  name: string
  level?: number // 0-100, optional visual weight
}

export type SkillGroup = {
  title: string
  accent: 'violet' | 'fuchsia' | 'cyan' | 'lime' | 'amber'
  skills: Skill[]
}

export type Project = {
  name: string
  tagline: string
  description: string
  role?: string
  tech: string[]
  links?: { label: string; href: string }[]
  accent: 'violet' | 'fuchsia' | 'cyan' | 'lime' | 'amber'
  featured?: boolean
}

export type Certification = {
  name: string
  issuer: string
  date?: string
  hours?: string
  category: 'Cybersecurity' | 'AI & Software'
  credentialId?: string
  file?: string // path under /assets, links to the original PDF for verification
  url?: string // external verification link
}

export type Education = {
  institution: string
  degree: string
  period?: string
  location?: string
  gpa?: string
  highlights?: string[]
  transcriptFile?: string // path under /assets
}

export type Experience = {
  role: string
  company: string
  location?: string
  period: string
  summary: string
  highlights?: string[]
  tech?: string[]
}

export type Profile = {
  name: string
  displayName: string
  headline: string
  tagline: string
  bio: string[]
  location?: string
  showLocation: boolean
  email: string
  socials: Social[]
  resumeFile?: string
}

// ------------------------------------------------------------------
// PROFILE  — TODO: fill from user details
// ------------------------------------------------------------------
export const profile: Profile = {
  name: 'Yousif Basel Bo Redha',
  displayName: 'Yousif Bo Redha',
  headline: 'Computer Engineer · Cybersecurity & AI',
  tagline:
    'A computer engineer who reads code deeply, thinks in systems and security, and builds fast with AI.', // TODO refine if you like
  bio: [
    'I’m a computer engineer based in Kuwait. For the past three years I’ve built business-procedure web applications at the Public Authority for Sports — turning manual, paper-based workflows into structured systems that people actually use, all in Laravel.',
    'My focus sits at the intersection of solid software engineering, cybersecurity, and AI. I’ve trained through Google’s Mandiant Academy in threat hunting and cyber intelligence, and through IBM and DeepLearning.AI in software engineering and generative AI.',
    'I treat AI as a force multiplier — using it to read unfamiliar codebases, prototype quickly, and ship more with less friction — while keeping a security-first mindset throughout.',
  ],
  location: 'Kuwait', // change to a specific city if you like, or set showLocation: false to hide
  showLocation: true,
  email: 'yousifbasel@gmail.com', // TODO: confirm this is the address you want public
  socials: [
    { label: 'GitHub', href: 'https://github.com/theonlyybr-965', handle: '@theonlyybr-965' },
    // LinkedIn: add when ready -> { label: 'LinkedIn', href: 'https://linkedin.com/in/...' },
  ],
  // resumeFile: '/assets/resume.pdf',
}

// ------------------------------------------------------------------
// EXPERIENCE
// ------------------------------------------------------------------
export const experience: Experience[] = [
  {
    role: 'Computer Engineer',
    company: 'Public Authority for Sports',
    location: 'Kuwait',
    period: '2023 – Present',
    summary:
      'Design and build business-procedure web applications that digitize internal operations — turning manual, paper-based workflows into structured, trackable systems.',
    highlights: [
      'Built applications for employee processes and the management of requests across their full lifecycle (submission, review, approval, and resolution).',
      'Modeled real organizational workflows into maintainable, role-aware web systems.',
      'Delivered end-to-end: data modeling, server-side logic, and the user-facing interface.',
    ],
    tech: ['Laravel', 'PHP', 'Blade', 'JavaScript', 'MySQL'],
  },
]

// ------------------------------------------------------------------
// SKILLS  — TODO: adjust to real stack
// ------------------------------------------------------------------
// NOTE: drafted from your certifications + computer-engineering background.
// Edit freely — add languages/tools you actually use day to day.
export const skillGroups: SkillGroup[] = [
  {
    title: 'Cybersecurity',
    accent: 'violet',
    skills: [
      { name: 'Threat Hunting' },
      { name: 'Cyber Intelligence' },
      { name: 'Security Program Design' },
      { name: 'Security Policy' },
      { name: 'Incident Foundations' },
    ],
  },
  {
    title: 'AI',
    accent: 'fuchsia',
    skills: [
      { name: 'Generative AI' },
      { name: 'Prompt Engineering' },
      { name: 'AI-augmented dev' },
      { name: 'LLM workflows' },
    ],
  },
  {
    title: 'Engineering',
    accent: 'cyan',
    skills: [
      { name: 'Laravel' },
      { name: 'PHP' },
      { name: 'JavaScript' },
      { name: 'HTML / CSS' },
      { name: 'MySQL' },
      { name: 'Git' },
    ],
  },
  {
    title: 'Currently Learning',
    accent: 'amber',
    skills: [
      { name: 'SSO' },
      { name: 'LDAP' },
      { name: 'Active Directory' },
    ],
  },
]

// ------------------------------------------------------------------
// PROJECTS  — TODO: fill from GitHub/project links
// ------------------------------------------------------------------
export const projects: Project[] = [
  {
    name: 'TTRPG Campaign Manager',
    tagline: 'A realtime campaign manager for Dungeons & Dragons 5e.',
    description:
      'A full-stack Laravel web app for running tabletop campaigns from one place: rich-text session notes and lore (TipTap), an interactive relationship graph linking characters, NPCs, locations and factions (Cytoscape.js), and realtime updates that keep the whole table in sync (Laravel Echo + Pusher).',
    role: 'Solo developer', // TODO: confirm your role
    tech: [
      'Laravel',
      'Blade',
      'Vanilla JS',
      'Vite',
      'Tailwind CSS v4',
      'TipTap',
      'Laravel Echo + Pusher',
      'Cytoscape.js',
    ],
    links: [{ label: 'Live demo', href: 'https://ttrpg.ybbr.cc' }],
    accent: 'violet',
    featured: true,
  },
]

// ------------------------------------------------------------------
// AI SHOWCASE  — how you use AI (case studies / highlights)
// ------------------------------------------------------------------
// Drafted from your AI certifications — edit to match how you actually work.
export const aiHighlights: { title: string; body: string; accent: Project['accent'] }[] = [
  {
    title: 'Reading code with AI',
    body: 'I use AI to get up to speed on unfamiliar codebases fast — explaining modules, tracing logic, and surfacing the parts that matter before I touch a line.',
    accent: 'fuchsia',
  },
  {
    title: 'Generative AI in practice',
    body: 'Trained in Generative AI applications and prompt engineering (IBM, DeepLearning.AI). I design prompts and workflows that turn LLMs into reliable tools, not toys.',
    accent: 'violet',
  },
  {
    title: 'Shipping faster, safely',
    body: 'I pair AI-assisted building with a security-first mindset from my cyber training — moving quickly without skipping the parts that keep software trustworthy.',
    accent: 'cyan',
  },
]

// ------------------------------------------------------------------
// CERTIFICATIONS  — extracted from uploaded PDFs.
// Coursera certs link to their official verify URL.
// Mandiant certs link to the original PDF: drop each file into
// public/assets/certs/ using the `file` name below to make them open.
// ------------------------------------------------------------------
export const certifications: Certification[] = [
  // --- Cybersecurity · Google Mandiant Academy (w/ UAE National Cyber Security Center) ---
  {
    name: 'Threat Hunting with Google + Threat Space',
    issuer: 'Mandiant Academy (Google)',
    date: 'Jan 2026',
    hours: '40 hours',
    category: 'Cybersecurity',
    file: '/assets/certs/threat-hunting-google-threat-space.pdf',
  },
  {
    name: 'Cyber Security Policy and Implementation',
    issuer: 'Mandiant Academy (Google)',
    date: 'Feb 2026',
    hours: '40 hours',
    category: 'Cybersecurity',
    file: '/assets/certs/cyber-security-policy-and-implementation.pdf',
  },
  {
    name: 'Building a Resilient Cyber Security Program',
    issuer: 'Mandiant Academy (Google)',
    date: 'Jan 2026',
    hours: '24 hours',
    category: 'Cybersecurity',
    file: '/assets/certs/building-a-resilient-cyber-security-program.pdf',
  },
  {
    name: 'Cyber Intelligence Foundations',
    issuer: 'Mandiant Academy (Google)',
    date: 'Dec 2025',
    hours: '40 hours',
    category: 'Cybersecurity',
    file: '/assets/certs/cyber-intelligence-foundations.pdf',
  },
  {
    name: 'Fundamentals of Cybersecurity',
    issuer: 'Mandiant Academy (Google)',
    date: 'Dec 2025',
    hours: '48 hours',
    category: 'Cybersecurity',
    file: '/assets/certs/fundamentals-of-cybersecurity.pdf',
  },
  {
    name: 'Introduction to Cyber Crime',
    issuer: 'Mandiant Academy (Google)',
    date: 'Jan 2026',
    hours: '16 hours',
    category: 'Cybersecurity',
    file: '/assets/certs/introduction-to-cyber-crime.pdf',
  },

  // --- AI & Software · Coursera (IBM / DeepLearning.AI) ---
  {
    name: 'Generative AI: Prompt Engineering Basics',
    issuer: 'IBM · Coursera',
    date: 'Apr 2026',
    category: 'AI & Software',
    credentialId: 'W3IUIQE41LIH',
    file: '/assets/certs/coursera-genai-prompt-engineering.pdf',
    url: 'https://coursera.org/verify/W3IUIQE41LIH',
  },
  {
    name: 'Generative AI: Introduction and Applications',
    issuer: 'IBM · Coursera',
    date: 'Feb 2026',
    category: 'AI & Software',
    credentialId: '4KFG8KMZQFRP',
    file: '/assets/certs/coursera-generative-ai-intro-and-applications.pdf',
    url: 'https://coursera.org/verify/4KFG8KMZQFRP',
  },
  {
    name: 'AI For Everyone',
    issuer: 'DeepLearning.AI · Coursera',
    date: 'Feb 2026',
    category: 'AI & Software',
    credentialId: 'M0NQFGBGXOWC',
    file: '/assets/certs/coursera-ai-for-everyone.pdf',
    url: 'https://coursera.org/verify/M0NQFGBGXOWC',
  },
  {
    name: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM · Coursera',
    date: 'Jan 2026',
    category: 'AI & Software',
    credentialId: '2JRNLZ410ZDW',
    file: '/assets/certs/coursera-intro-to-ai.pdf',
    url: 'https://coursera.org/verify/2JRNLZ410ZDW',
  },
  {
    name: 'Introduction to Software Engineering',
    issuer: 'IBM · Coursera',
    date: 'Dec 2025',
    category: 'AI & Software',
    credentialId: 'YCY721LH31O9',
    file: '/assets/certs/coursera-intro-software-engineering.pdf',
    url: 'https://coursera.org/verify/YCY721LH31O9',
  },
  {
    name: 'Introduction to HTML, CSS, & JavaScript',
    issuer: 'IBM · Coursera',
    date: 'Apr 2026',
    category: 'AI & Software',
    credentialId: 'GZ90RX903ZCH',
    file: '/assets/certs/coursera-intro-html-css-js.pdf',
    url: 'https://coursera.org/verify/GZ90RX903ZCH',
  },
]

// ------------------------------------------------------------------
// EDUCATION  — TODO: fill from transcript PDF
// ------------------------------------------------------------------
// NOTE: transcript intentionally NOT linked/hosted — it contains Civil ID,
// passport, address, and other PII. Only academic facts are shown here.
export const education: Education[] = [
  {
    institution: 'American University of the Middle East',
    degree: 'B.Sc. in Computer Engineering',
    period: '2018 – 2023',
    location: 'Kuwait',
    gpa: '3.22',
    highlights: [
      'Accredited by CIS & NEASC · 128 credit hours · GPA 3.22 / 4.0',
      'Honor’s List (Spring 2020)',
      'Senior project: Digital Systems Senior Design',
      'Key coursework: Compilers & Translation Engineering, Data Structures, Object-Oriented Programming (C++ & Java), Computer Communication Networks, Digital System Design, Signals & Systems, Probabilistic Methods',
    ],
  },
  {
    institution: 'The Universal American School',
    degree: 'American High School Diploma',
    period: '2006 – 2018',
    location: 'Kuwait',
    highlights: [
      'Coursework included AP Computer Science and Introduction to PC',
    ],
  },
]
