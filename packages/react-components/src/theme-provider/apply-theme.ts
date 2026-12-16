import { createTheme, globalCss } from '../stitches.config';
import { darkThemeClass } from './dark-class';
import { darkTheme } from './dark-theme';
import type { ColorMode } from './color-mode';
import { resolveTheme, ThemeOverrides } from './merge-themes';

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

const withoutTransitions = (html: HTMLElement, change: () => void) => {
  noTransitionStyles();
  html.classList.add(noTransitionClass);
  change();
  getComputedStyle(html).getPropertyValue('opacity');
  setTimeout(() => html.classList.remove(noTransitionClass), 1);
};

let appliedClass: string | null = null;
let appliedMode: ColorMode | null = null;
let mountedProviders = 0;

const isDevelopment = () => {
  try {
    return process.env.NODE_ENV !== 'production';
  } catch {
    return true;
  }
};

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

  const isFirst = appliedMode === null;
  if (isFirst ? colorMode === 'dark' || className !== null : appliedMode !== colorMode) {
    withoutTransitions(html, change);
  } else {
    change();
  }
  appliedMode = colorMode;
};
