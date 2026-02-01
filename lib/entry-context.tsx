import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type EntryType = "text" | "voice" | "video";

export type MoodType = 'happy' | 'calm' | 'thoughtful' | 'grateful' | 'inspired' | 'reflective' | 'peaceful';

export interface JournalEntry {
  id: string;
  type: EntryType;
  title?: string;
  content?: string; // For text entries
  mediaUri?: string; // For voice/video entries
  mediaType?: "audio" | "video"; // Specifies the media type
  mood?: MoodType; // User's mood when creating the entry
  createdAt: number; // Timestamp in milliseconds
  updatedAt: number;
}

interface EntryContextType {
  entries: JournalEntry[];
  loading: boolean;
  addEntry: (entry: Omit<JournalEntry, "id" | "createdAt" | "updatedAt">) => Promise<void>;
  updateEntry: (id: string, updates: Partial<JournalEntry>) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
  getEntry: (id: string) => JournalEntry | undefined;
  getTodayEntry: () => JournalEntry | undefined;
  getEntriesForWeek: () => JournalEntry[];
}

const EntryContext = createContext<EntryContextType | undefined>(undefined);

const STORAGE_KEY = "inward_entries";

export function EntryProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Load entries from AsyncStorage on mount
  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      setLoading(true);
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setEntries(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load entries:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveEntries = async (newEntries: JournalEntry[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEntries));
      setEntries(newEntries);
    } catch (error) {
      console.error("Failed to save entries:", error);
      throw error;
    }
  };

  const addEntry = useCallback(
    async (entry: Omit<JournalEntry, "id" | "createdAt" | "updatedAt">) => {
      const newEntry: JournalEntry = {
        ...entry,
        id: Date.now().toString(),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      const updated = [newEntry, ...entries];
      await saveEntries(updated);
    },
    [entries]
  );

  const updateEntry = useCallback(
    async (id: string, updates: Partial<JournalEntry>) => {
      const updated = entries.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              ...updates,
              updatedAt: Date.now(),
            }
          : entry
      );
      await saveEntries(updated);
    },
    [entries]
  );

  const deleteEntry = useCallback(
    async (id: string) => {
      const updated = entries.filter((entry) => entry.id !== id);
      await saveEntries(updated);
    },
    [entries]
  );

  const getEntry = useCallback(
    (id: string) => {
      return entries.find((entry) => entry.id === id);
    },
    [entries]
  );

  const getTodayEntry = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTime = today.getTime();

    return entries.find((entry) => {
      const entryDate = new Date(entry.createdAt);
      entryDate.setHours(0, 0, 0, 0);
      return entryDate.getTime() === todayTime;
    });
  }, [entries]);

  const getEntriesForWeek = useCallback(() => {
    const now = Date.now();
    const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
    return entries.filter((entry) => entry.createdAt >= weekAgo);
  }, [entries]);

  const value: EntryContextType = {
    entries,
    loading,
    addEntry,
    updateEntry,
    deleteEntry,
    getEntry,
    getTodayEntry,
    getEntriesForWeek,
  };

  return <EntryContext.Provider value={value}>{children}</EntryContext.Provider>;
}

export function useEntries() {
  const context = useContext(EntryContext);
  if (!context) {
    throw new Error("useEntries must be used within an EntryProvider");
  }
  return context;
}
