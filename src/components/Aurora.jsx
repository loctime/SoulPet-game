import { motion } from "framer-motion";

export default function Aurora({ color }) {
  return (
    <div style={{
      position: "fixed",
      inset: 0,
      zIndex: 0,
      overflow: "hidden",
      pointerEvents: "none",
    }}>
      <motion.div
        animate={{ x: [0, 15, -10, 0], y: [0, -20, 15, 0], scale: [1, 1.05, 0.97, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: 320, height: 320,
          top: -120, left: -90,
          borderRadius: "50%",
          background: color || "var(--accent)",
          filter: "blur(90px)",
          opacity: 0.14,
        }}
      />
      <motion.div
        animate={{ x: [0, -12, 8, 0], y: [0, 15, -18, 0], scale: [1, 0.95, 1.06, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        style={{
          position: "absolute",
          width: 220, height: 220,
          bottom: 80, right: -60,
          borderRadius: "50%",
          background: "var(--accent2)",
          filter: "blur(80px)",
          opacity: 0.12,
        }}
      />
      <motion.div
        animate={{ x: [0, 8, -6, 0], y: [0, -10, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        style={{
          position: "absolute",
          width: 160, height: 160,
          top: "42%", left: "52%",
          borderRadius: "50%",
          background: "var(--gold)",
          filter: "blur(70px)",
          opacity: 0.09,
        }}
      />
    </div>
  );
}
