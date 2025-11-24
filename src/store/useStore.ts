import { Note } from "../types";
import { create } from "zustand";
import * as DB from "../db/database";
interface AppState {
  notes: Note[];
  darkMode: boolean;
  fontSize: number;
  isLoading: boolean;

  // Actions
  loadInitialData: () => Promise<void>;
  fetchNotes: () => Promise<void>;
  addNewNote: (title: string, content: string) => Promise<void>;
  modifyNote: (id: number, title: string, content: string) => Promise<void>;
  removeNote: (id: number) => Promise<void>;
  setDarkMode: (isDark: boolean) => Promise<void>;
  setFontSize: (size: number) => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  notes: [],
  darkMode: false,
  fontSize: 16,
  isLoading: true,

  loadInitialData: async () => {
    await DB.initDB();
    const settings = await DB.getSettings();
    const notes = await DB.getNotes();
    set({
      darkMode: settings.darkMode,
      fontSize: settings.fontSize,
      notes,
      isLoading: false,
    });
  },

  fetchNotes: async () => {
    const notes = await DB.getNotes();
    set({ notes });
  },

  addNewNote: async (title, content) => {
    await DB.addNote(title, content);
    await get().fetchNotes();
  },

  modifyNote: async (id, title, content) => {
    await DB.updateNote(id, title, content);
    await get().fetchNotes();
  },

  removeNote: async (id) => {
    await DB.deleteNote(id);
    await get().fetchNotes();
  },

  setDarkMode: async (isDark) => {
    set({ darkMode: isDark }); 
    await DB.saveSettings(isDark, get().fontSize);
  },

  setFontSize: async (size) => {
    set({ fontSize: size }); 
    await DB.saveSettings(get().darkMode, size);
  },
}));
