import { defaultTheme } from '../stitches.config';
import type { Brand } from './create-brand';
import type { ColorMode } from './color-mode';

type DefaultTheme = typeof defaultTheme;

/** A token of the theme, such as theme.colors.accent500. It is written as its CSS variable. */
type ThemeToken = { token: string | number; scale: string; toString: () => string };

type SingleValue = string | number | ThemeToken;

/**
 * A value for both modes, or one value for light and one for dark.
 *
 * A single value for a semantic token that is the same as its light default changes nothing,
 * so the token keeps its dark value in dark mode. To use one value in both modes, give it for both:
 * { light: '$white900', dark: '$white900' }.
 */
export type ThemeValue = SingleValue | { light: SingleValue; dark: SingleValue };

/** Only an object with a light or a dark key is a value per mode; a token object is a single value. */
const isPerMode = (value: unknown): value is { light?: SingleValue; dark?: SingleValue } => (
  typeof value === 'object' && value !== null && ('light' in value || 'dark' in value)
);

// a token object is written as its CSS variable, as before
const toCss = (value: SingleValue) => (typeof value === 'object' ? String(value) : value);

/**
 * The values an app changes from the default theme.
 * Token names from the default theme are suggested, and an app can add its own names to any scale.
 */
export type ThemeOverrides = {
  [Scale in keyof DefaultTheme]?: {
    [Token in keyof DefaultTheme[Scale]]?: ThemeValue | null;
  } & {
    [customToken: string]: ThemeValue | null | undefined;
  };
};

const defaults = defaultTheme as Record<string, Record<string, unknown>>;

/**
 * Builds what an app changes from the default theme: the brand, then its own theme, which wins.
 *
 * A value that is the same as the default is left out, so passing the whole default theme
 * changes nothing. It is kept where it puts back a default that the brand changed.
 */
export const mergeThemes = (theme: ThemeOverrides, brand?: Brand): ThemeOverrides => {
  const merged: Record<string, Record<string, ThemeValue>> = {};

  const add = (scale: string, tokens: object = {}) => {
    Object.entries(tokens).forEach(([token, value]) => {
      // null and undefined change nothing, as with the old provider
      if (value == null) return;
      const isDefault = String(defaults[scale]?.[token]) === String(value);
      if (isDefault && merged[scale]?.[token] === undefined) return;
      merged[scale] = { ...merged[scale], [token]: value };
    });
  };

  add('colors', brand?.colors);
  Object.entries(theme ?? {}).forEach(([scale, tokens]) => add(scale, tokens));
  return merged;
};

type ResolvedTheme = Record<string, Record<string, string | number>>;

/** Picks the value for one mode wherever a token has a light and a dark value. */
export const resolveTheme = (theme: ThemeOverrides, colorMode: ColorMode): ResolvedTheme => {
  const resolved: ResolvedTheme = {};
  Object.entries(theme).forEach(([scale, tokens]) => {
    resolved[scale] = {};
    Object.entries(tokens ?? {}).forEach(([token, value]) => {
      if (value == null) return;
      // a value given for one mode only is used in both
      const picked = isPerMode(value) ? value[colorMode] ?? value.light ?? value.dark : value;
      if (picked != null) resolved[scale][token] = toCss(picked);
    });
  });
  return resolved;
};
