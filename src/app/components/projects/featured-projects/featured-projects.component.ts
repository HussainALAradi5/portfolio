import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { UI_TEXT } from '../../../constants/common/ui-text.constants';
import { EAGER_COVER_COUNT } from '../../../constants/projects/project-display.constants';
import { ROUTE_PATHS } from '../../../constants/routes/route-paths.constants';
import { ICON } from '../../../constants/ui/icons.constants';
import { ProjectService } from '../../../services/projects/project/project.service';
import { projectTransitionName } from '../../../utilities/projects/transition/project-transition-name.utility';
import { SectionHeadingComponent } from '../../common/section-heading/section-heading.component';
import { ProjectCardComponent } from '../project-card/project-card.component';

/** The CV's projects on the home page, with a button to the full list. */
@Component({
  selector: 'app-featured-projects',
  imports: [RouterLink, NgIcon, HlmButtonImports, SectionHeadingComponent, ProjectCardComponent],
  templateUrl: './featured-projects.component.html',
  styleUrl: './featured-projects.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeaturedProjectsComponent {
  private readonly projectService = inject(ProjectService);

  protected readonly text = UI_TEXT;
  protected readonly icon = ICON;
  protected readonly eagerCoverCount = EAGER_COVER_COUNT;
  protected readonly transitionName = projectTransitionName;
  protected readonly projectsLink = `/${ROUTE_PATHS.projects}`;
  protected readonly projects = this.projectService.findFeatured();
  protected readonly totalCount = this.projectService.findAll().length;
}
