import { ProjectStatus } from '../../../enums/projects/project-status.enum';
import { ProjectTier } from '../../../enums/projects/project-tier.enum';
import { RepositoryRole } from '../../../enums/projects/repository-role.enum';
import { TechLayer } from '../../../enums/projects/tech-layer.enum';
import { Project } from '../../../interfaces/projects/project.interface';
import { PROJECT_IMAGE_BASE } from '../project-paths.constants';

const IMAGES = `${PROJECT_IMAGE_BASE}/copyhare`;

export const COPYHARE_PROJECT: Project = {
  slug: 'copyhare',
  name: 'CopyHare',
  tagline: 'Windows app that takes over copy and paste for drives and Android devices',
  domain: 'Desktop app',
  icon: 'lucideRabbit',
  accentHue: 33,
  tier: ProjectTier.Desktop,
  status: ProjectStatus.Released,
  period: 'Dec 2026',
  summary:
    'Press Ctrl+C and Ctrl+V in File Explorer as always, and CopyHare does the copying instead of Windows. ' +
    'It is built for folders with thousands of small files, moving between drives, USB sticks and Android devices over USB. ' +
    'When a cable is pulled out it waits and goes on by itself, and every file is checked at the end.',
  highlights: [
    'Works inside File Explorer: takes over Ctrl+C, Ctrl+X, Ctrl+V and right-click Paste without administrator rights, with one switch to turn it off.',
    'Sends many small files to Android together, packed into a few continuous tar streams over ADB instead of one after the other.',
    'Resumes after a pulled cable, a full drive or a PC restart, copying only what is left.',
    'A move deletes the original only after its copy was checked; tests kill the program in the middle of copies and moves and check every file.',
    'Runs several copies at once with shared speed, priorities and speed limits.',
    'In the 1.0.1 release test, copying 2,494 files (517 MB) within one SSD took 2.6 to 6.2 seconds, against 10.1 to 12.8 with Windows.',
    'Device browser, copy history with a report for each copy, light and dark themes, full keyboard use and a command line tool.',
    'All rules live in their own Rust crate, apart from the Tauri window and tested separately.',
  ],
  tech: [
    { layer: TechLayer.Desktop, name: 'Rust' },
    { layer: TechLayer.Desktop, name: 'Tauri 2' },
    { layer: TechLayer.Desktop, name: 'Windows API' },
    { layer: TechLayer.Desktop, name: 'ADB' },
    { layer: TechLayer.Frontend, name: 'React 19' },
    { layer: TechLayer.Frontend, name: 'TypeScript' },
    { layer: TechLayer.Frontend, name: 'Tailwind CSS 4' },
    { layer: TechLayer.Frontend, name: 'Zustand' },
    { layer: TechLayer.Frontend, name: 'Motion' },
    { layer: TechLayer.Data, name: 'SQLite' },
  ],
  repositories: [
    { role: RepositoryRole.Application, name: 'copyhare-source', stack: 'Rust, Tauri, React' },
    { role: RepositoryRole.Documentation, name: 'copyhare', stack: 'User guide and releases' },
  ],
  // The installer's file name carries its version, so this opens the newest release page.
  links: [{ label: 'Download for Windows', url: 'https://github.com/HussainALAradi5/copyhare/releases/latest' }],
  // From the public copyhare repository; the two small windows sit at their real size on a 16:10 background.
  screenshots: [
    { src: `${IMAGES}/home.webp`, caption: 'Main window: devices and drives with their free space' },
    { src: `${IMAGES}/copy-window.webp`, caption: 'The copy window that opens when you paste' },
    { src: `${IMAGES}/several-copies-dark.webp`, caption: 'Two copies at once (dark)' },
  ],
};
