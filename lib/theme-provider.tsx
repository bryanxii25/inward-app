import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Appearance, View, useColorScheme as useSystemColorScheme } from "react-native";
import { colorScheme as nativewindColorScheme, vars } from "nativewind";

import { SchemeColors, type ColorScheme } from "@/constants/theme";
import { useNightMode } from "./night-mode-context";

type ThemeContextValue = {
  colorScheme: ColorScheme;
  setColorScheme: (scheme: ColorScheme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useSystemColorScheme() ?? "light";
  const [colorScheme, setColorSchemeState] = useState<ColorScheme>(systemScheme);
  const { isNightMode } = useNightMode();

  const applyScheme = useCallback((scheme: ColorScheme) => {
    nativewindColorScheme.set(scheme);
    Appearance.setColorScheme?.(scheme);
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      root.dataset.theme = scheme;
      root.classList.toggle("dark", scheme === "dark");
      const palette = SchemeColors[scheme];
      Object.entries(palette).forEach(([token, value]) => {
        root.style.setProperty(`--color-${token}`, value);
      });
    }
  }, []);

  const setColorScheme = useCallback((scheme: ColorScheme) => {
    setColorSchemeState(scheme);
    applyScheme(scheme);
  }, [applyScheme]);

  useEffect(() => {
    // Apply night mode by forcing dark scheme when night mode is enabled
    const scheme = isNightMode ? "dark" : colorScheme;
    applyScheme(scheme);
  }, [applyScheme, colorScheme, isNightMode]);

  const themeVariables = useMemo(
    () => {
      const scheme = isNightMode ? "dark" : colorScheme;
      return vars({
        "color-primary": SchemeColors[scheme].primary,
        "color-background": SchemeColors[scheme].background,
        "color-surface": SchemeColors[scheme].surface,
        "color-foreground": SchemeColors[scheme].foreground,
        "color-muted": SchemeColors[scheme].muted,
        "color-border": SchemeColors[scheme].border,
        "color-success": SchemeColors[scheme].success,
        "color-warning": SchemeColors[scheme].warning,
        "color-error": SchemeColors[scheme].error,
      });
    },
    [colorScheme, isNightMode],
  );

  const value = useMemo(
    () => ({
      colorScheme,
      setColorScheme,
    }),
    [colorScheme, setColorScheme],
  );


  return (
    <ThemeContext.Provider value={value}>
      <View style={[{ flex: 1 }, themeVariables]}>{children}</View>
    </ThemeContext.Provider>
  );
}

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeContext must be used within ThemeProvider");
  }
  return ctx;
}
