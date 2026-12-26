import { ChangeDetectionStrategy, Component, computed, effect, input, signal } from '@angular/core';
import { PREVIEW_SHOT_LIMIT, PREVIEW_SHOT_MS } from '../../../constants/projects/project-preview.constants';
import { Project } from '../../../interfaces/projects/project.interface';
import { thumbnailSrc } from '../../../utilities/images/thumbnail/thumbnail-src.utility';

/**
 * Plays over a project's cover: its silent clip, or its other screenshots one after another when it has none.
 * Decorative, so it is hidden from screen readers; the cover underneath keeps the description.
 */
@Component({
  selector: 'app-project-preview',
  templateUrl: './project-preview.component.html',
  styleUrl: './project-preview.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ProjectPreviewComponent {
  readonly project = input.required<Project>();
  /** Whether to start over at the end, or play once and show the cover again. */
  readonly loops = input(true);

  protected readonly isClipShown = signal(false);
  protected readonly shots = computed(() =>
    this.project().clip
      ? []
      : this.project()
          .screenshots.slice(1, PREVIEW_SHOT_LIMIT + 1)
          .map((shot) => thumbnailSrc(shot.src)),
  );
  /** The screenshot on show; past the last one, the cover is visible again. */
  protected readonly shotIndex = signal(0);

  constructor() {
    effect((onCleanup) => {
      const count = this.shots().length;
      if (!count) {
        return;
      }
      const timer = setInterval(() => this.showNextShot(count, timer), PREVIEW_SHOT_MS);
      onCleanup(() => clearInterval(timer));
    });
  }

  private showNextShot(count: number, timer: ReturnType<typeof setInterval>): void {
    this.shotIndex.update((index) => (index < count ? index + 1 : 0));
    if (!this.loops() && this.shotIndex() === count) {
      clearInterval(timer);
    }
  }
}
