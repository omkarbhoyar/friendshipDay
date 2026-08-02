import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { GlassCard, MagicButton, Section, SectionTitle } from "@/components/magic/ui";
import { burstConfetti, pick, rand } from "@/lib/magic";

type Heart = { id: number; x: number; duration: number; char: string };

const MESSAGES = [
  "You are awesome ❤️",
  "Best Friend +100",
  "Cuteness Bonus",
  "Smile Collected 😊",
  "Friendship +1",
  "Pure sunshine ✨",
];

const CHARS = ["❤️", "💖", "💗", "🩷", "💝"];
const GAME_TIME = 15;

export function CatchGame() {
  const [state, setState] = useState<"idle" | "playing" | "done">("idle");
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(GAME_TIME);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const idRef = useRef(0);

  const start = () => {
    setScore(0);
    setTime(GAME_TIME);
    setHearts([]);
    setState("playing");
  };

  useEffect(() => {
    if (state !== "playing") return;
    const tick = setInterval(() => setTime((t) => t - 1), 1000);
    const spawn = setInterval(() => {
      idRef.current += 1;
      const heart: Heart = {
        id: idRef.current,
        x: rand(4, 88),
        duration: rand(3.2, 5.2),
        char: pick(CHARS)!,
      };
      setHearts((h) => [...h.slice(-16), heart]);
    }, 520);
    return () => {
      clearInterval(tick);
      clearInterval(spawn);
    };
  }, [state]);

  useEffect(() => {
    if (state === "playing" && time <= 0) {
      setState("done");
      setHearts([]);
      burstConfetti(0.75);
    }
  }, [time, state]);

  const catchHeart = useCallback((id: number) => {
    setHearts((h) => h.filter((x) => x.id !== id));
    setScore((s) => s + 10);
    setToast({ id: Date.now(), text: pick(MESSAGES)! });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1100);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <Section id="catch">
      <SectionTitle eyebrow="Mini game" title="Can You Catch My Friendship?" />
      <GlassCard className="overflow-hidden">
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="font-heading rounded-full bg-primary/15 px-4 py-1.5 font-semibold text-primary">
            Score: {score}
          </span>
          <span className="font-heading rounded-full bg-accent/40 px-4 py-1.5 font-semibold text-accent-foreground">
            ⏱ {state === "playing" ? time : GAME_TIME}s
          </span>
        </div>

        <div className="relative h-[22rem] w-full overflow-hidden rounded-2xl bg-white/40 sm:h-[26rem]">
          <AnimatePresence>
            {hearts.map((h) => (
              <motion.button
                key={h.id}
                aria-label="Catch a heart"
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: "115%", opacity: 1, rotate: [0, 14, -14, 0] }}
                exit={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: h.duration, ease: "linear" }}
                onAnimationComplete={() => setHearts((cur) => cur.filter((x) => x.id !== h.id))}
                onClick={() => catchHeart(h.id)}
                whileHover={{ scale: 1.25 }}
                className="absolute top-0 cursor-pointer text-3xl"
                style={{ left: `${h.x}%` }}
              >
                {h.char}
              </motion.button>
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {toast && (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="glass font-heading absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-5 py-2 text-sm font-semibold text-primary"
              >
                {toast.text}
              </motion.div>
            )}
          </AnimatePresence>

          {state !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white/50 p-6 text-center backdrop-blur-sm">
              {state === "done" && (
                <>
                  <p className="font-heading text-2xl font-bold text-primary">
                    Final Score: {score}
                  </p>
                  <p className="font-display max-w-md text-2xl text-foreground sm:text-3xl">
                    No matter the score... you'll always be my favorite best friend ❤️
                  </p>
                </>
              )}
              {state === "idle" && (
                <p className="text-muted-foreground">
                  Tap the falling hearts before they disappear!
                </p>
              )}
              <MagicButton onClick={start}>
                {state === "done" ? "Play Again 💞" : "Start Catching ✨"}
              </MagicButton>
            </div>
          )}
        </div>
      </GlassCard>
    </Section>
  );
}
