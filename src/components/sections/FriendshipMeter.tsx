import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { GlassCard, MagicButton, Section, SectionTitle } from "@/components/magic/ui";
import { burstConfetti, heartRain } from "@/lib/magic";

const STEPS = [
  {
    q: "Who's your favorite headache? 😂",
    options: ["Me 😌", "Study 📚"],
    correct: 0,
  },
  {
    q: "Who's impossible to replace? 🌸",
    options: ["Me ❤️", "brain 📶"],
    correct: 0,
  },
  {
    q: "Who has lifetime VIP access to your heart? 🔐",
    options: ["Me 💖", "Nobody 😶"],
    correct: 0,
  },
  {
    q: "Who's getting a Happy Friendship Day wish with a HUG from you today? 🥳",
    options: ["Me 🫶", "Everyone"],
    correct: 0,
  },
];

export function FriendshipMeter() {
  const [step, setStep] = useState(0);
  const [wrong, setWrong] = useState(false);
  const done = step >= STEPS.length;
  const percent = Math.round((step / STEPS.length) * 100);

  const answer = (i: number) => {
    const current = STEPS[step];
    if (!current) return;
    if (i === current.correct) {
      setWrong(false);
      const next = step + 1;
      setStep(next);
      if (next >= STEPS.length) {
        burstConfetti(0.7);
        heartRain(1800);
      }
    } else {
      setWrong(true);
    }
  };

  return (
    <Section id="meter">
      <SectionTitle eyebrow="Friendship meter" title="How strong is our friendship?" />
      <GlassCard className="text-center">
        <div className="relative mx-auto h-6 w-full max-w-xl overflow-hidden rounded-full bg-white/60">
          <motion.div
            className="h-full rounded-full bg-[image:var(--gradient-glow)]"
            initial={{ width: "0%" }}
            animate={{ width: done ? "100%" : `${percent}%` }}
            transition={{ type: "spring", stiffness: 60, damping: 16 }}
          />
          <motion.span
            className="absolute inset-0 rounded-full"
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ boxShadow: "inset 0 0 20px color-mix(in oklab, var(--primary) 40%, transparent)" }}
          />
        </div>

        <motion.p
          key={done ? "inf" : percent}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-heading mt-4 text-3xl font-bold text-primary"
        >
          {done ? "∞%" : `${percent}%`}
        </motion.p>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="mt-6"
            >
              <p className="font-heading text-lg font-semibold">{STEPS[step]!.q}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                {STEPS[step]!.options.map((o, i) => (
                  <MagicButton key={o} variant="soft" onClick={() => answer(i)}>
                    {o}
                  </MagicButton>
                ))}
              </div>
              {wrong && (
                <p className="mt-3 text-sm text-muted-foreground">Wrong 😌 you know the answer.</p>
              )}
            </motion.div>
          ) : (
            <motion.p
              key="max"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-display mt-6 text-3xl text-foreground sm:text-4xl"
            >
              Maximum friendship unlocked.
            </motion.p>
          )}
        </AnimatePresence>
      </GlassCard>
    </Section>
  );
}
