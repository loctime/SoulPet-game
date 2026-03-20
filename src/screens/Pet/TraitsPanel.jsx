import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "../../store/uiStore.js";
import TraitBar from "../../components/TraitBar.jsx";
import { EMOTIONAL_STATES } from "../../engine/evolution.js";

export default function TraitsPanel({ pet }) {
  const { traitsExpanded, setTraitsExpanded } = useUIStore();
  const emotionalInfo = EMOTIONAL_STATES[pet.emotionalState] || EMOTIONAL_STATES.tranquilo;

  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: 20,
      padding: 16,
    }}>
      <div
        onClick={() => setTraitsExpanded(!traitsExpanded)}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <div style={{
          fontFamily: "var(--font-display)",
          fontSize: 10,
          letterSpacing: 3,
          color: "var(--text-muted)",
          textTransform: "uppercase",
        }}>
          Rasgos psíquicos
        </div>
        <motion.div
          animate={{ rotate: traitsExpanded ? 180 : 0 }}
          style={{ fontSize: 12, color: "var(--text-muted)" }}
        >
          ▾
        </motion.div>
      </div>

      <AnimatePresence>
        {traitsExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
              {Object.entries(pet.traits).map(([trait, val]) => (
                <TraitBar key={trait} label={trait} value={val} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
