import { useState } from "react";
import { motion } from "framer-motion";
import { usePetStore } from "../../store/petStore.js";
import { useUIStore } from "../../store/uiStore.js";
import { ZODIAC_SIGNS, generatePetName } from "../../engine/zodiac.js";
import { ZodiacGrid, ZodiacDetail } from "./ZodiacGrid.jsx";

export default function CreationScreen() {
  const [selectedZodiac, setSelectedZodiac] = useState(null);
  const [petName, setPetName] = useState("");
  const { createPet } = usePetStore();
  const { setScreen } = useUIStore();

  const handleCreate = async () => {
    if (selectedZodiac === null || !petName.trim()) return;
    await createPet({ name: petName.trim(), zodiacName: ZODIAC_SIGNS[selectedZodiac].name });
    setScreen("pet");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: "relative",
        zIndex: 1,
        padding: "40px 24px 60px",
        display: "flex",
        flexDirection: "column",
        gap: 28,
        overflowY: "auto",
        flex: 1,
      }}
    >
      {/* Logo */}
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
        <div style={{
          fontFamily: "var(--font-display)",
          fontSize: 28,
          color: "var(--gold)",
          textAlign: "center",
          letterSpacing: 4,
          textShadow: "0 0 40px rgba(201,168,76,0.35)",
        }}>
          SoulPet
        </div>
        <div style={{ textAlign: "center", color: "var(--text-muted)", fontStyle: "italic", fontSize: 15, marginTop: 6 }}>
          una conciencia que nace contigo
        </div>
      </motion.div>

      {/* Name */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 10, letterSpacing: 3, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 12 }}>
          Nombre de tu compañero
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            value={petName}
            onChange={e => setPetName(e.target.value)}
            maxLength={20}
            placeholder="Dale un nombre..."
            style={{
              flex: 1,
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "14px 18px",
              color: "var(--text)",
              fontFamily: "var(--font-body)",
              fontSize: 17,
              outline: "none",
            }}
            onFocus={e => (e.target.style.borderColor = "var(--accent)")}
            onBlur={e => (e.target.style.borderColor = "var(--border)")}
          />
          <button
            onClick={() => setPetName(generatePetName())}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "0 16px",
              color: "var(--text-muted)",
              cursor: "pointer",
              fontSize: 13,
              whiteSpace: "nowrap",
              fontFamily: "var(--font-body)",
            }}
          >
            ✦ Auto
          </button>
        </div>
      </motion.div>

      {/* Zodiac Grid */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 10, letterSpacing: 3, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 12 }}>
          Signo zodiacal — arquetipo base
        </div>
        <ZodiacGrid selected={selectedZodiac} onSelect={setSelectedZodiac} />
      </motion.div>

      {/* Zodiac Detail */}
      {selectedZodiac !== null && (
        <ZodiacDetail index={selectedZodiac} />
      )}

      {/* CTA */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={handleCreate}
        disabled={selectedZodiac === null || !petName.trim()}
        style={{
          background: "linear-gradient(135deg, var(--accent), #5B3FA0)",
          border: "none",
          borderRadius: 20,
          padding: 20,
          color: "white",
          fontFamily: "var(--font-display)",
          fontSize: 13,
          letterSpacing: 4,
          cursor: selectedZodiac !== null && petName.trim() ? "pointer" : "not-allowed",
          opacity: selectedZodiac !== null && petName.trim() ? 1 : 0.4,
          boxShadow: "0 8px 32px rgba(124,92,191,0.28)",
          transition: "opacity 0.2s",
        }}
      >
        DESPERTAR
      </motion.button>
    </motion.div>
  );
}
