import { REDUCED_MOTION_QUERY } from '../../../constants/ui/motion.constants';

/** Whether the visitor asked the system for less motion; false where the browser cannot say. */
export const prefersReducedMotion = (view: Window | null): boolean =>
  view?.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;
