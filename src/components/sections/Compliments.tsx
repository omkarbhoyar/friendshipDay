import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { GlassCard, MagicButton, Section, SectionTitle } from "@/components/magic/ui";

export const COMPLIMENTS = [
  "You have the cutest smile.",
  "You make everyone's day brighter.",
  "You are pure sunshine.",
  "You are genuinely kind.",
  "You're impossible to replace.",
  "I feel lucky to have a friend like you.",
  "Your laugh is contagious.",
  "You make ordinary days feel like festivals.",
  "You're the calm in everyone's chaos.",
  "Your heart is ridiculously big.",
  "You listen better than most people talk.",
  "You are effortlessly adorable.",
  "You have the softest soul.",
  "You are somebody's favourite person. (Mine.)",
  "Your kindness makes people believe in good.",
  "You are stronger than you give yourself credit for.",
  "Your energy is comfort food for the heart.",
  "You are the definition of a safe place.",
  "You make silence feel cozy.",
  "You're the reason my phone battery dies happily.",
  "You have a beautiful mind.",
  "You are cuter than every pastel colour combined.",
  "Talking to you is my favourite hobby.",
  "You are wonderfully weird, never change.",
  "You make friendship look easy.",
  "You radiate main-character energy.",
  "Your presence is a whole mood lifter.",
  "You are unbelievably thoughtful.",
  "You are proof that good people exist.",
  "You handle life with so much grace.",
  "You are the sweetest chaos.",
  "You deserve every good thing, twice.",
  "You are so easy to adore.",
  "You're the friend everyone wishes they had.",
  "Your smile could end wars.",
  "You are gentle in a world that isn't.",
  "You make people feel seen.",
  "You are a walking serotonin boost.",
  "Your jokes are terrible and I love them.",
  "You are my favourite notification.",
  "You are unforgettable, honestly.",
  "You have the prettiest heart I know.",
  "You make growing up less scary.",
  "You are the plot twist that made my story better.",
  "You are pure comfort in human form.",
  "You are so loved, more than you realise.",
  "You make me want to be a better friend.",
  "You are the sparkle in every memory.",
  "You're a whole galaxy of good vibes.",
  "You are irreplaceable, permanently.",
  "You are the best accident life gave me.",
  "You are sunshine with a sarcastic side.",
  "You bring out everyone's happiest version.",
  "You are impossible not to smile at.",
];

export function Compliments() {
  const [index, setIndex] = useState<number | null>(null);
  const [key, setKey] = useState(0);

  const press = () => {
    let next = Math.floor(Math.random() * COMPLIMENTS.length);
    if (next === index) next = (next + 1) % COMPLIMENTS.length;
    setIndex(next);
    setKey((k) => k + 1);
  };

  return (
    <Section id="compliments">
      <SectionTitle eyebrow="Compliment generator" title="Infinite nice things about you" />
      <GlassCard className="mx-auto max-w-xl text-center">
        <div className="flex min-h-24 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={key}
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.92 }}
              transition={{ duration: 0.35 }}
              className="font-display text-2xl text-primary sm:text-3xl"
            >
              {index === null ? "Ready for some truth? 💗" : COMPLIMENTS[index]}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="mt-6">
          <MagicButton onClick={press}>Press Here ✨</MagicButton>
        </div>
      </GlassCard>
    </Section>
  );
}
