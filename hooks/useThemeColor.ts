/**
 * Returns a color value for the current theme (light/dark).
 * 
 * @param props - Optional light/dark color overrides.
 *   - `props.light`: Color to use in light mode.
 *   - `props.dark`: Color to use in dark mode.
 * @param colorName - A key from the Colors.light/Colors.dark palette.
 * @returns The resolved color string for the current theme.
 * 
 * @example
 * ```ts
 * const textColor = useThemeColor({}, 'text');
 * const brandColor = useThemeColor({ light: '#000', dark: '#fff' }, 'primary');
 * ```
 */
