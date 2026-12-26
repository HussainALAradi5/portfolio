import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ExperienceTimelineComponent } from '../../../components/experience/experience-timeline/experience-timeline.component';
import { HeroSectionComponent } from '../../../components/home/hero-section/hero-section.component';
import { FeaturedProjectsComponent } from '../../../components/projects/featured-projects/featured-projects.component';
import { SkillsSectionComponent } from '../../../components/skills/skills-section/skills-section.component';
import { ProjectService } from '../../../services/projects/project/project.service';

/** Everything at once: the hero, featured projects, experience and skills. */
@Component({
  selector: 'app-home-page',
  imports: [HeroSectionComponent, FeaturedProjectsComponent, ExperienceTimelineComponent, SkillsSectionComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly projectService = inject(ProjectService);

  protected readonly allProjects = this.projectService.findAll();
  protected readonly featuredProjects = this.projectService.findFeatured();
}
