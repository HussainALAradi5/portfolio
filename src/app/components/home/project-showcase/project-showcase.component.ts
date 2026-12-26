import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { UI_TEXT } from '../../../constants/common/ui-text.constants';
import {
  SHOWCASE_INTERVAL_MS,
  SHOWCASE_PHONE_SHOTS,
  SHOWCASE_VISIBLE_CARDS,
} from '../../../constants/home/showcase.constants';
import { ROUTE_PATHS } from '../../../constants/routes/route-paths.constants';
import { ICON } from '../../../constants/ui/icons.constants';
import { PointerTiltDirective } from '../../../directives/motion/pointer-tilt/pointer-tilt.directive';
import { Project } from '../../../interfaces/projects/project.interface';
import { thumbnailSrc } from '../../../utilities/images/thumbnail/thumbnail-src.utility';
import { prefersReducedMotion } from '../../../utilities/ui/motion/prefers-reduced-motion.utility';
import { observeVisibility } from '../../../utilities/ui/visibility/observe-visibility.utility';
import { ProjectCoverComponent } from '../../projects/project-cover/project-cover.component';

/**
 * A stack of project windows that leans towards the mouse and brings the next project to the front every few
 * seconds. It waits while pointed at, focused or off screen, has a pause button, and starts paused under
 * reduced motion.
 */
@Component({
  selector: 'app-project-showcase',
  imports: [RouterLink, NgIcon, PointerTiltDirective, ProjectCoverComponent],
  templateUrl: './project-showcase.component.html',
  styleUrl: './project-showcase.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(mouseenter)': 'isHeld.set(true)',
    '(mouseleave)': 'isHeld.set(false)',
    '(focusin)': 'isHeld.set(true)',
    '(focusout)': 'isHeld.set(false)',
  },
})
export class ProjectShowcaseComponent {
  readonly projects = input.required<readonly Project[]>();

  protected readonly text = UI_TEXT.showcase;
  protected readonly icon = ICON;
  protected readonly projectsPath = `/${ROUTE_PATHS.projects}`;

  protected readonly activeIndex = signal(0);
  protected readonly activeProject = computed(() => this.projects()[this.activeIndex()]);
  protected readonly isPaused = signal(prefersReducedMotion(inject(DOCUMENT).defaultView));
  protected readonly isHeld = signal(false);
  private readonly isOnScreen = signal(true);
  private readonly isRunning = computed(() => !this.isPaused() && !this.isHeld() && this.isOnScreen());

  constructor() {
    const element: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() =>
      destroyRef.onDestroy(observeVisibility(element, (isVisible) => this.isOnScreen.set(isVisible))),
    );
    effect((onCleanup) => {
      // Reading the active card restarts the wait, so a card chosen by hand gets its full time.
      this.activeIndex();
      if (!this.isRunning()) {
        return;
      }
      const timer = setTimeout(() => this.showNext(), SHOWCASE_INTERVAL_MS);
      onCleanup(() => clearTimeout(timer));
    });
  }

  /** 0 for the front card, 1 for the one behind it, and so on. */
  protected depthOf(index: number): number {
    const count = this.projects().length;
    return (index - this.activeIndex() + count) % count;
  }

  protected isBehindStack(index: number): boolean {
    return this.depthOf(index) >= SHOWCASE_VISIBLE_CARDS;
  }

  /** The card that was in front last, which slides away to the side. */
  protected isLeaving(index: number): boolean {
    return this.isBehindStack(index) && this.depthOf(index) === this.projects().length - 1;
  }

  protected phoneShot(project: Project): string | undefined {
    const shot = SHOWCASE_PHONE_SHOTS[project.slug];
    return shot && thumbnailSrc(shot);
  }

  protected togglePause(): void {
    this.isPaused.update((isPaused) => !isPaused);
  }

  private showNext(): void {
    this.activeIndex.update((index) => (index + 1) % this.projects().length);
  }
}
