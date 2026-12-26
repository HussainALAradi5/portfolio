import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIcons } from '@ng-icons/core';
import { UI_TEXT } from '../../../constants/common/ui-text.constants';
import { SHOWCASE_INTERVAL_MS } from '../../../constants/home/showcase.constants';
import { FEATURED_PROJECTS } from '../../../constants/projects/featured-projects.constants';
import { APP_ICONS } from '../../../constants/ui/icons.constants';
import { ProjectShowcaseComponent } from './project-showcase.component';

describe('ProjectShowcaseComponent', () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    vi.useFakeTimers();
    Object.defineProperty(window, 'matchMedia', { value: () => ({ matches: false }), configurable: true });
  });
  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(window, 'matchMedia', { value: originalMatchMedia, configurable: true });
  });

  const render = () => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideIcons(APP_ICONS)] });
    const fixture = TestBed.createComponent(ProjectShowcaseComponent);
    fixture.componentRef.setInput('projects', FEATURED_PROJECTS);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    return {
      element,
      front: () => element.querySelector('.slide.is-front')?.getAttribute('aria-label'),
      button: (label: string) => element.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!,
      pass: (ms: number) => {
        vi.advanceTimersByTime(ms);
        fixture.detectChanges();
      },
    };
  };

  it('brings the next project to the front after the interval, with only that one reachable', () => {
    const { element, front, pass } = render();
    expect(front()).toBe(FEATURED_PROJECTS[0].name);
    pass(SHOWCASE_INTERVAL_MS);
    expect(front()).toBe(FEATURED_PROJECTS[1].name);
    expect(element.querySelectorAll('.slide:not([inert])')).toHaveLength(1);
  });

  it('stays put while pointed at or paused, and shows a project chosen by hand', () => {
    const { element, front, button, pass } = render();
    element.dispatchEvent(new Event('mouseenter'));
    pass(0);
    pass(SHOWCASE_INTERVAL_MS * 2);
    expect(front()).toBe(FEATURED_PROJECTS[0].name);
    element.dispatchEvent(new Event('mouseleave'));

    button(UI_TEXT.showcase.pause).click();
    button(`${UI_TEXT.showcase.show} ${FEATURED_PROJECTS[3].name}`).click();
    pass(0);
    pass(SHOWCASE_INTERVAL_MS * 2);
    expect(front()).toBe(FEATURED_PROJECTS[3].name);
    expect(button(UI_TEXT.showcase.play)).toBeTruthy();
  });
});
