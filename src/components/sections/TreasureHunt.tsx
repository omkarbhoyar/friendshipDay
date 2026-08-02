import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { burstConfetti, heartRain } from "@/lib/magic";

const STARS = [
  { top: "18%", left: "8%", msg: "Star 1: Thank you for existing." },
  { top: "32%", left: "88%", msg: "Star 2: You're my favourite person to annoy." },
  { top: "44%", left: "6%", msg: "Star 3: Your smile fixes bad days." },
  { top: "56%", left: "92%", msg: "Star 4: I'd choose you again, every time." },
  { top: "64%", left: "12%", msg: "Star 5: You're braver than you think." },
  { top: "72%", left: "82%", msg: "Star 6: Our chats are my comfort zone." },
  { top: "80%", left: "18%", msg: "Star 7: You deserve the whole world." },
  { top: "86%", left: "70%", msg: "Star 8: Never stop being this kind." },
  { top: "92%", left: "10%", msg: "Star 9: You make me laugh like an idiot." },
  { top: "96%", left: "90%", msg: "Star 10: Forever bestie, no take-backs." },
];

export function TreasureHunt() {
  const [found, setFound] = useState<number[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const all = found.length === STARS.length;

  const click = (i: number, msg: string) => {
    if (!found.includes(i)) {
      const next = [...found, i];
      setFound(next);
      setMessage(msg);
      burstConfetti(0.8);
      if (next.length === STARS.length) heartRain(2400);
    }
  };

  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-20">
        {STARS.map((s, i) =>
          found.includes(i) ? null : (
            <motion.button
              key={i}
              aria-label={`Hidden star ${i + 1}`}
              onClick={() => click(i, s.msg)}
              className="pointer-events-auto absolute text-lg"
              style={{ top: s.top, left: s.left }}
              animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.25, 0.9] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2 }}
              whileHover={{ scale: 1.6 }}
            >
              ⭐
            </motion.button>
          ),
        )}
      </div>

      <div className="fixed bottom-4 left-4 z-40">
        <div className="glass font-heading rounded-full px-4 py-2 text-xs font-semibold text-primary shadow-lg">
          ⭐ Stars found: {found.length}/10
        </div>
      </div>

      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 bottom-20 z-40 mx-auto max-w-sm"
          >
            <button
              onClick={() => setMessage(null)}
              className="glass w-full rounded-2xl px-5 py-4 text-center text-sm font-semibold text-foreground"
            >
              {all
                ? "You found every star... just like you unknowingly became one of the brightest people in my life. ❤️"
                : message}
              <span className="mt-1 block text-xs font-normal text-muted-foreground">
                (tap to close)
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
