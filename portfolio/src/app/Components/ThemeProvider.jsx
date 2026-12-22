'use client';

export function ThemeProvider({ children }) {
  return <>{children}</>;
}

export function useTheme() {
  return { theme: 'dark', resolvedTheme: 'dark', toggleTheme: () => {}, mounted: true };
}
