import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { usePetStore } from "../../store/petStore.js";
import { useHistoryStore } from "../../store/historyStore.js";
import { useUIStore } from "../../store/uiStore.js";
import { getWeightedEvent } from "../../engine/events.js";
import { getPetStage } from "../../engine/evolution.js";
import PetAvatar from "./PetAvatar.jsx";
import ActionBar from "./ActionBar.jsx";
import TraitsPanel from "./TraitsPanel.jsx";
import EventFlash from "../../components/EventFlash.jsx";

export default function PetScreen() {
  const { pet, interact, applyRandomEvent, tickDecay } = usePetStore();
  const { addEntry } = useHistoryStore();
  const { setShowStats, currentEvent, setCurrentEvent, clearEvent } = useUIStore();
  const lastActionTime = useRef(Date.now());

  // Random events every ~25s
  useEffect(() => {
    const interval = setInterval(() => {
      if (!pet) return;
      if (Math.random() < 0.3) {
        const event = getWeightedEvent(pet.traits);
        setCurrentEvent(event.text);
        applyRandomEvent(event);
        setTimeout(clearEvent, 4500);
      }
    }, 25_000);
    return () => clearInterval(interval);
  }, [pet?.zodiacName]);

  // Natural decay every minute
  useEffect(() => {
    const interval = setInterval(tickDecay, 60_000);
    return () => clearInterval(interval);
  }, []);

  if (!pet) return null;

  const stage = getPetStage(pet.interactions);

  const handleAction = async (action) => {
    const responseTime = Date.now() - lastActionTime.current;
    lastActionTime.current = Date.now();
    const updated = interact(action, responseTime);
    await addEntry({
      action,
      responseTime,
      emotionalState: updated?.emotionalState ?? pet.emotionalState,
      traits: updated?.traits ?? pet.traits,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div style={{ padding: "20px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 17, color: "var(--gold)" }}>{pet.name}</div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", fontStyle: "italic" }}>
            {pet.zodiacSymbol} {pet.zodiacName} · {pet.archetype}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, color: "var(--accent2)", letterSpacing: 2, textTransform: "uppercase" }}>
            {stage.icon} {stage.label}
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
            {pet.interactions} interacciones
          </div>
          {pet.generation > 1 && (
            <div style={{ fontSize: 11, color: "var(--gold)" }}>Gen {pet.generation}</div>
          )}
        </div>
      </div>

      {/* Pet avatar */}
      <PetAvatar
        pet={pet}
        onTap={() => handleAction("tap")}
        onHold={() => handleAction("hold")}
      />

      {/* Event flash */}
      <EventFlash text={currentEvent} />

      {/* Bottom panel */}
      <div style={{ padding: "16px 24px 32px", display: "flex", flexDirection: "column", gap: 14 }}>
        <ActionBar onAction={handleAction} />
        <TraitsPanel pet={pet} />
      </div>

      {/* Nav bar */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "0 24px 28px",
        display: "flex",
        justifyContent: "flex-end",
        background: "linear-gradient(to top, var(--bg) 50%, transparent)",
        pointerEvents: "none",
      }}>
        <motion.button
          whileTap={{ scale: 0.93 }}
          onClick={() => setShowStats(true)}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 20,
            padding: "10px 20px",
            color: "var(--text-muted)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
            fontFamily: "var(--font-body)",
            pointerEvents: "all",
            letterSpacing: 1,
          }}
        >
          <span>📊</span>
          <span>Evolución</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
