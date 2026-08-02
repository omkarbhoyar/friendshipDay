import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { rand } from "@/lib/magic";

type Item = { id: number; x: number; delay: number; duration: number; scale: number; char: string };

function useFloaters(count: number, chars: string[]) {
  return useMemo<Item[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: rand(0, 100),
        delay: rand(0, 14),
        duration: rand(14, 30),
        scale: rand(0.6, 1.5),
        char: chars[i % chars.length]!,
      })),
    [count, chars],
  );
}

const HEARTS = ["❤️", "💖", "💗", "🩷"];
const FLUTTER = ["🦋", "🌸", "🌷", "✨"];

export function Atmosphere() {
  const hearts = useFloaters(14, HEARTS);
  const flutter = useFloaters(12, FLUTTER);
  const sparkles = useMemo(
    () =>
      Array.from({ length: 30 }, () => ({
        left: rand(0, 100),
        top: rand(0, 100),
        duration: rand(2, 5),
        delay: rand(0, 5),
      })),
    [],
  );
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;


  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* glowing orbs */}
      <motion.div
        className="absolute -top-32 -left-24 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklab, var(--blush) 55%, transparent)" }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{ background: "color-mix(in oklab, var(--lavender) 55%, transparent)" }}
        animate={{ x: [0, -50, 0], y: [0, 60, 0], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklab, var(--sky) 50%, transparent)" }}
        animate={{ x: [0, 40, 0], y: [0, -40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* fairy lights */}
      <div className="absolute inset-x-0 top-0 flex justify-between px-2">
        {Array.from({ length: 22 }).map((_, i) => (
          <motion.span
            key={i}
            className="mt-1 block h-2 w-2 rounded-full"
            style={{
              background: i % 3 === 0 ? "var(--gold)" : i % 3 === 1 ? "var(--blush)" : "var(--sky)",
              boxShadow: "0 0 12px currentColor",
              marginTop: `${6 + Math.sin(i) * 8}px`,
              color: i % 2 ? "var(--gold)" : "var(--blush)",
            }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.25, 0.85] }}
            transition={{ duration: rand(1.8, 3.4), repeat: Infinity, delay: i * 0.12 }}
          />
        ))}
      </div>

      {/* floating hearts */}
      {hearts.map((h) => (
        <motion.span
          key={`h-${h.id}`}
          className="absolute bottom-[-10%] text-2xl select-none"
          style={{ left: `${h.x}%`, scale: h.scale }}
          animate={{ y: ["0vh", "-115vh"], x: [0, rand(-60, 60), 0], opacity: [0, 0.9, 0] }}
          transition={{ duration: h.duration, repeat: Infinity, delay: h.delay, ease: "linear" }}
        >
          {h.char}
        </motion.span>
      ))}

      {/* butterflies & flowers drifting across */}
      {flutter.map((f) => (
        <motion.span
          key={`f-${f.id}`}
          className="absolute text-xl select-none"
          style={{ top: `${f.x}%`, scale: f.scale }}
          animate={{
            x: ["-10vw", "110vw"],
            y: [0, -40, 30, 0],
            rotate: [0, 12, -8, 0],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{ duration: f.duration, repeat: Infinity, delay: f.delay, ease: "easeInOut" }}
        >
          {f.char}
        </motion.span>
      ))}

      {/* sparkles */}
      {sparkles.map((s, i) => (
        <motion.span
          key={`s-${i}`}
          className="absolute h-1.5 w-1.5 rounded-full bg-white"
          style={{ left: `${s.left}%`, top: `${s.top}%`, boxShadow: "0 0 10px white" }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.6, 0.5] }}
          transition={{ duration: s.duration, repeat: Infinity, delay: s.delay }}
        />
      ))}

    </div>
  );
}

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
    const onMove = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (!fine) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-50 h-40 w-40 rounded-full blur-2xl"
      style={{ background: "color-mix(in oklab, var(--primary) 28%, transparent)" }}
      animate={{ x: pos.x - 80, y: pos.y - 80 }}
      transition={{ type: "spring", stiffness: 120, damping: 18, mass: 0.4 }}
    />
  );
}

export function Fireflies() {
  const flies = useMemo(
    () =>
      Array.from({ length: 40 }, () => ({
        left: rand(0, 100),
        top: rand(0, 100),
        dx: rand(-70, 70),
        dy: rand(-70, 70),
        duration: rand(4, 9),
        delay: rand(0, 4),
      })),
    [],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {flies.map((f, i) => (
        <motion.span
          key={i}
          className="absolute h-2 w-2 rounded-full"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            background: "var(--gold)",
            boxShadow: "0 0 14px var(--gold)",
          }}
          animate={{
            x: [0, f.dx, 0],
            y: [0, f.dy, 0],
            opacity: [0.15, 1, 0.15],
          }}
          transition={{ duration: f.duration, repeat: Infinity, delay: f.delay }}
        />
      ))}
    </div>
  );

}
