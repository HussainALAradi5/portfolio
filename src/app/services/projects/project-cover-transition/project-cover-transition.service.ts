import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, ViewTransitionInfo } from '@angular/router';
import { ROUTE_PATHS } from '../../../constants/routes/route-paths.constants';
import { PROJECT_COVER_TRANSITION_NAME } from '../../../constants/ui/motion.constants';

/**
 * Grows a project's cover from the card that was opened into its page, and shrinks it back on the way out.
 * The browser pairs elements by transition name, which must be unique, and a page can show one project twice
 * (hero and grid), so only one cover on each side is named, and only while the pages change.
 */
@Injectable({ providedIn: 'root' })
export class ProjectCoverTransitionService {
  private readonly document = inject(DOCUMENT);
  /** Every cover in the page, with a getter for its project's slug. */
  private readonly covers = new Map<HTMLElement, () => string>();
  /** The project whose cover moves while pages change; null otherwise. */
  private movingSlug: string | null = null;

  /** Adds a rendered cover; on the page being opened, the first visible one of the moving project is the target. */
  add(cover: HTMLElement, slug: () => string): void {
    this.covers.set(cover, slug);
    if (slug() === this.movingSlug && this.isOnFirstScreen(cover)) {
      // The router scrolls up only after the browser has captured this page, so the cover would fly to a wrong place.
      this.document.defaultView?.scrollTo({ top: 0, behavior: 'instant' });
      this.name(cover);
      this.movingSlug = null;
    }
  }

  remove(cover: HTMLElement): void {
    this.covers.delete(cover);
  }

  /** Called by the router as a page change starts, before the browser captures the old page. */
  start({ transition, from, to }: ViewTransitionInfo): void {
    const [fromSlug, toSlug] = [this.slugOf(from), this.slugOf(to)];
    const slug = fromSlug ?? toSlug;
    // Between two project pages the covers show different projects, so there is nothing to carry over.
    if (!slug || (fromSlug && toSlug)) {
      return;
    }
    const source = this.findSource(slug);
    if (!source) {
      return;
    }
    this.name(source);
    this.movingSlug = slug;
    transition.finished.finally(() => this.reset());
  }

  /** The cover in the card or link that was used, or else the first one on screen. */
  private findSource(slug: string): HTMLElement | undefined {
    const candidates = [...this.covers].filter(([, slugOf]) => slugOf() === slug).map(([cover]) => cover);
    const used = this.document.activeElement;
    const scope = used?.closest('article') ?? used;
    return candidates.find((cover) => scope?.contains(cover)) ?? candidates.find((cover) => this.isOnScreen(cover));
  }

  private isOnScreen(cover: HTMLElement): boolean {
    const { top, bottom, width } = cover.getBoundingClientRect();
    return width > 0 && bottom > 0 && top < (this.document.defaultView?.innerHeight ?? 0);
  }

  /** Pages open at the top, whatever the scroll position is while they render. */
  private isOnFirstScreen(cover: HTMLElement): boolean {
    const view = this.document.defaultView;
    const { top, width } = cover.getBoundingClientRect();
    return width > 0 && top + (view?.scrollY ?? 0) < (view?.innerHeight ?? 0);
  }

  private name(cover: HTMLElement): void {
    cover.style.setProperty('view-transition-name', PROJECT_COVER_TRANSITION_NAME);
  }

  private reset(): void {
    this.movingSlug = null;
    for (const cover of this.covers.keys()) {
      cover.style.removeProperty('view-transition-name');
    }
  }

  private slugOf(route: ActivatedRouteSnapshot): string | null {
    let deepest = route;
    while (deepest.firstChild) {
      deepest = deepest.firstChild;
    }
    return deepest.paramMap.get(ROUTE_PATHS.projectSlugParam);
  }
}
