import confetti from "canvas-confetti";

const PASTELS = ["#f7a8c4", "#c9a7f0", "#a8cff7", "#ffd9ec", "#f6d2a9", "#ffffff"];

export function burstConfetti(originY = 0.6) {
  confetti({
    particleCount: 90,
    spread: 78,
    startVelocity: 42,
    origin: { y: originY },
    colors: PASTELS,
    scalar: 0.95,
  });
}

export function heartRain(duration = 1600) {
  const heart = confetti.shapeFromText({ text: "❤️", scalar: 2 });
  const end = Date.now() + duration;
  const frame = () => {
    confetti({
      particleCount: 4,
      startVelocity: 0,
      gravity: 0.5,
      ticks: 200,
      shapes: [heart],
      scalar: 2,
      origin: { x: Math.random(), y: -0.1 },
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

export function finaleExplosion() {
  const heart = confetti.shapeFromText({ text: "❤️", scalar: 2 });
  const butterfly = confetti.shapeFromText({ text: "🦋", scalar: 2 });
  const end = Date.now() + 4000;
  const frame = () => {
    confetti({
      particleCount: 14,
      spread: 360,
      startVelocity: 45,
      shapes: [heart, butterfly],
      scalar: 1.8,
      origin: { x: Math.random(), y: Math.random() * 0.6 + 0.1 },
    });
    confetti({
      particleCount: 25,
      spread: 120,
      colors: PASTELS,
      origin: { x: Math.random(), y: Math.random() * 0.4 },
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

export const rand = (min: number, max: number) => Math.random() * (max - min) + min;
export const pick = <T,>(arr: readonly T[]) => arr[Math.floor(Math.random() * arr.length)];
