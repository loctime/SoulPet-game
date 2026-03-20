const ACTION_PROFILES = {
  tap:      { label: "Activo",         description: "Tú accionas rápido" },
  hold:     { label: "Contemplativo",  description: "Tú pausas y sientes" },
  feed:     { label: "Cuidador",       description: "Tú nutres primero" },
  play:     { label: "Lúdico",         description: "Tú buscas la alegría" },
  meditate: { label: "Místico",        description: "Tú buscas la calma" },
  ignore:   { label: "Distante",       description: "Tú te separas a veces" },
};

const SHADOW_NOTES = {
  ignore:   "Evitas el silencio. La quietud te incomoda.",
  meditate: "Evitas parar. El movimiento es tu escudo.",
  hold:     "Evitas la ternura sostenida. El contacto profundo te cuesta.",
  play:     "Evitas lo lúdico. Te tomas a ti mismo muy en serio.",
  feed:     "Evitas nutrir. Olvidas las necesidades básicas.",
  tap:      "Evitas la acción directa. Prefieres la distancia.",
};

function computeFrequency(actions) {
  return actions.reduce((acc, a) => {
    acc[a] = (acc[a] || 0) + 1;
    return acc;
  }, {});
}

function maxKey(obj) {
  return Object.entries(obj).sort((a, b) => b[1] - a[1])[0]?.[0];
}
function minKey(obj) {
  const allActions = Object.keys(ACTION_PROFILES);
  // find least used among all known actions
  const withZero = allActions.reduce((acc, k) => ({ ...acc, [k]: obj[k] || 0 }), {});
  return Object.entries(withZero).sort((a, b) => a[1] - b[1])[0]?.[0];
}

function classifyResponseTime(avgMs) {
  if (avgMs < 1500) return "Impulsivo";
  if (avgMs < 5000) return "Reflexivo";
  return "Paciente";
}

function classifyConsistency(count) {
  if (count >= 20) return "Alta";
  if (count >= 10) return "Media";
  return "Emergente";
}

/**
 * Derive the human psychological profile from interaction history.
 * Returns null if there are fewer than 5 interactions.
 */
export function deriveHumanProfile(history) {
  if (!history || history.length < 5) return null;

  const actions = history.map(h => h.action);
  const freq = computeFrequency(actions);
  const dominant = maxKey(freq);
  const avoided = minKey(freq);

  const responseTimes = history.map(h => h.responseTime).filter(Boolean);
  const avgResponse = responseTimes.length
    ? responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length
    : 3000;

  const profile = ACTION_PROFILES[dominant] || { label: "Desconocido", description: "Tu esencia emerge" };

  return {
    dominantStyle:      profile.label,
    description:        profile.description,
    responseTendency:   classifyResponseTime(avgResponse),
    consistency:        classifyConsistency(history.length),
    totalInteractions:  history.length,
    shadowNote:         SHADOW_NOTES[avoided] || "Tu patrón aún está emergiendo...",
    avgResponseMs:      Math.round(avgResponse),
  };
}
