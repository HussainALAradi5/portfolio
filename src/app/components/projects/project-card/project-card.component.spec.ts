import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIcons } from '@ng-icons/core';
import { E_CLINIC_PROJECT } from '../../../constants/projects/data/e-clinic.constants';
import { SEVEN_SCARS_PROJECT } from '../../../constants/projects/data/seven-scars.constants';
import { PREVIEW_DELAY_MS, PREVIEW_SHOT_LIMIT } from '../../../constants/projects/project-preview.constants';
import { APP_ICONS } from '../../../constants/ui/icons.constants';
import { REDUCED_MOTION_QUERY } from '../../../constants/ui/motion.constants';
import { Project } from '../../../interfaces/projects/project.interface';
import { ProjectCardComponent } from './project-card.component';

describe('ProjectCardComponent preview', () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(window, 'matchMedia', { value: originalMatchMedia, configurable: true });
  });

  const setReducedMotion = (isReduced: boolean) =>
    Object.defineProperty(window, 'matchMedia', {
      value: (query: string) => ({ matches: isReduced && query === REDUCED_MOTION_QUERY }),
      configurable: true,
    });

  const hover = (project: Project, wait: number) => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideIcons(APP_ICONS)] });
    const fixture = TestBed.createComponent(ProjectCardComponent);
    fixture.componentRef.setInput('project', project);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector('article')!.dispatchEvent(new Event('mouseenter'));
    vi.advanceTimersByTime(wait);
    fixture.detectChanges();
    return element.querySelector('app-project-preview');
  };

  it('plays the clip of a project that has one, silently', () => {
    setReducedMotion(false);
    const video = hover(SEVEN_SCARS_PROJECT, PREVIEW_DELAY_MS)?.querySelector('video');
    expect(video?.getAttribute('src')).toBe(SEVEN_SCARS_PROJECT.clip);
    expect(video?.muted).toBe(true);
  });

  it('goes through the screenshots of a project without a clip', () => {
    setReducedMotion(false);
    expect(hover(E_CLINIC_PROJECT, PREVIEW_DELAY_MS)?.querySelectorAll('img')).toHaveLength(PREVIEW_SHOT_LIMIT);
  });

  it('shows nothing while the mouse only passes over, or under reduced motion', () => {
    setReducedMotion(false);
    expect(hover(SEVEN_SCARS_PROJECT, PREVIEW_DELAY_MS - 1)).toBeNull();
    TestBed.resetTestingModule();
    setReducedMotion(true);
    expect(hover(SEVEN_SCARS_PROJECT, PREVIEW_DELAY_MS)).toBeNull();
  });
});
