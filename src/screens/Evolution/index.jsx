import { motion } from "framer-motion";
import { usePetStore } from "../../store/petStore.js";
import { useHistoryStore } from "../../store/historyStore.js";
import { useUIStore } from "../../store/uiStore.js";
import { getPetStage } from "../../engine/evolution.js";
import { getZodiac } from "../../engine/zodiac.js";
import { deriveHumanProfile } from "../../engine/humanProfile.js";
import TraitBar from "../../components/TraitBar.jsx";
import HumanProfile from "./HumanProfile.jsx";
import HistoryLog from "./HistoryLog.jsx";

function StatCard({ title, children }) {
  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: 20,
      padding: 20,
    }}>
      <div style={{
        fontFamily: "var(--font-display)",
        fontSize: 10,
        letterSpacing: 3,
        color: "var(--text-muted)",
        textTransform: "uppercase",
        marginBottom: 16,
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}

export default function EvolutionScreen() {
  const { pet, resetCycle } = usePetStore();
  const { history } = useHistoryStore();
  const { setShowStats } = useUIStore();

  if (!pet) return null;

  const stage = getPetStage(pet.interactions);
  const zodiac = getZodiac(pet.zodiacName);
  const humanProfile = deriveHumanProfile(history);
  const recentHistory = [...history].sort((a, b) => b.timestamp - a.timestamp).slice(0, 15);

  const handleReset = async () => {
    if (!confirm("¿Iniciar un nuevo ciclo? Los rasgos se reinician pero la historia se preserva.")) return;
    await resetCycle();
    setShowStats(false);
  };

  return (
    <motion.div
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "100%", opacity: 0 }}
      transition={{ type: "spring", damping: 26, stiffness: 220 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 20,
        background: "var(--bg)",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div style={{
        padding: "20px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid var(--border)",
        position: "sticky",
        top: 0,
        background: "var(--bg)",
        zIndex: 1,
      }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 16, color: "var(--gold)" }}>Evolución</div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", fontStyle: "italic" }}>el mapa interior</div>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowStats(false)}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "50%",
            width: 36, height: 36,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            color: "var(--text)",
            fontSize: 16,
          }}
        >
          ✕
        </motion.button>
      </div>

      {/* Content */}
      <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 20, flex: 1 }}>

        {/* Identity */}
        <StatCard title="Identidad">
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ fontSize: 46 }}>{zodiac?.symbol}</div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 17, color: "var(--gold)" }}>{pet.name}</div>
              <div style={{ color: "var(--text-muted)", fontSize: 14, fontStyle: "italic" }}>{zodiac?.archetype}</div>
              <div style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 4 }}>
                {stage.icon} {stage.label} · Gen {pet.generation || 1}
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: 11 }}>
                Nacido: {new Date(pet.birthDate).toLocaleDateString("es-ES")}
              </div>
            </div>
          </div>
        </StatCard>

        {/* Traits */}
        <StatCard title="Rasgos actuales">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Object.entries(pet.traits).map(([trait, val]) => (
              <TraitBar key={trait} label={trait} value={val} />
            ))}
          </div>
        </StatCard>

        {/* Human profile */}
        <StatCard title="Perfil oculto · El Humano">
          <HumanProfile profile={humanProfile} />
        </StatCard>

        {/* History */}
        <StatCard title="Memoria histórica">
          <HistoryLog entries={recentHistory} />
        </StatCard>

        {/* Reset */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleReset}
          style={{
            background: "transparent",
            border: "1px solid var(--danger)",
            borderRadius: 16,
            padding: 16,
            color: "var(--danger)",
            fontFamily: "var(--font-body)",
            fontSize: 14,
            cursor: "pointer",
            letterSpacing: 1,
            transition: "background 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,107,107,0.08)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          ↺ Nuevo Ciclo — Preservar Historia
        </motion.button>

        <div style={{ height: 20 }} />
      </div>
    </motion.div>
  );
}
