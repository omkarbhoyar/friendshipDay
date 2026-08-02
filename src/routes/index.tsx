import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Atmosphere, CursorGlow } from "@/components/magic/Atmosphere";
import { MusicToggle } from "@/components/magic/MusicToggle";
import { CatchGame } from "@/components/sections/CatchGame";
import { Chapters } from "@/components/sections/Chapters";
import { Compliments } from "@/components/sections/Compliments";
import { Ending } from "@/components/sections/Ending";
import { FlirtyGame } from "@/components/sections/FlirtyGame";
import { FloatingNotes } from "@/components/sections/FloatingNotes";
import { FriendshipMeter } from "@/components/sections/FriendshipMeter";
import { Landing, LoadingScreen } from "@/components/sections/Landing";
import { LuckyWheel } from "@/components/sections/LuckyWheel";
import { Quiz } from "@/components/sections/Quiz";
import { ScratchCard } from "@/components/sections/ScratchCard";
import { Timeline } from "@/components/sections/Timeline";
import { TreasureHunt } from "@/components/sections/TreasureHunt";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Friendship Day Rashmi ❤️ | A Surprise from Omkar" },
      {
        name: "description",
        content:
          "An interactive Friendship Day gift for Rashmi: hidden chapters, cute games, a lucky wheel, a scratch card, hidden stars and a heartfelt letter.",
      },
      { property: "og:title", content: "Happy Friendship Day Rashmi ❤️" },
      {
        property: "og:description",
        content: "A magical interactive surprise full of games, memories and love — from Omkar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 2300);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <main className="relative min-h-screen">
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      <Atmosphere />
      <CursorGlow />
      <MusicToggle active={!loading} />

      <div className="relative z-10">
        <Landing opened={opened} onOpen={() => setOpened(true)} />

        {opened && (
          <div className="relative">
            <FloatingNotes />
            <TreasureHunt />
            <Chapters />
            <CatchGame />
            <FlirtyGame />
            <FriendshipMeter />
            <ScratchCard />
            <Timeline />
            <Compliments />
            <LuckyWheel />
            <Quiz />
            <Ending />
          </div>
        )}
      </div>
    </main>
  );
}
