import { Project } from '../../interfaces/projects/project.interface';
import { BOOKS_BUILD_MINDS_PROJECT } from './data/books-build-minds.constants';
import { COPYHARE_PROJECT } from './data/copyhare.constants';
import { E_CLINIC_PROJECT } from './data/e-clinic.constants';
import { FUN_TRAVELS_TOUR_PROJECT } from './data/fun-travels-tour.constants';
import { SEVEN_SCARS_PROJECT } from './data/seven-scars.constants';
import { TASK_FLOW_PROTO_PROJECT } from './data/task-flow-proto.constants';

/** The home page's projects: the ones on the CV, in the CV's order; keep the two in step. */
export const FEATURED_PROJECTS: readonly Project[] = [
  COPYHARE_PROJECT,
  SEVEN_SCARS_PROJECT,
  E_CLINIC_PROJECT,
  TASK_FLOW_PROTO_PROJECT,
  BOOKS_BUILD_MINDS_PROJECT,
  FUN_TRAVELS_TOUR_PROJECT,
];
