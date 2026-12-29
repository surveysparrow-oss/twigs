import React, { useEffect, useLayoutEffect, useMemo } from 'react';
import { globalStyles } from '../stitches.config';
import { mergeThemes, ThemeOverrides } from './merge-themes';
import { applyTheme, registerProvider, themeClass } from './apply-theme';
import { ColorModeContext, ThemeMode, useColorModeState } from './color-mode';
import { useSameContent } from './use-same-content';
import type { Brand } from './create-brand';

export type { ThemeMode, ThemeOverrides };

const noOverrides: ThemeOverrides = {};

export const ThemeContext = React.createContext<string | null>(null);

const useBeforePaintEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export type ThemeProviderProps = {
  /** Values to change from the default theme. Use `{ light, dark }` to differ by mode. */
  theme?: ThemeOverrides;
  /** 'light' (default), 'dark' or 'system'. */
  mode?: ThemeMode;
  /** Called when useColorMode asks for a new mode. */
  onModeChange?: (mode: ThemeMode) => void;
  /** A brand from createBrand. Defaults to Teal. */
  brand?: Brand;
  children: React.ReactNode;
};

export const ThemeProvider = ({
  theme = noOverrides, mode = 'light', onModeChange, brand, children
}: ThemeProviderProps) => {
  const colorModeValue = useColorModeState(mode, onModeChange);
  const { colorMode } = colorModeValue;

  const ownTheme = useSameContent(theme);
  const ownBrand = useSameContent(brand);
  const mergedTheme = useMemo(() => mergeThemes(ownTheme, ownBrand), [ownTheme, ownBrand]);

  const themeClassName = useMemo(() => themeClass(mergedTheme, colorMode), [mergedTheme, colorMode]);

  useBeforePaintEffect(registerProvider, []);

  useBeforePaintEffect(() => {
    applyTheme(themeClassName, colorMode);
  }, [themeClassName, colorMode]);

  useBeforePaintEffect(() => {
    globalStyles();
  }, []);

  if (!children) {
    return null;
  }

  return (
    <ThemeContext.Provider value={themeClassName}>
      <ColorModeContext.Provider value={colorModeValue}>
        {children}
      </ColorModeContext.Provider>
    </ThemeContext.Provider>
  );
};
