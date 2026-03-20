export const ZODIAC_SIGNS = [
  {
    name: "Aries", symbol: "♈", element: "Fuego",
    archetype: "El Guerrero",
    baseTraits: { energia: 85, curiosidad: 70, sociabilidad: 60, calma: 30, empatia: 45, resiliencia: 80 },
    emotionalTendency: "explosiva",
    color: "#FF4D4D"
  },
  {
    name: "Tauro", symbol: "♉", element: "Tierra",
    archetype: "El Guardián",
    baseTraits: { energia: 45, curiosidad: 50, sociabilidad: 55, calma: 85, empatia: 65, resiliencia: 90 },
    emotionalTendency: "estable",
    color: "#8B6914"
  },
  {
    name: "Géminis", symbol: "♊", element: "Aire",
    archetype: "El Comunicador",
    baseTraits: { energia: 75, curiosidad: 95, sociabilidad: 85, calma: 35, empatia: 60, resiliencia: 55 },
    emotionalTendency: "errática",
    color: "#FFD700"
  },
  {
    name: "Cáncer", symbol: "♋", element: "Agua",
    archetype: "El Empático",
    baseTraits: { energia: 50, curiosidad: 55, sociabilidad: 65, calma: 60, empatia: 95, resiliencia: 60 },
    emotionalTendency: "sensible",
    color: "#87CEEB"
  },
  {
    name: "Leo", symbol: "♌", element: "Fuego",
    archetype: "El Rey",
    baseTraits: { energia: 90, curiosidad: 65, sociabilidad: 90, calma: 40, empatia: 55, resiliencia: 75 },
    emotionalTendency: "dramática",
    color: "#FF8C00"
  },
  {
    name: "Virgo", symbol: "♍", element: "Tierra",
    archetype: "El Analista",
    baseTraits: { energia: 55, curiosidad: 80, sociabilidad: 45, calma: 70, empatia: 60, resiliencia: 70 },
    emotionalTendency: "analítica",
    color: "#90EE90"
  },
  {
    name: "Libra", symbol: "♎", element: "Aire",
    archetype: "El Armonizador",
    baseTraits: { energia: 60, curiosidad: 70, sociabilidad: 80, calma: 65, empatia: 75, resiliencia: 50 },
    emotionalTendency: "equilibrada",
    color: "#FFB6C1"
  },
  {
    name: "Escorpio", symbol: "♏", element: "Agua",
    archetype: "El Transformador",
    baseTraits: { energia: 70, curiosidad: 85, sociabilidad: 40, calma: 55, empatia: 70, resiliencia: 85 },
    emotionalTendency: "intensa",
    color: "#8B0000"
  },
  {
    name: "Sagitario", symbol: "♐", element: "Fuego",
    archetype: "El Explorador",
    baseTraits: { energia: 80, curiosidad: 90, sociabilidad: 75, calma: 45, empatia: 55, resiliencia: 65 },
    emotionalTendency: "expansiva",
    color: "#9B59B6"
  },
  {
    name: "Capricornio", symbol: "♑", element: "Tierra",
    archetype: "El Arquitecto",
    baseTraits: { energia: 65, curiosidad: 60, sociabilidad: 40, calma: 75, empatia: 50, resiliencia: 95 },
    emotionalTendency: "estoica",
    color: "#696969"
  },
  {
    name: "Acuario", symbol: "♒", element: "Aire",
    archetype: "El Visionario",
    baseTraits: { energia: 70, curiosidad: 90, sociabilidad: 65, calma: 60, empatia: 80, resiliencia: 65 },
    emotionalTendency: "innovadora",
    color: "#00CED1"
  },
  {
    name: "Piscis", symbol: "♓", element: "Agua",
    archetype: "El Soñador",
    baseTraits: { energia: 45, curiosidad: 75, sociabilidad: 70, calma: 65, empatia: 95, resiliencia: 40 },
    emotionalTendency: "onírica",
    color: "#7B68EE"
  }
];

export function getZodiac(name) {
  return ZODIAC_SIGNS.find(z => z.name === name);
}

export function generatePetName() {
  const prefixes = ["Aer", "Lun", "Sol", "Nyx", "Zar", "Vel", "Kae", "Myr", "Tho", "Ash", "Oro", "Ixe"];
  const suffixes = ["ia", "on", "ax", "en", "is", "yx", "um", "el", "ra", "nu", "ki", "ar"];
  return prefixes[Math.floor(Math.random() * prefixes.length)] + suffixes[Math.floor(Math.random() * suffixes.length)];
}
