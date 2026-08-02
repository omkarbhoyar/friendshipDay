import { AnimatePresence, motion } from "framer-motion";
import { MagicButton } from "@/components/magic/ui";
import { burstConfetti, heartRain, rand } from "@/lib/magic";

export function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center"
      style={{ background: "var(--gradient-dream)" }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        animate={{ scale: [1, 1.18, 1], rotate: [0, 6, -6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        className="text-6xl"
      >
        💖
      </motion.div>
      <p className="font-display mt-6 text-3xl text-primary">Preparing something magical...</p>
      <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-white/60">
        <motion.div
          className="h-full bg-[image:var(--gradient-glow)]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}

export function Landing({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {
  const open = () => {
    burstConfetti(0.75);
    heartRain(2000);
    onOpen();
    window.setTimeout(() => {
      document.getElementById("story")?.scrollIntoView({ behavior: "smooth" });
    }, 1400);
  };

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 max-w-3xl"
      >
        <motion.p
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="font-heading text-xs tracking-[0.4em] text-primary uppercase sm:text-sm"
        >
          A surprise made just for you
        </motion.p>

        <h1 className="font-display mt-4 text-5xl leading-tight sm:text-7xl">
          <span className="text-dream">Happy Friendship Day Rashmi ❤️</span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-heading mt-6 text-base text-muted-foreground sm:text-lg"
        >
          Someone very special has something to tell you...
        </motion.p>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="btn"
              exit={{ opacity: 0, scale: 0.7, filter: "blur(8px)" }}
              transition={{ duration: 0.6 }}
              className="mt-10"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="inline-block"
              >
                <MagicButton onClick={open} className="px-8 py-4 text-lg">
                  Open Your Surprise ✨
                </MagicButton>
              </motion.div>
            </motion.div>
          ) : (
            <motion.p
              key="opened"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading mt-10 text-primary"
            >
              Scroll down, bestie 💫 your surprise is unfolding...
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* magical burst particles on open */}
      <AnimatePresence>
        {opened && (
          <div className="pointer-events-none absolute inset-0 z-20">
            {Array.from({ length: 36 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute top-1/2 left-1/2 text-xl"
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                animate={{ x: rand(-500, 500), y: rand(-500, 500), opacity: 0, scale: 1.4 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
              >
                {i % 3 === 0 ? "✨" : i % 3 === 1 ? "💗" : "🦋"}
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 text-2xl"
        aria-hidden
      >
        ⌄
      </motion.div>
    </section>
  );
}
