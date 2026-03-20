export const RANDOM_EVENTS = [
  { id: "dream",         text: "Ha tenido un sueño extraño...",          resonantTrait: "curiosidad",   delta: 3,  weight: 10 },
  { id: "memory",        text: "Recuerda algo de antes...",              resonantTrait: "empatia",      delta: 2,  weight: 8  },
  { id: "energy_surge",  text: "Una ola de energía lo invade",           resonantTrait: "energia",      delta: 5,  weight: 7  },
  { id: "melancholy",    text: "Una sombra pasó por su mente",           resonantTrait: "calma",        delta: -3, weight: 6  },
  { id: "insight",       text: "Tuvo una pequeña revelación",            resonantTrait: "curiosidad",   delta: 4,  weight: 9  },
  { id: "loneliness",    text: "Siente que el tiempo pasa...",           resonantTrait: "sociabilidad", delta: -2, weight: 5  },
  { id: "gratitude",     text: "Siente gratitud sin saber por qué",      resonantTrait: "empatia",      delta: 3,  weight: 8  },
  { id: "restlessness",  text: "Algo lo llama desde lejos",              resonantTrait: "energia",      delta: 2,  weight: 7  },
  { id: "calm_wave",     text: "Una calma inesperada lo envuelve",       resonantTrait: "calma",        delta: 4,  weight: 6  },
  { id: "wonder",        text: "Algo en el vacío le habló",              resonantTrait: "curiosidad",   delta: 3,  weight: 7  },
];

/**
 * Get a weighted random event.
 * Weights are amplified by the pet's relevant trait (higher trait = more likely to resonate).
 */
export function getWeightedEvent(traits) {
  const adjusted = RANDOM_EVENTS.map(e => ({
    ...e,
    adjustedWeight: e.weight * (1 + (traits[e.resonantTrait] ?? 50) / 100),
  }));

  const total = adjusted.reduce((sum, e) => sum + e.adjustedWeight, 0);
  let rand = Math.random() * total;

  for (const event of adjusted) {
    rand -= event.adjustedWeight;
    if (rand <= 0) return event;
  }

  return adjusted[adjusted.length - 1];
}
