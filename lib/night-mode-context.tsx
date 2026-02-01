import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const NIGHT_MODE_KEY = "inward_night_mode_enabled";

type NightModeContextValue = {
  isNightMode: boolean;
  setNightMode: (enabled: boolean) => Promise<void>;
  toggleNightMode: () => Promise<void>;
};

const NightModeContext = createContext<NightModeContextValue | null>(null);

export function NightModeProvider({ children }: { children: React.ReactNode }) {
  const [isNightMode, setIsNightModeState] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load night mode preference on mount
  useEffect(() => {
    loadNightModePreference();
  }, []);

  const loadNightModePreference = async () => {
    try {
      const stored = await AsyncStorage.getItem(NIGHT_MODE_KEY);
      if (stored !== null) {
        setIsNightModeState(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load night mode preference:", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const setNightMode = useCallback(async (enabled: boolean) => {
    try {
      setIsNightModeState(enabled);
      await AsyncStorage.setItem(NIGHT_MODE_KEY, JSON.stringify(enabled));
    } catch (error) {
      console.error("Failed to save night mode preference:", error);
      throw error;
    }
  }, []);

  const toggleNightMode = useCallback(async () => {
    await setNightMode(!isNightMode);
  }, [isNightMode, setNightMode]);

  const value = useMemo(
    () => ({
      isNightMode,
      setNightMode,
      toggleNightMode,
    }),
    [isNightMode, setNightMode, toggleNightMode]
  );

  if (!isLoaded) {
    return null;
  }

  return (
    <NightModeContext.Provider value={value}>
      {children}
    </NightModeContext.Provider>
  );
}

export function useNightMode(): NightModeContextValue {
  const ctx = useContext(NightModeContext);
  if (!ctx) {
    throw new Error("useNightMode must be used within NightModeProvider");
  }
  return ctx;
}
