import { motion } from "framer-motion";
import { ZODIAC_SIGNS } from "../../engine/zodiac.js";
import TraitBar from "../../components/TraitBar.jsx";

export function ZodiacGrid({ selected, onSelect }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
      {ZODIAC_SIGNS.map((z, i) => (
        <motion.div
          key={z.name}
          whileTap={{ scale: 0.93 }}
          onClick={() => onSelect(i)}
          style={{
            background: selected === i ? `${z.color}18` : "var(--surface)",
            border: `1px solid ${selected === i ? z.color : "var(--border)"}`,
            borderRadius: 16,
            padding: "12px 8px",
            textAlign: "center",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: 4,
            transition: "background 0.2s, border-color 0.2s",
          }}
        >
          <div style={{ fontSize: 20 }}>{z.symbol}</div>
          <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: 1 }}>{z.name}</div>
        </motion.div>
      ))}
    </div>
  );
}

export function ZodiacDetail({ index }) {
  if (index === null || index === undefined) return null;
  const z = ZODIAC_SIGNS[index];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 20,
        padding: 20,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
        <div style={{ fontSize: 36 }}>{z.symbol}</div>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 15, color: "var(--text)" }}>{z.name}</div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", fontStyle: "italic" }}>{z.archetype}</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", letterSpacing: 2, marginTop: 3 }}>
            {z.element} · {z.emotionalTendency}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {Object.entries(z.baseTraits).map(([trait, val]) => (
          <TraitBar key={trait} label={trait} value={val} color={z.color} />
        ))}
      </div>
    </motion.div>
  );
}
