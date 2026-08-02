import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { GlassCard, MagicButton, Section, SectionTitle } from "@/components/magic/ui";
import { burstConfetti, heartRain } from "@/lib/magic";

type Chapter = {
  emoji: string;
  title: string;
  question: string;
  options: { label: string; correct?: boolean }[];
  answer: string;
};

const CHAPTERS: Chapter[] = [
  {
    emoji: "🌸",
    title: "Chapter 1",
    question: "Do you know who made my boring days beautiful?",
    options: [{ label: "Who?", correct: true }],
    answer: "You ❤️",
  },
  {
    emoji: "🌸",
    title: "Chapter 2",
    question: "Who listens to my nonsense without blocking me?",
    options: [{ label: "I wonder...", correct: true }],
    answer: "Rashmi 😌",
  },
  {
    emoji: "🌸",
    title: "Chapter 3",
    question: "Who is the cutest best friend ever?",
    options: [{ label: "Me" }, { label: "Nobody" }, { label: "Rashmi", correct: true }],
    answer: "Correct Answer 😂❤️",
  }
  ,
  {
    emoji: "🦤",
    title: "Chapter 4",
    question: "What's the cutest nickname that perfectly suits this drama queen? 😜",
    options: [
      { label: "Potato 🥔" },
      { label: "you know 🦤", correct: true },
      { label: "Penguin 🐧" },
    ],
    answer: "Yesss! It's Dodo 🦤❤️ (The cutest creature ever!)",
  },

{
  emoji: "✨",
  title: "Chapter 5",
  question: "What's my favorite title for Rashmi? 🤭",
  options: [
    { label: "Professional Troublemaker 😜" },
    { label: "Buddyy🩷", correct: true },
    { label: "Sleeping Panda 🐼" },
  ],
  answer: "You're not just my best friend... you're my favorite person to annoy forever. 🌸💖",
},
  {
  emoji: "🌷",
  title: "Chapter 6",
  question: "Some people are lucky to find a best friend. What did I find? 🥹",
  options: [
    { label: "A Treasure 💎", correct: true },
    { label: "A Chuglii Partner 🐱🐱 " },
    { label: "A Stranger 🚶‍♀️" },
  ],
  answer: "I found a priceless treasure named Rashmi... my Buddyy. ❤️🌷",
},
];

function ChapterCard({ chapter, index }: { chapter: Chapter; index: number }) {
  const [revealed, setRevealed] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);

  const handle = (opt: Chapter["options"][number]) => {
    if (opt.correct) {
      setRevealed(true);
      setWrong(null);
      burstConfetti(0.7);
      heartRain(1200);
    } else {
      setWrong(opt.label);
    }
  };

  return (
    <GlassCard delay={index * 0.1} className="flex flex-col items-center text-center">
      <span className="text-3xl">{chapter.emoji}</span>
      <p className="font-heading mt-2 text-sm tracking-widest text-primary uppercase">
        {chapter.title}
      </p>
      <p className="font-heading mt-3 text-lg font-semibold text-foreground sm:text-xl">
        {chapter.question}
      </p>

      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="opts"
            exit={{ opacity: 0, scale: 0.9 }}
            className="mt-5 flex flex-wrap justify-center gap-3"
          >
            {chapter.options.map((o) => (
              <MagicButton
                key={o.label}
                variant={o.correct ? "primary" : "soft"}
                onClick={() => handle(o)}
              >
                {o.label}
              </MagicButton>
            ))}
          </motion.div>
        ) : (
          <motion.p
            key="answer"
            initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 14 }}
            className="font-display mt-6 text-4xl text-primary sm:text-5xl"
          >
            {chapter.answer}
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {wrong && !revealed && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 text-sm text-muted-foreground"
          >
            "{wrong}"? Nice try 😌 guess again...
          </motion.p>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

export function Chapters() {
  return (
    <Section id="story">
      <SectionTitle
        eyebrow="Interactive story"
        title="Unlock our memories, one by one"
        subtitle="Tap each card to reveal what's hiding inside."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {CHAPTERS.map((c, i) => (
          <ChapterCard key={c.title} chapter={c} index={i} />
        ))}
      </div>
    </Section>
  );
}
