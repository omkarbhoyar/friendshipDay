import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { GlassCard, MagicButton, Section, SectionTitle } from "@/components/magic/ui";
import { burstConfetti, heartRain } from "@/lib/magic";

const QUIZ = [
  {
    q: "Who is the CEO of Cuteness? 👑✨",
    options: ["Pandas 🐼", "Rashmi 💖", "Kittens 🐱"],
    correct: 1,
  },
  {
    q: "Whose eyes can make anyone forget the whole world? 👀✨",
    options: ["The Stars ⭐", "Rashmi 💖", "The Ocean 🌊"],
    correct: 1,
  },
  {
    q: "Whose innocent smile deserves to be protected forever? 🥹💕",
    options: ["A Baby 👶", "Rashmi 💖", "A Teddy Bear 🧸"],
    correct: 1,
  },
  {
    q: "Who looks absolutely magical with a cute little bindi? ❤️",
    options: ["Movie Actress 🎬", "Rashmi 💖", "Princess 👸"],
    correct: 1,
  },
  {
    q: "Who has the kind of charm that brightens every room? ✨🌸",
    options: ["Sunshine ☀️", "Rashmi 💖", "Fairy 🧚‍♀️"],
    correct: 1,
  },
  {
    q: "What gives Rashmi her angel-like charm? 😇🌸",
    options: ["Her Buddy Omkar🤍", "Magic Dust ✨", "Luck 🍀"],
    correct: 0,
  },
];

export function Quiz() {
  const [step, setStep] = useState(0);
  const [wrong, setWrong] = useState(false);
  const finished = step >= QUIZ.length;

  const answer = (i: number) => {
    const cur = QUIZ[step];
    if (!cur) return;
    if (i === cur.correct) {
      setWrong(false);
      const next = step + 1;
      setStep(next);
      burstConfetti(0.7);
      if (next >= QUIZ.length) heartRain(1600);
    } else {
      setWrong(true);
    }
  };

  return (
    <Section id="quiz">
      <SectionTitle eyebrow="Friendship quiz" title="Spoiler: the answer is always you" />
      <GlassCard className="mx-auto max-w-xl text-center">
        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
            >
              <p className="font-heading text-sm tracking-widest text-primary uppercase">
                Question {step + 1} / {QUIZ.length}
              </p>
              <p className="font-heading mt-3 text-xl font-semibold">{QUIZ[step]!.q}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {QUIZ[step]!.options.map((o, i) => (
                  <MagicButton key={o} variant="soft" onClick={() => answer(i)}>
                    {o}
                  </MagicButton>
                ))}
              </div>
              {wrong && (
                <p className="mt-4 text-sm text-muted-foreground">
                  Incorrect 😌 (there is only one right answer, always)
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-4"
            >
              <p className="font-display text-3xl text-primary sm:text-4xl">
                100% Rashmi ❤️
              </p>
              <p className="mt-3 text-muted-foreground">
                Perfect score, obviously. You were the answer all along.
              </p>
              <div className="mt-5">
                <MagicButton
                  variant="outline"
                  onClick={() => {
                    setStep(0);
                    setWrong(false);
                  }}
                >
                  Play again 💫
                </MagicButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </Section>
  );
}
