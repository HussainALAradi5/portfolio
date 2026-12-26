# Portfolio

Personal portfolio of **Hussain Al Aradi**, Software Engineer. It shows eleven projects with screenshots, tech stacks, repositories and live demos, my experience and skills as they appear on my CV, and a downloadable CV. Built with **Angular 21**, **Spartan UI** (helm components on `@spartan-ng/brain`) and **Tailwind CSS 4**, in light and dark themes.

**Live:** https://hussainalaradi5.github.io/portfolio/

![Home page in the light theme](docs/screenshots/home-light.jpg)

## What's on the site

| Page | What it shows |
| --- | --- |
| **Home** (`/`) | Everything at once: the hero (Download CV, GitHub, LinkedIn, Email and project totals), the six projects on my CV with a button to all of them, experience and skills |
| **Projects** (`/projects`) | Full-stack, Desktop and Games filters, sorted newest, oldest or by type, as a grid (the default) or a timeline grouped by year or type; the choice is remembered |
| **Project page** (`/projects/<slug>`) | Overview, what it does, tech stack by layer, repositories, live links and a screenshot gallery that opens full screen |
| **Experience** (`/experience`) | A horizontal timeline of work, education and certificates; selecting a stop shows what I did there, the dates and the length |
| **Skills** (`/skills`) | The CV's skills in the CV's groups |

Also on every page:

- **Search** with **Ctrl + K** (**⌘ K** on a Mac) or the header button: pages, projects (matched by name, domain and technologies) and actions such as Download CV, Copy email address and switching the theme.
- **Light and dark themes**, following the system setting until you choose one; switching spreads the new theme in a circle from the toggle.
- **Moving showcase** in the hero on large screens: a stack of featured projects that leans towards the mouse, with a pause button.
- **Previews on the cards:** a short silent clip, or the project's screenshots, on hover, on keyboard focus, or when the card is in the middle of a touch screen.
- **A colour per project** that tints its page, and a cover that grows from the card into the page.
- **Motion** from one set of tokens in `src/styles.css`: page transitions, hero entrance and counting numbers, sections that fade up as they scroll into view, a highlight that glides between the project filters while the cards rise in one after another, the timeline fill, button presses, arrows that lean on hover and the sun/moon toggle. All of it turns off under the system's reduce-motion setting.
- **Feedback**: images show a shimmering skeleton until they load, and a short toast at the top right confirms actions such as a CV download or a copied email address, and explains what happened when one fails.
- **Touch-friendly**: on touch screens every button is at least 44 by 44 px.
- **Link previews**: a shared project link shows that project's name, tagline and cover on LinkedIn, WhatsApp, X and Slack; other links show a card with my name, title and core stack.
- Every action appears once: CV, GitHub, LinkedIn and Email live in the hero, and the header only navigates.

## Screenshots

| Projects (dark) | Project page |
| --- | --- |
| ![Project cards in the dark theme](docs/screenshots/projects-dark.jpg) | ![Fun Travels Tour project page](docs/screenshots/project-detail-light.jpg) |

| Experience timeline | Skills |
| --- | --- |
| ![Experience timeline with the Odoo Developer role selected](docs/screenshots/experience-dark.jpg) | ![Skills grouped as on the CV](docs/screenshots/skills-light.jpg) |

| Ctrl + K search | Screenshot lightbox |
| --- | --- |
| ![Command palette searching for "spring"](docs/screenshots/command-palette-dark.jpg) | ![A project screenshot opened full screen](docs/screenshots/lightbox-dark.jpg) |

<p align="center"><img src="docs/screenshots/home-mobile.jpg" alt="Home page on a phone (375px)" width="300"></p>

## Projects

| Project | Stack | Status |
| --- | --- | --- |
| CopyHare | Rust, Tauri 2, React 19, SQLite | Released (Windows download) |
| CareTrack | Spring Boot 4, Angular 21, Flutter, PostgreSQL, Keycloak | In progress |
| e-Clinic | Laravel 12, Angular 21, Flutter, PostgreSQL | Live demo, Android APK |
| Fun Travels Tour | Spring Boot 3.5, Next.js 16, Expo, PostgreSQL | Live demo |
| Books Build Minds | Flask, Next.js 16, Flutter, PostgreSQL | Completed |
| TaskFlow | Express 5, Angular 21, MongoDB | Live demo |
| Videos Waves | Express 5, Next.js 16, Flutter, MongoDB | Live demo, Android APK |
| Studium | PHP 8.2, MySQL, vanilla JavaScript, Leaflet | Live demo |
| Seven Scars | Phaser 3, React 18, TypeScript, Flutter | Beta (web demo) |
| Fantasy Cards | React | Live demo |
| Duck Street | JavaScript, HTML, CSS | Live demo |

## Run locally

```bash
npm ci
npm start                    # http://localhost:4200
npm test -- --watch=false    # unit tests (Vitest)
npm run lint                 # ESLint with Angular and template accessibility rules
npm run format:check         # Prettier (npm run format to fix)
npm run build                # output: dist/portfolio/browser, with a page per route, link previews and sitemap.xml
npm run images:optimize      # new PNG/JPG project screenshots to WebP + thumbnails
npm run screenshots          # README screenshots in docs/screenshots (starts and stops its own server)
npm run og:render            # link-preview card: public/og-image.png
npm run icons:favicon        # public/favicon.ico from public/favicon.svg
```

`screenshots`, `og:render` and `icons:favicon` use Microsoft Edge in headless mode; set `BROWSER` to another Chromium-based browser if needed. `npm run screenshots` starts the site on port 4321 and stops it when done (about 30 seconds); set `BASE_URL` to capture a server that is already running instead.

## Layout (layer-first)

```text
src/app/
├── config/site/            owner profile, CV file and social links
├── constants/
│   ├── common/             UI text
│   ├── projects/           project data (one file per project in data/), labels, filters, display limits
│   ├── experience/         timeline entries from the CV, kind labels and icons, period words
│   ├── skills/             skill groups from the CV
│   ├── command-palette/    group labels and the Ctrl/⌘ + K shortcut
│   ├── routes/             route paths and page titles
│   └── ui/                 icons, keyboard keys, swipe threshold, theme keys, progress bar timing
├── enums/                  projects, experience (kind), command-palette (group), ui (theme)
├── types/ui/               AppIconName (icon names checked at build time)
├── interfaces/             projects, experience, skills, command-palette, home, site (one per file)
├── services/               projects/project, site/cv-download, ui/{theme,route-progress,command-palette,feedback,clipboard}
├── directives/             images/image-reveal (skeleton until loaded), motion/count-up, pointer-tilt, preview-trigger
├── middlewares/            guards/projects (unknown slugs go to 404), resolvers/projects (tab titles)
├── utilities/              projects, experience/period, command-palette/{filter,shortcut}, routes/page-title, images/thumbnail
├── components/
│   ├── layout/             header, footer, route progress bar, command palette
│   ├── common/             section heading, CV download button, image lightbox, feedback/toast-host, timeline (generic, horizontal or vertical)
│   ├── home/               hero
│   ├── projects/           projects section, card, cover, gallery, tech groups, repository list
│   ├── experience/         timeline, details card
│   └── skills/             skills section
└── pages/                  home, projects (list and detail), experience, skills, system (404)
libs/ui/                    Spartan helm components (button, card, badge, separator, tabs, tooltip, progress)
public/
├── files/cv/               the CV behind Download CV
├── images/projects/        screenshots per project: <name>.webp and <name>.thumb.webp
├── videos/projects/        optional card clips: <slug>.mp4, silent, about 6 seconds, under 400 KB
└── og-image.png, favicon.*, apple-touch-icon.png
scripts/                    pages (a file per route, link previews, sitemap), images (optimizer), screenshots (README), og (preview card), icons (favicon.ico)
docs/screenshots/           README screenshots
phases/                     project phases with status and verification
```

Each utility, service and interactive component has a spec next to it.

### Add or change a project

1. Add PNG or JPG screenshots under `public/images/projects/<slug>/` and run `npm run images:optimize`.
2. Create `src/app/constants/projects/data/<slug>.constants.ts` following an existing file; point screenshots at the `.webp` files.
3. Add it to `PROJECTS` in `src/app/constants/projects/projects.constants.ts` (array order is display order). It appears in search, the sitemap and link previews automatically. To show it on the home page, add it to `FEATURED_PROJECTS` in `featured-projects.constants.ts` next to it.
4. If it uses a new Lucide icon, register it in `APP_ICONS` in `src/app/constants/ui/icons.constants.ts`; an unregistered name fails the build.

Repository links are built from the repository name. Mark private repositories with `isPrivate: true`; they show "Private repository" instead of a link.

### Update the CV

The site follows the CV, so change them together:

1. Replace `public/files/cv/hussain-al-aradi-cv.pdf`.
2. Copy any changed roles, dates or lines into `src/app/constants/experience/experience.constants.ts` (lengths are worked out from the dates).
3. Copy any changed skills into `src/app/constants/skills/skills.constants.ts`.

## Deploy

### GitHub Pages (live site)

Live at **https://hussainalaradi5.github.io/portfolio/**.

`.github/workflows/deploy.yml` runs on every push to `master` (or by hand from the Actions tab): it installs, checks formatting and lint, runs the unit tests, builds with `--base-href /portfolio/`, copies `index.html` to `404.html` so unknown addresses show the Page not found screen, and deploys to Pages. After every `npm run build`, `scripts/pages/build-pages.mjs` writes a real `index.html` per route with its own title, description and preview picture, so direct links answer 200 and search engines can index them. A formatting or lint error, or a failing test, stops the deploy.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Shared links are cached by LinkedIn and WhatsApp; after changing the preview card, refresh it in LinkedIn's Post Inspector.

### Render (alternative)

`render.yaml` describes a Render static site at the domain root: it runs `npm ci && npm run build`, serves `dist/portfolio/browser`, and rewrites every path to `index.html`. In the Render dashboard choose **New → Blueprint** and connect this repository; each push to `master` redeploys.
