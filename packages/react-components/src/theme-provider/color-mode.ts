import {
  createContext, useCallback, useContext, useMemo, useRef, useSyncExternalStore
} from 'react';

export type ColorMode = 'light' | 'dark';

export type ThemeMode = ColorMode | 'system';

export type ColorModeValue = {
  colorMode: ColorMode;
  mode: ThemeMode;
  setColorMode: (mode: ThemeMode) => void;
  toggleColorMode: () => void;
};

const darkQuery = '(prefers-color-scheme: dark)';

const subscribeToSystem = (onChange: () => void) => {
  const media = window.matchMedia?.(darkQuery);
  if (!media) return () => {};
  if (media.addEventListener) {
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }
  media.addListener(onChange);
  return () => media.removeListener(onChange);
};

const noSubscription = () => () => {};

const systemIsDark = () => !!window.matchMedia?.(darkQuery)?.matches;

const serverIsDark = () => false;

export const useResolvedColorMode = (mode: ThemeMode): ColorMode => {
  const followsSystem = mode === 'system';
  const systemDark = useSyncExternalStore(
    followsSystem ? subscribeToSystem : noSubscription,
    followsSystem ? systemIsDark : serverIsDark,
    serverIsDark
  );
  if (followsSystem) return systemDark ? 'dark' : 'light';
  return mode;
};

const outsideProvider: ColorModeValue = {
  colorMode: 'light',
  mode: 'light',
  setColorMode: () => {},
  toggleColorMode: () => {}
};

export const ColorModeContext = createContext<ColorModeValue>(outsideProvider);

export const useColorModeState = (mode: ThemeMode, onModeChange?: (next: ThemeMode) => void): ColorModeValue => {
  const colorMode = useResolvedColorMode(mode);

  const onModeChangeRef = useRef(onModeChange);
  onModeChangeRef.current = onModeChange;

  const setColorMode = useCallback((next: ThemeMode) => onModeChangeRef.current?.(next), []);
  const toggleColorMode = useCallback(
    () => setColorMode(colorMode === 'dark' ? 'light' : 'dark'),
    [setColorMode, colorMode]
  );

  return useMemo(() => ({
    colorMode, mode, setColorMode, toggleColorMode
  }), [colorMode, mode, setColorMode, toggleColorMode]);
};

export const useColorMode = () => useContext(ColorModeContext);

export const useColorModeValue = <Light, Dark>(light: Light, dark: Dark) => (
  useContext(ColorModeContext).colorMode === 'dark' ? dark : light
);
