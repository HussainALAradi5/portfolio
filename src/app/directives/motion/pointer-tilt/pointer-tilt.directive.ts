import { DOCUMENT } from '@angular/common';
import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { TILT_MAX_DEGREES, TILT_X_VAR, TILT_Y_VAR } from '../../../constants/ui/motion.constants';
import { prefersReducedMotion } from '../../../utilities/ui/motion/prefers-reduced-motion.utility';

/**
 * Leans the element towards the mouse by setting `--tilt-x` and `--tilt-y`, which its styles turn into a rotation.
 * Listens natively, so moving the mouse never runs change detection. Touch and reduced motion leave it flat.
 */
@Directive({ selector: '[appPointerTilt]' })
export class PointerTiltDirective {
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly view = inject(DOCUMENT).defaultView;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (prefersReducedMotion(this.view)) {
        return;
      }
      this.element.addEventListener('pointermove', this.lean);
      this.element.addEventListener('pointerleave', this.flatten);
      destroyRef.onDestroy(() => {
        this.element.removeEventListener('pointermove', this.lean);
        this.element.removeEventListener('pointerleave', this.flatten);
      });
    });
  }

  private readonly lean = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') {
      return;
    }
    const box = this.element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    this.set(-y * 2 * TILT_MAX_DEGREES, x * 2 * TILT_MAX_DEGREES);
  };

  private readonly flatten = (): void => this.set(0, 0);

  private set(x: number, y: number): void {
    this.element.style.setProperty(TILT_X_VAR, `${x.toFixed(2)}deg`);
    this.element.style.setProperty(TILT_Y_VAR, `${y.toFixed(2)}deg`);
  }
}
