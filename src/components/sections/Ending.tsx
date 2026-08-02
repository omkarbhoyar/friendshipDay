import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Fireflies } from "@/components/magic/Atmosphere";
import { MagicButton } from "@/components/magic/ui";
import { finaleExplosion } from "@/lib/magic";

const LETTER = [
  "Thank you for being the best friend I could ever ask for.",
  "Thank you for listening to me.",
  "Thank you for making ordinary days feel special.",
  "Thank you for every laugh, every conversation, every memory, and every moment.",
  "Life genuinely feels brighter because you're a part of it.",
  "No matter where life takes us, I hope we always stay this close.",
];

export function Ending() {
  const [finale, setFinale] = useState(false);

  const click = () => {
    setFinale(true);
    finaleExplosion();
  };

  return (
    <section
      id="ending"
      className="relative mt-10 overflow-hidden px-4 py-24"
      style={{ background: "var(--gradient-night)" }}
    >
      <Fireflies />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto max-w-2xl"
      >
        <div className="glass-dark rounded-3xl p-7 text-center sm:p-10">
          <p className="font-display text-4xl text-blush sm:text-5xl">Dear Rashmi,</p>
          <div className="mt-6 space-y-3">
            {LETTER.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="text-sm leading-relaxed text-white/90 sm:text-base"
              >
                {line}
              </motion.p>
            ))}
          </div>
          <p className="font-display mt-7 text-3xl text-blush sm:text-4xl">
            Happy Friendship Day, Bestie ❤️
          </p>

          <div className="mt-9 flex justify-center">
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MagicButton onClick={click} className="px-8 py-4 text-lg">
                One Last Click ❤️
              </MagicButton>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* slow glowing hearts */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl"
            style={{ left: `${(i * 8.5) % 100}%`, bottom: "-10%", filter: "drop-shadow(0 0 12px #ff9ec4)" }}
            animate={{ y: ["0vh", "-90vh"], opacity: [0, 0.8, 0] }}
            transition={{ duration: 16 + i, repeat: Infinity, delay: i * 1.3, ease: "linear" }}
          >
            ❤️
          </motion.span>
        ))}
      </div>

      <AnimatePresence>
        {finale && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center px-6 text-center"
            style={{ background: "var(--gradient-night)" }}
          >
            <Fireflies />
            <motion.h2
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.2 }}
              className="font-display relative z-10 text-5xl text-blush sm:text-7xl"
           >
  Happy Friendship Day, Rashmi! 💖
  <br />
  <span className="text-white/95 text-2xl sm:text-3xl">
    Thank you for being such a wonderful part of my life. ✨
  </span>
  <br />
  <span className="text-white/95 text-2xl sm:text-3xl">
   I hope this little surprise made you smile. ✨
  </span>
   <br />
  <span className="text-white/95 text-2xl sm:text-3xl">
      Stay happy, stay kind, and never stop being the beautiful soul you are. 🌸💕
  </span>
  <br />
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="font-display relative z-10 mt-8 text-3xl text-white/90"
            >
              — Omkar ✨
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.4 }}
              onClick={() => setFinale(false)}
              className="font-heading relative z-10 mt-12 rounded-full border border-white/40 px-5 py-2 text-sm text-white/80"
            >
              back to the surprise
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
