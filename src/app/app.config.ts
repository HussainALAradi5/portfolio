import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { provideIcons } from '@ng-icons/core';
import { provideSpartanHlm } from '@spartan-ng/helm/utils';

import { routes } from './app.routes';
import { ProjectCoverTransitionService } from './services/projects/project-cover-transition/project-cover-transition.service';
import { APP_ICONS } from './constants/ui/icons.constants';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      // Pages cross-fade as the route changes, and an opened project's cover grows into its page; see styles.css.
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: (info) => inject(ProjectCoverTransitionService).start(info),
      }),
    ),
    provideSpartanHlm(),
    provideIcons(APP_ICONS),
  ],
};
