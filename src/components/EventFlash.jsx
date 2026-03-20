import { motion, AnimatePresence } from "framer-motion";

export default function EventFlash({ text }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.div
          key={text}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35 }}
          style={{
            margin: "0 24px",
            background: "var(--surface)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 16,
            padding: "12px 20px",
            textAlign: "center",
            fontSize: 14,
            fontStyle: "italic",
            color: "var(--accent2)",
            fontFamily: "var(--font-body)",
          }}
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
