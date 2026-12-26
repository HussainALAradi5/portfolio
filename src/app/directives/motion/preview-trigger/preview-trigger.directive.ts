import { DOCUMENT } from '@angular/common';
import { DestroyRef, Directive, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import {
  NO_HOVER_QUERY,
  PREVIEW_CENTRE_MARGIN,
  PREVIEW_DELAY_MS,
} from '../../../constants/projects/project-preview.constants';
import { prefersReducedMotion } from '../../../utilities/ui/motion/prefers-reduced-motion.utility';
import { observeVisibility } from '../../../utilities/ui/visibility/observe-visibility.utility';

/**
 * Says when the element should preview its content: after a short hover or keyboard focus, or, without a mouse,
 * while it is in the middle of the screen. Never under reduced motion.
 */
@Directive({
  selector: '[appPreviewTrigger]',
  exportAs: 'appPreviewTrigger',
  host: {
    '(mouseenter)': 'start()',
    '(mouseleave)': 'stop()',
    '(focusin)': 'start()',
    '(focusout)': 'stop()',
  },
})
export class PreviewTriggerDirective {
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly view = inject(DOCUMENT).defaultView;
  private timer?: ReturnType<typeof setTimeout>;

  /** Without a mouse nobody asked for the preview, so it should play once and stop. */
  readonly isAutomatic = this.view?.matchMedia?.(NO_HOVER_QUERY).matches ?? false;
  readonly isActive = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => clearTimeout(this.timer));
    afterNextRender(() => {
      if (this.isAutomatic) {
        const show = (isCentred: boolean) => (isCentred ? this.activate() : this.isActive.set(false));
        destroyRef.onDestroy(observeVisibility(this.element, show, PREVIEW_CENTRE_MARGIN));
      }
    });
  }

  protected start(): void {
    if (!this.isAutomatic) {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.activate(), PREVIEW_DELAY_MS);
    }
  }

  protected stop(): void {
    if (!this.isAutomatic) {
      clearTimeout(this.timer);
      this.isActive.set(false);
    }
  }

  private activate(): void {
    this.isActive.set(!prefersReducedMotion(this.view));
  }
}
