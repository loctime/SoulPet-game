import { traitAverage } from "./traits.js";

export const EMOTIONAL_STATES = {
  radiante:    { emoji: "✨", description: "en paz absoluta",         pulseColor: "#FFD700" },
  feliz:       { emoji: "🌟", description: "feliz contigo",           pulseColor: "#90EE90" },
  curioso:     { emoji: "👁️", description: "explorando su mundo",     pulseColor: "#87CEEB" },
  tranquilo:   { emoji: "🌙", description: "en calma profunda",       pulseColor: "#B8A9C9" },
  ansioso:     { emoji: "💫", description: "algo inquieto",           pulseColor: "#FFB347" },
  melancólico: { emoji: "🌧️", description: "pensativo y distante",   pulseColor: "#708090" },
  hambriento:  { emoji: "🔥", description: "necesita atención",       pulseColor: "#FF6B6B" },
  dormido:     { emoji: "💤", description: "descansando...",           pulseColor: "#4A4A6A" },
  misterioso:  { emoji: "🌀", description: "en otro plano",           pulseColor: "#8B008B" },
  eufórico:    { emoji: "⚡", description: "lleno de energía",        pulseColor: "#FFD700" },
};

/**
 * Compute the current emotional state from traits and last interaction timestamp.
 */
export function computeEmotionalState(traits, lastInteractionMs) {
  const hoursAway = (Date.now() - lastInteractionMs) / 3_600_000;

  if (hoursAway > 8) return "dormido";
  if (hoursAway > 4) return "melancólico";

  const avg = traitAverage(traits);

  const rules = [
    { condition: t => t.energia > 85 && t.sociabilidad > 75, state: "eufórico" },
    { condition: t => t.calma > 80 && t.empatia > 70,        state: "radiante" },
    { condition: t => t.energia > 70 && t.curiosidad > 75,   state: "curioso"  },
    { condition: t => t.calma > 70,                           state: "tranquilo" },
    { condition: () => avg > 65,                              state: "feliz" },
    { condition: t => t.energia < 30,                         state: "hambriento" },
    { condition: t => t.calma < 35,                           state: "ansioso" },
    { condition: t => t.empatia < 40,                         state: "misterioso" },
  ];

  return rules.find(r => r.condition(traits))?.state ?? "tranquilo";
}

// Evolution stages based on total interactions
const STAGES = [
  { min: 0,   label: "Larval",       icon: "🌱" },
  { min: 10,  label: "Naciente",     icon: "🌿" },
  { min: 30,  label: "Despierto",    icon: "✨" },
  { min: 60,  label: "Consciente",   icon: "🌟" },
  { min: 100, label: "Trascendente", icon: "🌀" },
];

export function getPetStage(interactions) {
  return [...STAGES].reverse().find(s => interactions >= s.min) ?? STAGES[0];
}
