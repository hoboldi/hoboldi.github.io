// ---------------------------------------------------------------------------
// All site content lives here. Edit this file to update the website.
// Anything marked TODO is placeholder text: replace it with your own.
//
// Images, PDFs and videos go in /public (e.g. public/photo.jpg,
// public/logos/uni.svg, public/projects/demo.mp4) and are referenced with a
// leading slash: '/photo.jpg', '/logos/uni.svg', '/projects/demo.mp4'.
//
// A section whose list is empty is hidden, along with its navbar link.
// ---------------------------------------------------------------------------

import { BrainCircuit, Code, Wrench } from 'lucide-react';

export const PROFILE = {
  name: 'Boldizsár Horváth',
  initials: 'BH',
  // Drop a square photo at public/photo.jpg and set this to '/photo.jpg'.
  // While it is null, the hero shows your initials instead.
  photo: null,
  headline: 'TODO: Your role @ Your university / company',
  tagline:
    'TODO: One or two sentences on what you work on and what you care about.',
  quote: null, // e.g. 'Your favourite motto.'
};

export const SOCIALS = {
  github: 'https://github.com/hoboldi',
  linkedin: null, // e.g. 'https://www.linkedin.com/in/your-handle/'
  email: null, // e.g. 'you@example.com' (this will be public on the site)
};

export const ABOUT =
  "TODO: A short paragraph about you: what you're studying or working on, your background, and the topics that interest you.";

export const CONTACT_BLURB =
  'TODO: Open to collaborations, internships, or just a chat about the things I work on. Feel free to reach out.';

// Each project: title, description, tags, and any of these optional fields:
//   bullets: ['...'], repo: 'https://github.com/...', demo: 'https://...',
//   demoLabel: 'Project Page', paper: 'https://...pdf', posterPdf: '/projects/x.pdf',
//   poster: '/projects/x.jpg' (image), videos: ['/projects/x.mp4']
export const PROJECTS = [
  {
    title: 'TODO: Project one',
    description: 'TODO: What it does, what you built, and the result.',
    tags: ['Tag A', 'Tag B'],
    repo: 'https://github.com/hoboldi',
  },
  {
    title: 'TODO: Project two',
    description: 'TODO: What it does, what you built, and the result.',
    bullets: ['TODO: A notable detail.', 'TODO: Another notable detail.'],
    tags: ['Tag C'],
  },
];

// Timeline entries: role, org, period, bullets, and optional logo: '/logos/x.svg'
export const EXPERIENCE = [
  {
    role: 'TODO: Role',
    org: 'TODO: Company or lab',
    period: 'Mon. YYYY — present',
    bullets: ['TODO: What you did there.'],
  },
];

export const EDUCATION = [
  {
    role: 'TODO: Degree, Field',
    org: 'TODO: University',
    period: 'Mon. YYYY — Mon. YYYY',
    bullets: ['TODO: Focus areas, honours, GPA, scholarships.'],
  },
];

// Each entry: title, venue, year, and optional href (link or '/projects/x.pdf').
// Leave the list empty to hide the section.
export const PUBLICATIONS = [];

// icon: any lucide-react icon (https://lucide.dev/icons), imported at the top of this file
export const SKILL_GROUPS = [
  { category: 'Programming', icon: Code, skills: ['Python', 'C++', 'TODO'] },
  { category: 'Machine Learning', icon: BrainCircuit, skills: ['PyTorch', 'TODO'] },
  { category: 'Tools', icon: Wrench, skills: ['Git', 'Docker', 'LaTeX'] },
];
