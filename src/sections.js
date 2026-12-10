import {
  EDUCATION,
  EXPERIENCE,
  PROJECTS,
  PUBLICATIONS,
  SKILL_GROUPS,
} from './content';

// Page order of the sections. A section with an empty list is skipped.
export const SECTIONS = [
  { id: 'about', label: 'About', show: true },
  { id: 'projects', label: 'Projects', show: PROJECTS.length > 0 },
  { id: 'experience', label: 'Experience', show: EXPERIENCE.length > 0 },
  { id: 'education', label: 'Education', show: EDUCATION.length > 0 },
  { id: 'publications', label: 'Research', show: PUBLICATIONS.length > 0 },
  { id: 'skills', label: 'Skills', show: SKILL_GROUPS.length > 0 },
  { id: 'contact', label: 'Contact', show: true },
].filter((s) => s.show);
