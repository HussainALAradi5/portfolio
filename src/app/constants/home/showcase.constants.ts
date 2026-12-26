/** How long each project stays in front of the hero's stack. */
export const SHOWCASE_INTERVAL_MS = 4500;

/** Cards visible at once: the front one and those peeking out behind it. */
export const SHOWCASE_VISIBLE_CARDS = 3;

/** Phone screenshots shown in front of a project's window, by project slug. */
export const SHOWCASE_PHONE_SHOTS: Readonly<Partial<Record<string, string>>> = {
  'e-clinic': 'images/projects/e-clinic/mobile-today.webp',
};
