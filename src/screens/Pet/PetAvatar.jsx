import { useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { EMOTIONAL_STATES } from "../../engine/evolution.js";

export default function PetAvatar({ pet, onTap, onHold }) {
  const holdTimer = useRef(null);
  const tapStartTime = useRef(null);
  const emotionalInfo = EMOTIONAL_STATES[pet.emotionalState] || EMOTIONAL_STATES.tranquilo;

  const handlePointerDown = useCallback(() => {
    tapStartTime.current = Date.now();
    holdTimer.current = setTimeout(() => {
      onHold();
    }, 500);
  }, [onHold]);

  const handlePointerUp = useCallback(() => {
    clearTimeout(holdTimer.current);
    const elapsed = Date.now() - (tapStartTime.current || 0);
    if (elapsed < 500) onTap();
  }, [onTap]);

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        cursor: "pointer",
        userSelect: "none",
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => clearTimeout(holdTimer.current)}
    >
      {/* Outer glow */}
      <div style={{ position: "relative", width: 200, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.35, 0.18] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: -30,
            borderRadius: "50%",
            background: emotionalInfo.pulseColor,
            filter: "blur(40px)",
          }}
        />

        {/* Orb body */}
        <motion.div
          whileTap={{ scale: 0.92 }}
          style={{
            position: "relative",
            zIndex: 2,
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: "var(--surface)",
            border: `1px solid ${emotionalInfo.pulseColor}30`,
            boxShadow: "inset 0 0 60px rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Highlight */}
          <div style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: "radial-gradient(ellipse at 32% 28%, rgba(255,255,255,0.07), transparent 60%)",
            pointerEvents: "none",
          }} />

          {/* Face / emoji */}
          <motion.div
            key={pet.emotionalState}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [1, 1.04, 1], opacity: 1 }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ fontSize: 66, lineHeight: 1, zIndex: 3, position: "relative" }}
          >
            {emotionalInfo.emoji}
          </motion.div>
        </motion.div>
      </div>

      {/* State text */}
      <motion.div
        key={pet.emotionalState}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          marginTop: 18,
          fontStyle: "italic",
          color: "var(--text-muted)",
          fontSize: 15,
          textAlign: "center",
          letterSpacing: "0.3px",
          fontFamily: "var(--font-body)",
        }}
      >
        {pet.name} está {emotionalInfo.description}
      </motion.div>
    </div>
  );
}
