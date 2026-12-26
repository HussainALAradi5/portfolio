/**
 * Calls `onChange` when `element` enters or leaves the screen (or the area `rootMargin` leaves of it).
 * Returns a function that stops watching. Without IntersectionObserver it never calls back.
 */
export const observeVisibility = (
  element: Element,
  onChange: (isVisible: boolean) => void,
  rootMargin = '0px',
): (() => void) => {
  if (typeof IntersectionObserver === 'undefined') {
    return () => undefined;
  }
  const observer = new IntersectionObserver((entries) => onChange(entries.at(-1)!.isIntersecting), { rootMargin });
  observer.observe(element);
  return () => observer.disconnect();
};
