import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Section, SectionTitle } from "@/components/magic/ui";

const MOMENTS = [
  {
    title: "The Best Day Ever ❤️",
    emoji: "🌸",
    text: "Our first date... spending the entire day with you. Every laugh, every conversation, every little moment felt so special. It's a memory I'll always carry in my heart. 🥹",
  },
  {
    title: "The Café Moment ☕",
    emoji: "💖",
    text: "You said it was just a 'faltu' thing... but for me, it became one of the most heartwarming moments of my life. It was the first time I felt something so pure and special. ❤️",
  },
  {
    title: "The Kunwara Bhimsen Adventure 🏍️",
    emoji: "🌄",
    text: "Yes, there was a little sulking, a little convincing, and plenty of teasing... but somehow that made the day even more beautiful. Every kilometer on that bike, every breeze, every smile, and every little moment with you made it the most unforgettable ride of my life. If I could relive one day again and again, it would be this one. 💚🏍️✨",
  },
  {
    title: "Our Endless Conversations 💬",
    emoji: "🌙",
    text: "From random nonsense to serious talks... somehow every conversation with you becomes my favorite part of the day.",
  },
  {
    title: "Laughing Until It Hurt 😂",
    emoji: "🤣",
    text: "Those moments when we laughed so much that nothing else in the world mattered. I honestly never wanted those conversations to end.",
  },
  {
  title: "Roasting You 😝",
  emoji: "😂",
  text: "I don't roast you because it's fun... but the real reason is your reactions. That innocent face, those cute expressions, and your iconic 'Omya... bahot maar khayega aata!' never fail to make my day. 🤭❤️",
  },
  {
  title: "The Safe Place ❤️",
  emoji: "🏡",
  text: "Some people have a favorite place. I have my favorite person. Every moment with you somehow feels like home. 🌸",
  },
  {
    title: "Every Little Memory 📸",
    emoji: "✨",
    text: "The funny moments, the teasing, the silly arguments, the unexpected smiles... they're all tiny pieces of happiness that I'll never forget.",
  },
  {
    title: "A Forever Friend 🫶",
    emoji: "♾️",
    text: "Thank you for being my comfort person, my happiness, and the one who makes ordinary days feel extraordinary. Years from now, I hope we'll still laugh at the same silly jokes, tease each other the same way, and keep making memories together because that the Forever Us ♾️ ❤️",
  },
];

export function Timeline() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="timeline">
      <SectionTitle eyebrow="Memory timeline" title="Little chapters of us" subtitle="Tap a moment to open it." />
      <div className="relative mx-auto max-w-2xl pl-6">
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="absolute top-0 left-2 w-0.5 rounded-full bg-[image:var(--gradient-glow)]"
        />
        <div className="space-y-4">
          {MOMENTS.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="relative"
            >
              <motion.span
                className="absolute top-6 -left-[1.15rem] h-3 w-3 rounded-full bg-primary"
                animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.2 }}
                style={{ boxShadow: "0 0 12px var(--primary)" }}
              />
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="glass w-full rounded-2xl px-5 py-4 text-left transition-transform hover:scale-[1.01]"
              >
                <p className="font-heading text-base font-semibold text-foreground">
                  {m.emoji} {m.title}
                </p>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden text-sm text-muted-foreground"
                    >
                      <span className="mt-2 block">{m.text}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
