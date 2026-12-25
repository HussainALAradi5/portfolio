import { SkillGroup } from '../../interfaces/skills/skill-group.interface';

/** The CV's Skills section, in the CV's order and wording; keep the two in step. */
export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'lucideCode',
    skills: [
      { name: 'C#' },
      { name: 'Java' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'Rust' },
      { name: 'Python' },
      { name: 'PHP' },
      { name: 'C++' },
      { name: 'Go' },
      { name: 'HTML/CSS' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Runtimes',
    icon: 'lucideLayers',
    skills: [
      { name: 'ASP.NET' },
      { name: 'Spring Boot' },
      { name: 'Next.js' },
      { name: 'React' },
      { name: 'React Native' },
      { name: 'Angular' },
      { name: 'Laravel' },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'Flask' },
      { name: 'Flutter' },
      { name: 'Odoo' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'lucideDatabase',
    skills: [{ name: 'PostgreSQL' }, { name: 'MySQL' }, { name: 'Oracle' }, { name: 'MongoDB' }],
  },
  {
    id: 'tools',
    title: 'Tools & Testing',
    icon: 'lucideWrench',
    skills: [{ name: 'Git' }, { name: 'UML' }, { name: 'Vitest' }, { name: 'Playwright' }],
  },
  {
    id: 'spoken',
    title: 'Spoken Languages',
    icon: 'lucideLanguages',
    skills: [
      { name: 'Arabic', note: 'Native' },
      { name: 'English', note: 'Fluent' },
    ],
  },
];
