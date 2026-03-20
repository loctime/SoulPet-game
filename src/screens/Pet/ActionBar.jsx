import { motion } from "framer-motion";

const ACTIONS = [
  { id: "feed",     icon: "🍃", label: "Nutrir"  },
  { id: "play",     icon: "⚡", label: "Jugar"   },
  { id: "meditate", icon: "🌙", label: "Meditar" },
  { id: "ignore",   icon: "🌫️", label: "Silencio" },
];

export default function ActionBar({ onAction }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
      {ACTIONS.map(a => (
        <motion.button
          key={a.id}
          whileTap={{ scale: 0.91 }}
          onClick={() => onAction(a.id)}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 18,
            padding: "14px 8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            cursor: "pointer",
            color: "var(--text)",
            transition: "background 0.15s",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "var(--surface2)")}
          onMouseLeave={e => (e.currentTarget.style.background = "var(--surface)")}
        >
          <span style={{ fontSize: 22 }}>{a.icon}</span>
          <span style={{
            fontSize: 10,
            color: "var(--text-muted)",
            letterSpacing: "1.2px",
            textTransform: "uppercase",
            fontFamily: "var(--font-body)",
          }}>
            {a.label}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
