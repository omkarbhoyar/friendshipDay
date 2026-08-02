import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

// Soft generated piano-ish arpeggio via WebAudio (no external assets needed).
const NOTES = [523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 493.88];

export function MusicToggle({ active }: { active: boolean }) {
  const [muted, setMuted] = useState(true);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  useEffect(() => {
    if (muted || !active) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }

    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = ctxRef.current ?? new Ctx();
    ctxRef.current = ctx;
    void ctx.resume();

    const playNote = () => {
      const freq = NOTES[stepRef.current % NOTES.length]!;
      stepRef.current += 1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2);
    };

    playNote();
    timerRef.current = window.setInterval(playNote, 900);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [muted, active]);

  return (
    <motion.button
      onClick={() => setMuted((m) => !m)}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label={muted ? "Play soft music" : "Mute music"}
      className="glass fixed top-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full text-primary shadow-lg"
    >
      {muted ? <VolumeX className="h-5 w-5" /> : <Music className="h-5 w-5" />}
    </motion.button>
  );
}
