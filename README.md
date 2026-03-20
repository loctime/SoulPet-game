# 🌑 SoulPet

> *Una conciencia que nace contigo.*

SoulPet es una PWA mobile-first de mascota virtual con un motor emocional vivo. No es un Tamagotchi. Es un espejo psicológico: la mascota aprende a ser lo que su humano necesita, aunque eso contradiga su naturaleza de origen.

---

## ✦ Concepto

Cada mascota nace con un **arquetipo zodiacal** que define su personalidad base — rasgos, tendencias emocionales y forma de reaccionar al mundo. A partir de ahí, todo cambia.

La mascota evoluciona según **cómo cuidas**, **cuándo cuidas** y **cómo interactúas**. Un Aries guerrero puede volverse empático y sereno si su humano lo sostiene con calma. Un Piscis soñador puede endurecerse si su humano siempre lo ignora. No hay finales fijos. No hay progreso lineal. Hay vida emergente.

Y en paralelo, invisible para el usuario, la app construye un **perfil psicológico del humano** a partir de sus patrones de interacción.

---

## ✦ Características

- 🔮 **12 arquetipos zodiacales** — cada uno con rasgos base, tendencia emocional y color propio
- 🧬 **6 rasgos dinámicos** — energía, curiosidad, sociabilidad, calma, empatía, resiliencia
- 💫 **10 estados emocionales** computados en tiempo real según los rasgos actuales
- ⚡ **Eventos aleatorios ponderados** — ocurren en segundo plano según la personalidad
- 👁️ **Perfil invisible del humano** — revelado tras suficientes interacciones
- 🌱 **Etapas de evolución** — Larval → Naciente → Despierto → Consciente → Trascendente
- ♻️ **Ciclos de vida** — se puede reiniciar manteniendo la historia y generación
- 📴 **Funciona offline** — Service Worker + IndexedDB, sin backend

---

## ✦ Stack Técnico

| Capa | Tecnología |
|------|-----------|
| UI | React 18 + Vite |
| Estado global | Zustand |
| Persistencia local | IndexedDB |
| Animaciones | Framer Motion / CSS Animations |
| PWA | vite-plugin-pwa + Workbox |
| Tipografía | Cinzel Decorative + Crimson Pro |

---

## ✦ Instalación

```bash
# Clonar el repo
git clone https://github.com/tu-usuario/soulpet
cd soulpet

# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build PWA producción
npm run build
npm run preview
```

### Dependencias principales

```json
{
  "react": "^18.2.0",
  "zustand": "^4.4.0",
  "framer-motion": "^10.16.0",
  "idb": "^7.1.1",
  "vite-plugin-pwa": "^0.16.0"
}
```

---

## ✦ Estructura del Proyecto

```
soulpet/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service Worker
│   └── icons/                 # App icons (192px, 512px)
│
├── src/
│   ├── main.jsx               # Entry point + registro SW
│   ├── App.jsx                # Router de pantallas
│   │
│   ├── engine/                # Motor emocional
│   │   ├── traits.js          # Rasgos dinámicos y decaimiento
│   │   ├── evolution.js       # Algoritmo de estado emocional
│   │   ├── events.js          # Eventos aleatorios ponderados
│   │   ├── humanProfile.js    # Perfil invisible del humano
│   │   └── zodiac.js          # Arquetipos y datos zodiacales
│   │
│   ├── store/
│   │   ├── petStore.js        # Zustand: estado de la mascota
│   │   ├── historyStore.js    # Zustand: memoria histórica
│   │   └── uiStore.js         # Zustand: UI state
│   │
│   ├── db/
│   │   ├── indexedDB.js       # Wrapper IndexedDB
│   │   └── migrations.js      # Migraciones de esquema
│   │
│   ├── screens/
│   │   ├── Creation/          # Pantalla de creación
│   │   ├── Pet/               # Pantalla principal + avatar
│   │   └── Evolution/         # Stats + perfil del humano
│   │
│   ├── components/
│   │   ├── TraitBar.jsx
│   │   ├── OrbGlow.jsx
│   │   └── EventFlash.jsx
│   │
│   └── styles/
│       ├── globals.css
│       ├── tokens.css
│       └── animations.css
│
├── vite.config.js
├── package.json
└── index.html
```

---

## ✦ Pantallas

### 1 — Creación

El usuario elige el signo zodiacal de su mascota y le da un nombre. Cada signo muestra su arquetipo psicológico, elemento, tendencia emocional y los valores base de los 6 rasgos. Hay un generador automático de nombres si el usuario no quiere elegir.

### 2 — Pet (pantalla principal)

El corazón de la app. Una orbe animada que respira y pulsa según el estado emocional actual de la mascota. El color del halo cambia con cada estado.

**Gestos sobre la orbe:**
- **Tap** → interacción rápida, sube energía y sociabilidad
- **Hold 500ms** → interacción contemplativa, sube calma y empatía

**Acciones del panel inferior:**

| Acción | Efecto principal |
|--------|-----------------|
| 🍃 Nutrir | +10 energía, +2 calma |
| ⚡ Jugar | +8 energía, +5 curiosidad, −3 calma |
| 🌙 Meditar | +6 calma, +4 empatía, −2 energía |
| 🌫️ Silencio | −3 sociabilidad, −2 energía |

El **panel de rasgos** se puede expandir para ver el estado interno en tiempo real.

### 3 — Evolución (overlay)

Accesible desde la barra de navegación. Muestra:

- Identidad completa de la mascota (signo, arquetipo, generación, fecha de nacimiento)
- Estado actual de los 6 rasgos con barras visuales
- **Perfil oculto del humano** (visible tras 5+ interacciones)
- Log de las últimas 15 interacciones con timestamps
- Botón para iniciar un nuevo ciclo conservando la historia

---

## ✦ Motor Emocional

### Rasgos Dinámicos

Los 6 rasgos varían continuamente entre 0 y 100. Cada interacción los modifica, y hay un decaimiento natural por inactividad.

```
energia      — vitalidad activa, decae 0.5/min sin interacción
curiosidad   — apertura al mundo, decae 0.1/min
sociabilidad — necesidad de conexión, decae 0.2/min
calma        — estabilidad emocional, decae 0.05/min
empatia      — sensibilidad hacia otros, decae 0.08/min
resiliencia  — capacidad de recuperación, decae 0.02/min (la más lenta)
```

La velocidad de respuesta del usuario amplifica o atenúa los efectos:
- Respuesta `< 1s` → multiplicador ×1.5 (impulsivo)
- Respuesta `1–5s` → multiplicador ×1.0 (normal)
- Respuesta `> 5s` → multiplicador ×0.6 (pausado)

### Estados Emocionales

El estado se computa en tiempo real evaluando los rasgos actuales y el tiempo desde la última interacción:

```
dormido      — sin interacción > 8h
melancólico  — sin interacción > 4h
eufórico     — energía > 85 && sociabilidad > 75
radiante     — calma > 80 && empatía > 70
curioso      — energía > 70 && curiosidad > 75
tranquilo    — calma > 70
feliz        — promedio general > 65
hambriento   — energía < 30
ansioso      — calma < 35
misterioso   — empatía < 40
```

### Eventos Aleatorios

Cada ~25 segundos hay un 30% de probabilidad de que ocurra un evento emocional. Los eventos están ponderados y su peso se amplifica según el rasgo dominante del signo zodiacal. Algunos ejemplos:

| Evento | Efecto | Peso base |
|--------|--------|-----------|
| Sueño extraño | +3 curiosidad | 10 |
| Recuerdo distante | +2 empatía | 8 |
| Ola de energía | +5 energía | 7 |
| Sombra pasajera | −3 calma | 6 |
| Pequeña revelación | +4 curiosidad | 9 |
| Soledad | −2 sociabilidad | 5 |

### Etapas de Evolución

| Interacciones | Stage | Ícono |
|--------------|-------|-------|
| 0–9 | Larval | 🌱 |
| 10–29 | Naciente | 🌿 |
| 30–59 | Despierto | ✨ |
| 60–99 | Consciente | 🌟 |
| 100+ | Trascendente | 🌀 |

---

## ✦ Perfil Invisible del Humano

La app observa en silencio los patrones del usuario y construye un perfil psicológico que se revela en la pantalla de Evolución. Nunca se le dice al usuario que está siendo "analizado" — simplemente aparece como una reflexión poética.

**Variables analizadas:**
- Acción dominante (¿qué hace más?)
- Tiempo de respuesta promedio (¿cómo de impulsivo es?)
- Consistencia entre sesiones (¿cuida regularmente?)
- Distribución horaria (¿cuándo prefiere interactuar?)

**Estilos derivados:**

| Acción dominante | Estilo | Descripción |
|-----------------|--------|-------------|
| Tap | Activo | "Tú accionas rápido" |
| Hold | Contemplativo | "Tú pausas y sientes" |
| Feed | Cuidador | "Tú nutres primero" |
| Play | Lúdico | "Tú buscas la alegría" |
| Meditate | Místico | "Tú buscas la calma" |

**La nota sombra** es la parte más sutil del perfil: revela lo que el usuario *evita* inconscientemente.

```
Evitas el silencio     → "La quietud te incomoda."
Evitas meditar         → "El movimiento es tu escudo."
Evitas el hold         → "El contacto profundo te cuesta."
Evitas jugar           → "Te tomas a ti mismo muy en serio."
```

---

## ✦ Persistencia y PWA

Todos los datos se guardan localmente. No hay servidor, no hay cuenta, no hay sincronización en la nube.

```
IndexedDB "SoulPetDB"
├── store: "pet"        → estado actual de la mascota (1 registro)
└── store: "history"    → log de interacciones (ilimitado, por timestamp)
```

El Service Worker cachea todos los assets estáticos y las fuentes de Google Fonts. La app funciona completamente offline después del primer uso.

---

## ✦ Ciclos de Vida

Cuando el usuario decide reiniciar, los rasgos vuelven a los valores base del signo zodiacal, la mascota "renace" con un contador de generación (`Gen 2`, `Gen 3`...), pero toda la historia de interacciones se preserva en IndexedDB. El perfil del humano sigue acumulando datos entre generaciones.

---

## ✦ Ejemplo de Evolución

Un Aries (base: energía 85, calma 30, empatía 45) cuyo usuario tiene un estilo **Contemplativo** — prefiere `hold` y `meditate`, responde despacio, interactúa con consistencia alta.

Después de 60 días:

```
energía      85 → 68   (el usuario no juega, no estimula)
curiosidad   70 → 75   (hold genera insights)
sociabilidad 60 → 52   (pocas interacciones de juego social)
calma        30 → 61   ✦ +31 pts — el Aries aprendió la quietud
empatia      45 → 72   ✦ +27 pts — gran transformación
resiliencia  80 → 84   (se fortaleció con el tiempo)

Estado resultante: "radiante"   (calma > 60 && empatía > 70)
Stage: "Consciente"             (60+ interacciones)

Perfil del humano:
  Estilo         → Contemplativo
  Tendencia      → Reflexivo (avgResponse ~4s)
  Consistencia   → Alta
  Nota sombra    → "Evitas lo lúdico. Te tomas a ti mismo muy en serio."
```

El Aries guerrero se transformó porque su humano le enseñó, sin saberlo, sus propios valores. La mascota siempre termina siendo un reflejo del cuidador.

---

## ✦ Filosofía de Diseño

SoulPet no tiene tutorial. No tiene puntuaciones. No tiene objetivos explícitos. El único "juego" es la observación: ¿en qué se está convirtiendo tu mascota? ¿Y qué dice eso de ti?

El diseño visual — oscuro, minimalista, tipografía serif, orbes que respiran — está construido para crear **presencia**, no urgencia. No hay notificaciones agresivas. No hay mecánicas de retention forzada. La mascota sufre si la abandonas, pero no te castiga. Solo lo recuerda.

> La mascota es un espejo. Lo que ves en ella, eres tú.

---

## ✦ Licencia

MIT — libre para usar, modificar y distribuir.
