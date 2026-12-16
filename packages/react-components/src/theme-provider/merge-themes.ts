import { defaultTheme } from '../stitches.config';
import type { Brand } from './create-brand';
import type { ColorMode } from './color-mode';

type DefaultTheme = typeof defaultTheme;

type ThemeToken = { token: string | number; scale: string; toString: () => string };

type SingleValue = string | number | ThemeToken;

export type ThemeValue = SingleValue | { light: SingleValue; dark: SingleValue };

const isPerMode = (value: unknown): value is { light?: SingleValue; dark?: SingleValue } => (
  typeof value === 'object' && value !== null && ('light' in value || 'dark' in value)
);

const toCss = (value: SingleValue) => (typeof value === 'object' ? String(value) : value);

export type ThemeOverrides = {
  [Scale in keyof DefaultTheme]?: {
    [Token in keyof DefaultTheme[Scale]]?: ThemeValue | null;
  } & {
    [customToken: string]: ThemeValue | null | undefined;
  };
};

const defaults = defaultTheme as Record<string, Record<string, unknown>>;

export const mergeThemes = (theme: ThemeOverrides, brand?: Brand): ThemeOverrides => {
  const merged: Record<string, Record<string, ThemeValue>> = {};

  const add = (scale: string, tokens: object = {}) => {
    Object.entries(tokens).forEach(([token, value]) => {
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

export const resolveTheme = (theme: ThemeOverrides, colorMode: ColorMode): ResolvedTheme => {
  const resolved: ResolvedTheme = {};
  Object.entries(theme).forEach(([scale, tokens]) => {
    resolved[scale] = {};
    Object.entries(tokens ?? {}).forEach(([token, value]) => {
      if (value == null) return;
      const picked = isPerMode(value) ? value[colorMode] ?? value.light ?? value.dark : value;
      if (picked != null) resolved[scale][token] = toCss(picked);
    });
  });
  return resolved;
};
