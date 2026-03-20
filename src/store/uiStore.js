import { create } from "zustand";

export const useUIStore = create((set) => ({
  screen: "loading",      // "loading" | "creation" | "pet"
  showStats: false,
  traitsExpanded: false,
  currentEvent: null,

  setScreen: (screen) => set({ screen }),
  setShowStats: (v) => set({ showStats: v }),
  setTraitsExpanded: (v) => set({ traitsExpanded: v }),
  setCurrentEvent: (text) => set({ currentEvent: text }),
  clearEvent: () => set({ currentEvent: null }),
}));
