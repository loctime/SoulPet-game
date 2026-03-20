export default function HistoryLog({ entries }) {
  if (!entries || entries.length === 0) {
    return (
      <div style={{ color: "var(--text-muted)", fontStyle: "italic", fontSize: 13, textAlign: "center", padding: 12 }}>
        Sin historia aún
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 220, overflowY: "auto" }}>
      {entries.map((h, i) => (
        <div
          key={h.timestamp}
          style={{
            fontSize: 12,
            color: "var(--text-muted)",
            display: "flex",
            justifyContent: "space-between",
            padding: "8px 12px",
            background: "var(--bg)",
            borderRadius: 10,
            gap: 8,
          }}
        >
          <span style={{ color: "var(--accent2)", fontStyle: "italic", minWidth: 60 }}>{h.action}</span>
          <span style={{ flex: 1, textAlign: "center" }}>{h.emotionalState}</span>
          <span style={{ opacity: 0.6 }}>
            {new Date(h.timestamp).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
      ))}
    </div>
  );
}
