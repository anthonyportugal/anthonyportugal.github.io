import { durationMs } from './duration';

export const RELIT_ATTR = 'data-relit';
export const VISIT_THEME_KEY = 'sanctuary-visit-theme';
const PROCESSION_FALLBACK_MS = 900;

export type VisitTheme = {
  flavor?: string | undefined;
  accent?: string | undefined;
  glazing?: string | undefined;
};

let shifting: number | undefined;

function processionMs(): number {
  return durationMs(
    getComputedStyle(document.documentElement).getPropertyValue('--san-duration-procession'),
    PROCESSION_FALLBACK_MS
  );
}

/** Persists the visitor's chosen Sanctuary light axes for the current browser tab visit. */
export function persistVisitTheme(): void {
  const root = document.documentElement;
  const payload: VisitTheme = {
    flavor: root.dataset.sanFlavor,
    accent: root.dataset.sanAccent,
    glazing: root.dataset.sanGlazing,
  };
  try {
    sessionStorage.setItem(VISIT_THEME_KEY, JSON.stringify(payload));
  } catch {
    // Ignore restricted sessionStorage.
  }
}

/** Applies a Sanctuary theme axis change with the procession transition and marks the page relit. */
export function shiftSanctuaryLight(change: (root: HTMLElement) => void): void {
  const root = document.documentElement;
  window.clearTimeout(shifting);
  root.setAttribute(RELIT_ATTR, '');
  root.classList.add('is-shifting');
  change(root);
  persistVisitTheme();
  shifting = window.setTimeout(() => root.classList.remove('is-shifting'), processionMs());
}

/** Activates non-button interactive elements (such as SVG shapes) on click, Enter, and Space. */
export function onActivate(element: Element, action: () => void): void {
  element.addEventListener('click', action);
  element.addEventListener('keydown', (event) => {
    const key = (event as KeyboardEvent).key;
    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      action();
    }
  });
}
