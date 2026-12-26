import { ProjectStatus } from '../../../enums/projects/project-status.enum';
import { ProjectTier } from '../../../enums/projects/project-tier.enum';
import { RepositoryRole } from '../../../enums/projects/repository-role.enum';
import { TechLayer } from '../../../enums/projects/tech-layer.enum';
import { Project } from '../../../interfaces/projects/project.interface';
import { PROJECT_CLIP_BASE, PROJECT_IMAGE_BASE } from '../project-paths.constants';

const IMAGES = `${PROJECT_IMAGE_BASE}/duck-street`;

export const DUCK_STREET_PROJECT: Project = {
  slug: 'duck-street',
  name: 'Duck Street',
  tagline: 'Arcade road-crossing game in the browser',
  domain: 'Game',
  icon: 'lucideGamepad2',
  accentHue: 95,
  tier: ProjectTier.Game,
  status: ProjectStatus.Live,
  period: 'May 2024, updated 2026',
  summary:
    'A Frogger-inspired browser game in plain JavaScript, HTML and CSS: guide a duck across five lanes of traffic to reach the water. ' +
    'It began as my first General Assembly project in 2024. In 2026 I gave it new artwork, different traffic on every level, ' +
    'swipe controls for phones and a modular code base.',
  highlights: [
    'Three levels with their own traffic: slow one-way cars, then a two-way street with long trucks and a fast taxi, then two-column buses and faster cars.',
    'Move with the arrow keys or W, A, S and D, or swipe on a phone or tablet; each press or swipe is one step.',
    'Collision checks against every vehicle, including trucks and buses that fill two columns; a hit sends the duck back to the start.',
    'Winning and death scores, a rules page and a dark mode.',
    'A layout that fits phones, tablets and large screens.',
    'No framework or build step: JavaScript modules split into constants, services, components, controllers and utilities, with each level described as data.',
  ],
  tech: [
    { layer: TechLayer.Frontend, name: 'JavaScript' },
    { layer: TechLayer.Frontend, name: 'HTML' },
    { layer: TechLayer.Frontend, name: 'CSS' },
  ],
  repositories: [{ role: RepositoryRole.Application, name: 'Duck-Street', stack: 'JavaScript' }],
  clip: `${PROJECT_CLIP_BASE}/duck-street.mp4`,
  links: [{ label: 'Play the game', url: 'https://hussainalaradi5.github.io/Duck-Street/' }],
  // Captured from the live game; level 2 comes first as the card cover because it shows the most kinds of traffic.
  screenshots: [
    { src: `${IMAGES}/level-2.webp`, caption: 'Level 2: trucks, a taxi and two-way traffic' },
    { src: `${IMAGES}/level-3-dark.webp`, caption: 'Level 3 in dark mode: long buses and faster cars' },
    { src: `${IMAGES}/level-1.webp`, caption: 'Level 1: one car in every lane' },
    { src: `${IMAGES}/phone.webp`, caption: 'On a phone, played by swiping' },
    { src: `${IMAGES}/rules.webp`, caption: 'Rules page' },
  ],
};
