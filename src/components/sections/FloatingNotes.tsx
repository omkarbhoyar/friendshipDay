import { motion } from "framer-motion";
import { useMemo } from "react";
import { rand } from "@/lib/magic";

const NOTES = [
  "Thank you for staying.",
  "Never stop smiling.",
  "You matter.",
  "Bestie Forever.",
  "So lucky to know you.",
  "You're doing great 💗",
];

const TINTS = ["#fde7f1", "#eee2fb", "#e2eefb", "#fdf3e0", "#f8e6f6", "#e7f7ef"];

export function FloatingNotes() {
  const notes = useMemo(
    () =>
      NOTES.map((text, i) => ({
        text,
        top: rand(12, 88),
        left: rand(4, 84),
        rotate: rand(-10, 10),
        duration: rand(9, 16),
        delay: rand(0, 5),
        tint: TINTS[i % TINTS.length],
      })),
    [],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden md:block">
      {notes.map((n) => (
        <motion.div
          key={n.text}
          className="font-heading absolute rounded-xl px-4 py-3 text-xs font-semibold text-plum shadow-lg"
          style={{
            top: `${n.top}%`,
            left: `${n.left}%`,
            background: n.tint,
            rotate: `${n.rotate}deg`,
          }}
          animate={{ y: [0, -22, 0], opacity: [0.5, 0.95, 0.5] }}
          transition={{ duration: n.duration, repeat: Infinity, delay: n.delay, ease: "easeInOut" }}
        >
          {n.text}
        </motion.div>
      ))}
    </div>
  );
}
