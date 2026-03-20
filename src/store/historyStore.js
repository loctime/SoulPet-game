import { create } from "zustand";
import { dbSaveInteraction, dbLoadHistory } from "../db/indexedDB.js";

export const useHistoryStore = create((set, get) => ({
  history: [],

  loadHistory: async () => {
    const history = await dbLoadHistory();
    set({ history });
    return history;
  },

  addEntry: async (entry) => {
    const full = { ...entry, timestamp: entry.timestamp ?? Date.now() };
    set(state => ({ history: [...state.history, full] }));
    await dbSaveInteraction(full);
  },

  getRecent: (n = 15) => {
    return [...get().history].sort((a, b) => b.timestamp - a.timestamp).slice(0, n);
  },
}));
