import { useEffect } from "react";
import { useNightMode } from "./night-mode-context";
import { useThemeContext } from "./theme-provider";

/**
 * Wrapper component that applies night mode by forcing dark theme
 * This must be used inside both NightModeProvider and ThemeProvider
 */
export function NightModeWrapper({ children }: { children: React.ReactNode }) {
  const { isNightMode } = useNightMode();
  const { setColorScheme } = useThemeContext();

  useEffect(() => {
    if (isNightMode) {
      setColorScheme("dark");
    }
  }, [isNightMode, setColorScheme]);

  return <>{children}</>;
}
