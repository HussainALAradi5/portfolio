import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, ViewTransitionInfo, convertToParamMap } from '@angular/router';
import { ROUTE_PATHS } from '../../../constants/routes/route-paths.constants';
import { PROJECT_COVER_TRANSITION_NAME } from '../../../constants/ui/motion.constants';
import { ProjectCoverTransitionService } from './project-cover-transition.service';

describe('ProjectCoverTransitionService', () => {
  let service: ProjectCoverTransitionService;
  let finish: () => void;

  beforeEach(() => {
    service = TestBed.inject(ProjectCoverTransitionService);
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  const addCover = (slug: string): HTMLElement => {
    const card = document.createElement('article');
    const cover = document.createElement('a');
    cover.href = '#';
    vi.spyOn(cover, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 50));
    card.append(cover);
    document.body.append(card);
    service.add(cover, () => slug);
    return cover;
  };

  const route = (slug?: string) =>
    ({
      firstChild: null,
      paramMap: convertToParamMap(slug ? { [ROUTE_PATHS.projectSlugParam]: slug } : {}),
    }) as unknown as ActivatedRouteSnapshot;

  const navigate = (from?: string, to?: string): void => {
    const finished = new Promise<void>((resolve) => (finish = resolve));
    service.start({ transition: { finished }, from: route(from), to: route(to) } as unknown as ViewTransitionInfo);
  };

  const isNamed = (cover: HTMLElement) =>
    cover.style.getPropertyValue('view-transition-name') === PROJECT_COVER_TRANSITION_NAME;

  it('names only the cover that was used and its counterpart, until the change is over', async () => {
    const [other, used] = [addCover('copyhare'), addCover('copyhare')];
    used.focus();
    navigate(undefined, 'copyhare');
    const target = addCover('copyhare');
    expect([other, used, target].map(isNamed)).toEqual([false, true, true]);

    finish();
    await vi.waitFor(() => expect([used, target].some(isNamed)).toBe(false));
  });

  it('names nothing between two project pages', () => {
    const cover = addCover('copyhare');
    navigate('copyhare', 'e-clinic');
    expect(isNamed(cover)).toBe(false);
  });
});
