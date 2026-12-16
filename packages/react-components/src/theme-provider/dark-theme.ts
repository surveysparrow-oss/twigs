import { createTheme } from '../stitches.config';
import { darkSemanticColors } from '../tokens';
import { darkThemeClass } from './dark-class';

export const darkTheme = createTheme(darkThemeClass, { colors: darkSemanticColors });
