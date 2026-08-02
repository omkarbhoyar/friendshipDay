import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { GlassCard, Section, SectionTitle } from "@/components/magic/ui";
import { burstConfetti } from "@/lib/magic";

type Q = { title: string; question: string; options: string[]; correct: string; success: string };

const QUESTIONS: Q[] = [
  {
    title: "Choose Carefully 😏",
    question: "If someone annoys you every day but still cares for you... who is it?",
    options: ["your phone", "Google", "Me 😌", "Rashmi "],
    correct: "Me 😌",
    success: "I knew you'd choose me 😂",
  },
{
  title: "Heart Password 🔐💘",
  question: "Knock... Knock... 🚪\nWho's there? 🤭",
  options: ["❤️", "🦋", "🌼", "⭐"],
  correct: "❤️",
  success: "Tere Dil Ka Chainnnn... Sirf Main! 😌❤️🫶✨",
},
{
  title: "Secret Base 🤫🏡",
  question: "Where is my secret base? 👀💖",
  options: ["On the Moon 🌙", "In Your Heart ❤️", "Behind the Clouds ☁️", "Inside a Castle 🏰"],
  correct: "In Your Heart ❤️",
  success: "Offf courssseee!!!!!!! 🫣👉👈💕✨",
},
  {
    title: "Happy Problem 🌸",
    question: "Whose notification secretly makes you smile? 📱",
    options: ["Instagram", "Bank SMS", "Mine ❤️", "Unknown Number"],
    correct: "Mine ❤️",
    success: "Awww... I knew it! 🥹💖",
  },
];

function FlirtyCard({ q, index }: { q: Q; index: number }) {
  const [picked, setPicked] = useState<string | null>(null);
  const solved = picked === q.correct;

  return (
    <GlassCard delay={index * 0.1} className="text-center">
      <p className="font-heading text-sm tracking-widest text-primary uppercase">{q.title}</p>
      <p className="font-heading mt-3 text-lg font-semibold sm:text-xl">{q.question}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {q.options.map((o) => {
          const isCorrect = o === q.correct;
          const chosen = picked === o;
          return (
            <motion.button
              key={o}
              onClick={() => setPicked(o)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              animate={chosen && !isCorrect ? { x: [0, -8, 8, -6, 0] } : { x: 0 }}
              className={`font-heading rounded-2xl px-4 py-3 font-semibold transition-colors ${
                solved && isCorrect
                  ? "bg-[image:var(--gradient-glow)] text-primary-foreground"
                  : "bg-white/60 text-foreground hover:bg-white/90"
              }`}
            >
              {o}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {picked && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-5"
            onAnimationStart={() => solved && burstConfetti(0.7)}
          >
            {solved ? (
              <motion.p
                animate={{ scale: [0.8, 1.1, 1], rotate: [0, -4, 0] }}
                transition={{ duration: 0.7 }}
                className="font-display text-3xl text-primary sm:text-4xl"
              >
                {q.success}
              </motion.p>
            ) : (
              <p className="text-sm text-muted-foreground">Hmm... that's not it 😏 try again</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

export function FlirtyGame() {
  return (
    <Section id="choose">
      <SectionTitle eyebrow="Playful round" title="Choose Carefully 😏" />
      <div className="grid gap-6 md:grid-cols-2">
        {QUESTIONS.map((q, i) => (
          <FlirtyCard key={q.question} q={q} index={i} />
        ))}
      </div>
    </Section>
  );
}
