import type { ThemeMode } from '../hooks/useTheme';

const SCREENSHOTS_BASE = `${import.meta.env.BASE_URL}screenshots/`;

export function getThemeScreenshotUrl(file: string, theme: ThemeMode): string {
  return `${SCREENSHOTS_BASE}${theme}/${file}`;
}
