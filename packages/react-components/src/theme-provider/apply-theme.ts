import { createTheme, globalCss } from '../stitches.config';
import { darkThemeClass } from './dark-class';
import { darkTheme } from './dark-theme';
import type { ColorMode } from './color-mode';
import { resolveTheme, ThemeOverrides } from './merge-themes';

/**
 * Writes the rule for the values an app changed and returns its class, or null when nothing is changed.
 *
 * In dark mode the dark class is on <html> as well. Where both set a token the later rule wins,
 * so the values get their own class for dark mode, first written after the dark rule.
 */
export const themeClass = (overrides: ThemeOverrides, colorMode: ColorMode) => {
  const resolved = resolveTheme(overrides, colorMode);
  if (!Object.values(resolved).some((tokens) => Object.keys(tokens).length > 0)) return null;

  const values = resolved as Parameters<typeof createTheme>[0];
  const theme = createTheme(values);
  if (colorMode !== 'dark') return theme.className;
  return createTheme(`${theme.selector.slice(1)}-on-${darkTheme.className}`, values).className;
};

const noTransitionClass = 'twigs-no-transition';
const noTransitionStyles = globalCss({
  [`.${noTransitionClass}, .${noTransitionClass} *, .${noTransitionClass} *::before, .${noTransitionClass} *::after`]: {
    transition: 'none !important'
  }
});

/**
 * Turns transitions off while the mode changes, so the whole page changes colour at once.
 * Without it, components that have a transition for hover fade to the new colours after the rest of the page.
 */
const withoutTransitions = (html: HTMLElement, change: () => void) => {
  noTransitionStyles();
  html.classList.add(noTransitionClass);
  change();
  // reading a style makes the browser apply the new colours now, while transitions are still off
  getComputedStyle(html).getPropertyValue('opacity');
  setTimeout(() => html.classList.remove(noTransitionClass), 1);
};

let appliedClass: string | null = null;
let appliedMode: ColorMode | null = null;
let mountedProviders = 0;

// bundlers replace process.env.NODE_ENV in the app's build; without a bundler there is no process
const isDevelopment = () => {
  try {
    return process.env.NODE_ENV !== 'production';
  } catch {
    return true;
  }
};

/**
 * Counts the ThemeProviders on the page and returns the function to call when one goes away.
 * The classes stay on <html> until the last one goes, so a second provider going away
 * does not take the theme of the first with it.
 */
export const registerProvider = () => {
  mountedProviders += 1;
  if (mountedProviders > 1 && isDevelopment()) {
    // eslint-disable-next-line no-console
    console.warn(
      'Twigs: more than one ThemeProvider is mounted. They share the classes on <html>, '
      + 'so the last one to apply its theme and mode replaces the others. Use one ThemeProvider per app.'
    );
  }

  return () => {
    mountedProviders -= 1;
    if (mountedProviders > 0) return;
    const html = document.documentElement;
    html.classList.remove(darkThemeClass);
    if (appliedClass) html.classList.remove(appliedClass);
    appliedClass = null;
    appliedMode = null;
  };
};

/** Puts the mode on <html>, together with the class from themeClass that holds the values an app changed. */
export const applyTheme = (className: string | null, colorMode: ColorMode) => {
  const html = document.documentElement;
  const change = () => {
    if (colorMode === 'dark') {
      html.classList.add(darkTheme.className);
    } else {
      html.classList.remove(darkThemeClass);
    }

    if (className === appliedClass) return;
    if (appliedClass) html.classList.remove(appliedClass);
    if (className) html.classList.add(className);
    appliedClass = className;
  };

  // the first time, components may already have their light colours (one that measures itself while
  // mounting makes the browser work them out), so a first dark mode or app colours are held still too
  const isFirst = appliedMode === null;
  if (isFirst ? colorMode === 'dark' || className !== null : appliedMode !== colorMode) {
    withoutTransitions(html, change);
  } else {
    change();
  }
  appliedMode = colorMode;
};
