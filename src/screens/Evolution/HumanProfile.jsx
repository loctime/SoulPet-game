import { motion } from "framer-motion";

export default function HumanProfile({ profile }) {
  if (!profile) {
    return (
      <div style={{ color: "var(--text-muted)", fontStyle: "italic", fontSize: 14, textAlign: "center", padding: "10px 0" }}>
        Interactúa más para revelar tu perfil psicológico oculto...
      </div>
    );
  }

  const rows = [
    ["Estilo dominante",   profile.dominantStyle],
    ["Tendencia",          profile.responseTendency],
    ["Consistencia",       profile.consistency],
    ["Total interacciones", profile.totalInteractions],
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {rows.map(([k, v]) => (
        <motion.div
          key={k}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 14px",
            background: "var(--bg)",
            borderRadius: 12,
            border: "1px solid var(--border)",
          }}
        >
          <span style={{ fontSize: 14, fontFamily: "var(--font-body)" }}>{k}</span>
          <span style={{ fontFamily: "var(--font-display)", fontSize: 11, color: "var(--gold)", letterSpacing: 2 }}>{v}</span>
        </motion.div>
      ))}

      {/* Shadow note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          padding: "12px 16px",
          background: "var(--bg)",
          borderRadius: 12,
          border: "1px solid rgba(124,92,191,0.3)",
          marginTop: 4,
        }}
      >
        <div style={{ fontSize: 10, letterSpacing: 2, color: "var(--accent)", textTransform: "uppercase", marginBottom: 6 }}>
          Sombra
        </div>
        <div style={{ fontSize: 13, fontStyle: "italic", color: "var(--text-muted)" }}>
          "{profile.shadowNote}"
        </div>
      </motion.div>
    </div>
  );
}
