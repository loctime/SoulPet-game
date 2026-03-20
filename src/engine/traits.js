export const TRAIT_KEYS = ["energia", "curiosidad", "sociabilidad", "calma", "empatia", "resiliencia"];

// Decay per minute of inactivity
export const TRAIT_DECAY_RATES = {
  energia: 0.5,
  curiosidad: 0.1,
  sociabilidad: 0.2,
  calma: 0.05,
  empatia: 0.08,
  resiliencia: 0.02,
};

// Effect of each action on each trait
export const INTERACTION_EFFECTS = {
  tap: {
    energia: 3,
    sociabilidad: 2,
  },
  hold: {
    calma: 4,
    empatia: 3,
    energia: -1,
  },
  feed: {
    energia: 10,
    calma: 2,
    resiliencia: 1,
  },
  play: {
    energia: 8,
    curiosidad: 5,
    calma: -3,
  },
  meditate: {
    calma: 6,
    empatia: 4,
    energia: -2,
  },
  ignore: {
    sociabilidad: -3,
    energia: -2,
  },
};

export function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Apply an interaction to the current traits.
 * responseTimeMs influences the multiplier:
 *   < 1000ms → impulsive ×1.5
 *   1000–5000ms → normal ×1.0
 *   > 5000ms → slow ×0.6
 */
export function applyInteraction(traits, action, responseTimeMs = 3000) {
  const effects = INTERACTION_EFFECTS[action] || {};
  const speed = responseTimeMs < 1000 ? 1.5 : responseTimeMs < 5000 ? 1.0 : 0.6;

  const next = { ...traits };
  for (const key of TRAIT_KEYS) {
    const delta = (effects[key] || 0) * speed;
    next[key] = clamp(next[key] + delta);
  }
  return next;
}

/**
 * Apply natural decay based on minutes since last interaction.
 */
export function applyDecay(traits, minutesInactive) {
  const next = { ...traits };
  for (const key of TRAIT_KEYS) {
    const decay = (TRAIT_DECAY_RATES[key] || 0) * minutesInactive;
    next[key] = clamp(next[key] - decay);
  }
  return next;
}

export function traitAverage(traits) {
  const vals = TRAIT_KEYS.map(k => traits[k]);
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}
