import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIcons } from '@ng-icons/core';
import { FEATURED_PROJECTS } from '../../../constants/projects/featured-projects.constants';
import { PROJECTS } from '../../../constants/projects/projects.constants';
import { APP_ICONS } from '../../../constants/ui/icons.constants';
import { FeaturedProjectsComponent } from './featured-projects.component';

describe('FeaturedProjectsComponent', () => {
  it('shows the featured projects in order and links to the full list', async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedProjectsComponent],
      providers: [provideRouter([]), provideIcons(APP_ICONS)],
    }).compileComponents();
    const fixture = TestBed.createComponent(FeaturedProjectsComponent);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    const names = [...element.querySelectorAll('app-project-card h3')].map((heading) => heading.textContent?.trim());
    expect(names).toEqual(FEATURED_PROJECTS.map((project) => project.name));

    const seeAll = element.querySelector<HTMLAnchorElement>('a[href="/projects"]');
    expect(seeAll?.textContent).toContain(String(PROJECTS.length));
  });

  it('features only projects that are in the full list', () => {
    expect(FEATURED_PROJECTS.every((project) => PROJECTS.includes(project))).toBe(true);
  });
});
