import {
  createContext, useCallback, useContext, useMemo, useRef, useSyncExternalStore
} from 'react';

/** The colour mode that is applied. */
export type ColorMode = 'light' | 'dark';

/** What an app can ask for. 'system' follows the device setting. */
export type ThemeMode = ColorMode | 'system';

export type ColorModeValue = {
  /** The mode that is applied, 'light' or 'dark'. With 'system' it is the device setting. */
  colorMode: ColorMode;
  /** The mode that was asked for, which can be 'system'. */
  mode: ThemeMode;
  /** Asks the app for a mode, through ThemeProvider's onModeChange. */
  setColorMode: (mode: ThemeMode) => void;
  /** Asks the app to switch between light and dark. */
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
  // Safari before 14 only has the older listener methods
  media.addListener(onChange);
  return () => media.removeListener(onChange);
};

// the device setting is only read for 'system', so other modes do not listen to it
const noSubscription = () => () => {};

const systemIsDark = () => !!window.matchMedia?.(darkQuery)?.matches;

// the device setting is not known on the server, so it renders light
const serverIsDark = () => false;

/** Turns the mode an app asked for into the mode to apply. */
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

/**
 * Works out the colour mode of a ThemeProvider. The app holds the mode and passes it in;
 * setColorMode and toggleColorMode ask the app for a change through onModeChange.
 */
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

/**
 * Returns the colour mode and the functions to ask for a change.
 *
 * const { colorMode, setColorMode, toggleColorMode } = useColorMode();
 */
export const useColorMode = () => useContext(ColorModeContext);

/**
 * Returns the first value in light mode and the second in dark mode.
 *
 * const logo = useColorModeValue(lightLogo, darkLogo);
 */
export const useColorModeValue = <Light, Dark>(light: Light, dark: Dark) => (
  useContext(ColorModeContext).colorMode === 'dark' ? dark : light
);
