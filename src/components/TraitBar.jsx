import { motion } from "framer-motion";

export default function TraitBar({ label, value, color }) {
  const barColor = color
    ? color
    : value > 70
    ? "var(--accent2)"
    : value > 40
    ? "var(--accent)"
    : "var(--danger)";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{
        fontSize: 10,
        color: "var(--text-muted)",
        width: 78,
        letterSpacing: "1px",
        textTransform: "uppercase",
        fontFamily: "var(--font-body)",
      }}>
        {label}
      </div>
      <div style={{
        flex: 1,
        height: 4,
        background: "rgba(255,255,255,0.07)",
        borderRadius: 2,
        overflow: "hidden",
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ height: "100%", background: barColor, borderRadius: 2 }}
        />
      </div>
      <div style={{
        fontSize: 11,
        color: "var(--text-muted)",
        width: 24,
        textAlign: "right",
        fontFamily: "var(--font-body)",
      }}>
        {Math.round(value)}
      </div>
    </div>
  );
}
