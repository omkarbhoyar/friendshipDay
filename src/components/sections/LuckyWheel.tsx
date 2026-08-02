import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SYMBOLS = [
  { icon: "💖", reward: "A Hug 🤗" },
  { icon: "🌹", reward: "A Rose 🌹" },
  { icon: "🍕", reward: "Pizza Date 🍕" },
  { icon: "🎬", reward: "Movie Night 🎬" },
  { icon: "🍛", reward: "Biriyani Date" },
  { icon: "🎁", reward: "Surprise Gift 🎁" },
  { icon: "💌", reward: "Tag of Best Friend Forever 💌" },
  { icon: "🥰", reward: "Unlimited Cuddles 🥰" },
  { icon: "✨", reward: "100 Friendship Points ✨" },
];

const randomSymbol = () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

const ITEM_HEIGHT = 90;
const FILLER_COUNT = 24; // how many "blur past" symbols before landing

type ReelProps = {
  stopIcon: string;
  spinId: number; // bumps on every pull, forces the reel to re-run its animation
  spinning: boolean;
  delay: number;
};

function Reel({ stopIcon, spinId, spinning, delay }: ReelProps) {
  // stopIcon is already the FINAL icon at the moment this renders, so the
  // reel spins straight through filler symbols and lands exactly on it —
  // no post-spin snap.
  const items = useMemo(() => {
    const arr: string[] = [];

    for (let i = 0; i < FILLER_COUNT; i++) {
      arr.push(SYMBOLS[i % SYMBOLS.length].icon);
    }

    arr.push(stopIcon);

    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stopIcon, spinId]);

  const targetY = -(items.length - 1) * ITEM_HEIGHT;

  return (
    <div className="relative h-[90px] w-[90px] overflow-hidden rounded-2xl border-2 border-pink-300 bg-white shadow-inner">
      <motion.div
        key={spinId}
        initial={{ y: 0 }}
        animate={{ y: targetY }}
        transition={{
          duration: spinning ? 2.2 + delay : 0,
          ease: [0.18, 0.89, 0.32, 1],
        }}
      >
        {items.map((icon, i) => (
          <div key={i} className="flex h-[90px] items-center justify-center text-5xl">
            {icon}
          </div>
        ))}
      </motion.div>

      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-4 ring-pink-200/50" />
      <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-pink-400" />
    </div>
  );
}

export function LuckyWheel() {
  const [spinning, setSpinning] = useState(false);
  const [leverDown, setLeverDown] = useState(false);
  const [result, setResult] = useState("");
  const [spinId, setSpinId] = useState(0);
  const [icons, setIcons] = useState(["💖", "💖", "💖"]);
  const [showPopup, setShowPopup] = useState(false);

  const spin = () => {
    if (spinning) return;

    setShowPopup(false);
    setLeverDown(true);

    const a = randomSymbol();
    const b = randomSymbol();
    const c = randomSymbol();

    // Decide the outcome and set the reel targets BEFORE the animation
    // starts, so the reel spins straight to the true result.
    setIcons([a.icon, b.icon, c.icon]);
    setSpinId((id) => id + 1);
    setSpinning(true);

    let reward: string;
    if (a.icon === b.icon && b.icon === c.icon) {
      reward = `🎉 JACKPOT! ${a.reward}`;
    } else {
      reward = [a.reward, b.reward, c.reward][Math.floor(Math.random() * 3)];
    }

    window.setTimeout(() => {
      setResult(reward);
      setSpinning(false);
      setLeverDown(false);
      setShowPopup(true);
    }, 3400);
  };

  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100" />

      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute left-10 top-16 text-4xl"
      >
        💖
      </motion.div>

      <motion.div
        animate={{ y: [0, -25, 0], x: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
        className="absolute right-12 top-28 text-5xl"
      >
        🌸
      </motion.div>

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center text-5xl font-black text-pink-600"
        >
          🎰 FRIENDSHIP's JACKPOT 🎰
        </motion.h2>

        <p className="mt-4 text-center text-lg text-pink-700">
          Pull the lever and let destiny decide your cute reward ❤️
        </p>

        <div className="mt-14 flex items-center justify-center">
          <div className="relative flex items-center gap-4">
            {/* Cabinet */}
            <div className="relative rounded-[40px] border-8 border-pink-300 bg-white/70 p-10 shadow-2xl backdrop-blur-xl">
              <div className="absolute inset-x-10 top-5 flex justify-between">
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.08 }}
                    className="h-4 w-4 rounded-full bg-yellow-300 shadow-lg"
                  />
                ))}
              </div>

              <div className="mt-10 flex items-center gap-6">
                <Reel stopIcon={icons[0]} spinId={spinId} spinning={spinning} delay={0} />
                <Reel stopIcon={icons[1]} spinId={spinId} spinning={spinning} delay={0.3} />
                <Reel stopIcon={icons[2]} spinId={spinId} spinning={spinning} delay={0.6} />
              </div>

              <button
                onClick={spin}
                disabled={spinning}
                className="mt-8 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 py-3 text-lg font-bold text-white shadow-lg transition disabled:opacity-60"
              >
                {spinning ? "Spinning... ✨" : "Pull the Lever 🎰"}
              </button>
            </div>

            {/* Lever */}
            <button
              onClick={spin}
              disabled={spinning}
              aria-label="Pull the lever"
              className="relative flex h-56 flex-col items-center justify-start disabled:cursor-not-allowed"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-b from-yellow-200 to-yellow-500 shadow-md" />
              <motion.div
                animate={{ rotate: leverDown ? -35 : 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                style={{ transformOrigin: "top center" }}
                className="mt-1 h-32 w-3 rounded-full bg-gradient-to-b from-pink-300 to-pink-500 shadow-md"
              >
                <motion.div
                  animate={{ scale: leverDown ? 0.9 : 1 }}
                  className="absolute -bottom-3 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full bg-red-500 shadow-lg"
                />
              </motion.div>
              <div className="mt-4 h-8 w-14 rounded-b-2xl bg-pink-300 shadow-inner" />
            </button>
          </div>
        </div>
      </div>

      {/* Result popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
            onClick={() => setShowPopup(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-3xl border-4 border-pink-300 bg-white p-8 text-center shadow-2xl"
            >
              {Array.from({ length: 10 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 0, x: 0 }}
                  animate={{
                    opacity: [1, 0],
                    y: -40 - Math.random() * 40,
                    x: (Math.random() - 0.5) * 160,
                  }}
                  transition={{ duration: 1.2, delay: i * 0.03 }}
                  className="pointer-events-none absolute left-1/2 top-6 text-xl"
                >
                  {["💖", "✨", "🌸", "🎉"][i % 4]}
                </motion.span>
              ))}

              <p className="text-sm font-semibold uppercase tracking-wide text-pink-400">
                You won
              </p>
              <p className="mt-2 font-black text-2xl text-pink-600">{result}</p>

              <button
                onClick={() => setShowPopup(false)}
                className="mt-6 rounded-xl bg-pink-500 px-6 py-2 font-bold text-white shadow-md transition hover:bg-pink-600"
              >
                Yay! 💕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default LuckyWheel;
