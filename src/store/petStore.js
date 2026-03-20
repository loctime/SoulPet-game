import { create } from "zustand";
import { dbSavePet, dbLoadPet } from "../db/indexedDB.js";
import { applyInteraction, applyDecay } from "../engine/traits.js";
import { computeEmotionalState } from "../engine/evolution.js";
import { getZodiac } from "../engine/zodiac.js";

let saveTimer = null;

function scheduleSave(pet) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => dbSavePet(pet), 2000);
}

export const usePetStore = create((set, get) => ({
  pet: null,

  loadPet: async () => {
    const saved = await dbLoadPet();
    if (saved) {
      // Apply decay for time away
      const minutesAway = (Date.now() - saved.lastInteraction) / 60_000;
      const decayedTraits = applyDecay(saved.traits, minutesAway);
      const emotionalState = computeEmotionalState(decayedTraits, saved.lastInteraction);
      const updated = { ...saved, traits: decayedTraits, emotionalState };
      set({ pet: updated });
      scheduleSave(updated);
    }
    return saved;
  },

  createPet: async ({ name, zodiacName }) => {
    const zodiac = getZodiac(zodiacName);
    const newPet = {
      id: "main",
      name,
      zodiacName: zodiac.name,
      zodiacSymbol: zodiac.symbol,
      zodiacColor: zodiac.color,
      archetype: zodiac.archetype,
      traits: { ...zodiac.baseTraits },
      emotionalState: "curioso",
      interactions: 0,
      lastInteraction: Date.now(),
      birthDate: Date.now(),
      generation: 1,
    };
    set({ pet: newPet });
    await dbSavePet(newPet);
    return newPet;
  },

  interact: (action, responseTimeMs) => {
    const { pet } = get();
    if (!pet) return;

    const newTraits = applyInteraction(pet.traits, action, responseTimeMs);
    const emotionalState = computeEmotionalState(newTraits, Date.now());
    const updated = {
      ...pet,
      traits: newTraits,
      emotionalState,
      interactions: pet.interactions + 1,
      lastInteraction: Date.now(),
    };
    set({ pet: updated });
    scheduleSave(updated);
    return updated;
  },

  applyRandomEvent: (event) => {
    const { pet } = get();
    if (!pet) return;
    const newTraits = { ...pet.traits };
    newTraits[event.resonantTrait] = Math.max(0, Math.min(100, newTraits[event.resonantTrait] + event.delta));
    const emotionalState = computeEmotionalState(newTraits, pet.lastInteraction);
    const updated = { ...pet, traits: newTraits, emotionalState };
    set({ pet: updated });
    scheduleSave(updated);
  },

  tickDecay: () => {
    const { pet } = get();
    if (!pet) return;
    const newTraits = applyDecay(pet.traits, 1); // 1 minute tick
    const emotionalState = computeEmotionalState(newTraits, pet.lastInteraction);
    const updated = { ...pet, traits: newTraits, emotionalState };
    set({ pet: updated });
    scheduleSave(updated);
  },

  resetCycle: async () => {
    const { pet } = get();
    if (!pet) return;
    const zodiac = getZodiac(pet.zodiacName);
    const reset = {
      ...pet,
      traits: { ...zodiac.baseTraits },
      emotionalState: "curioso",
      interactions: 0,
      lastInteraction: Date.now(),
      birthDate: Date.now(),
      generation: (pet.generation || 1) + 1,
    };
    set({ pet: reset });
    await dbSavePet(reset);
  },
}));
