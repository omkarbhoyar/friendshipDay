import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { GlassCard, MagicButton, Section, SectionTitle } from "@/components/magic/ui";
import { burstConfetti } from "@/lib/magic";

const HIDDEN = "You are the best thing that happened to my life as a friend.";

export function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#f7c7dd");
    grad.addColorStop(0.5, "#d9c3f5");
    grad.addColorStop(1, "#c3dcf7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.font = "600 18px Quicksand, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.textAlign = "center";
    ctx.fillText("Scratch me ✨", rect.width / 2, rect.height / 2);
  }, []);

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(e.clientX - rect.left, e.clientY - rect.top, 26, 0, Math.PI * 2);
    ctx.fill();

    const dpr = window.devicePixelRatio || 1;
    const data = ctx.getImageData(0, 0, rect.width * dpr, rect.height * dpr).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 40) if (data[i] === 0) clear++;
    if (clear / (data.length / 40) > 0.45) {
      setRevealed(true);
      burstConfetti(0.7);
    }
  };

  return (
    <Section id="scratch">
      <SectionTitle eyebrow="Scratch card" title="A little secret for you" subtitle="Scratch the card to reveal it." />
      <GlassCard className="mx-auto max-w-xl">
        <div className="relative h-56 w-full overflow-hidden rounded-2xl">
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 p-6 text-center">
            <p className="font-display text-2xl leading-snug text-primary sm:text-3xl">{HIDDEN}</p>
          </div>
          <motion.canvas
            ref={canvasRef}
            animate={revealed ? { opacity: 0, scale: 1.04 } : { opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 h-full w-full touch-none"
            onPointerDown={(e) => {
              drawing.current = true;
              scratch(e);
            }}
            onPointerMove={(e) => drawing.current && scratch(e)}
            onPointerUp={() => (drawing.current = false)}
            onPointerLeave={() => (drawing.current = false)}
          />
        </div>
        {!revealed && (
          <div className="mt-4 text-center">
            <MagicButton variant="outline" onClick={() => { setRevealed(true); burstConfetti(0.7); }}>
              Reveal it for me 💗
            </MagicButton>
          </div>
        )}
      </GlassCard>
    </Section>
  );
}
