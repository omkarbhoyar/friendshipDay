import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { burstConfetti, heartRain } from "@/lib/magic";

/* =========================================================
   HIDDEN STARS
   ========================================================= */

const STARS = [
  {
    position: 0.06,
    left: "10%",
    msg: "Thank you for existing. ❤️",
  },
  {
    position: 0.16,
    left: "86%",
    msg: "You're my favourite person to annoy. 😂",
  },
  {
    position: 0.27,
    left: "7%",
    msg: "Your eyes... hayeee 🥹❤️ so innocent, so pretty. I could get lost in them forever.",
  },
  {
    position: 0.38,
    left: "91%",
    msg: "And that cute little bindi of yours... hayyyy ❤️ even the stars would feel shy. Just put that bindi in the sky and watch it shine. ✨",
  },
  {
    position: 0.49,
    left: "13%",
    msg: "You're braver than you think. 🌷",
  },
  {
    position: 0.60,
    left: "84%",
    msg: "Your smile has something different... it makes everything around you feel a little more beautiful. 🫶✨",
  },
  {
    position: 0.71,
    left: "6%",
    msg: "Thank you for being a part of my life. ❤️ I genuinely don't know how to put into words how much that means to me.",
  },
  {
    position: 0.80,
    left: "90%",
    msg: "I'm sorry for every time I hurt you, annoyed you, or did something I shouldn't have. 🥺❤️ Maf kar de na... genuinely.",
  },
  {
    position: 0.90,
    left: "17%",
    msg: "Sometimes I just look at you and think... bhai, itni sundar kaise ho sakti hai koi? 😂❤️",

  },
  {
    position: 0.97,
    left: "78%",
    msg: "No matter what happens, I'll always be grateful that our paths crossed. ❤️ Thank you for being you. ♾️",
  },
];

/* =========================================================
   MEMORIES
   ========================================================= */

const MEMORIES = [
  { src: "/images/rashmi-1.jpeg", caption: "That little smile + that pose... yeah, you're dangerously cute. ❤️" },
  { src: "/images/rashmi-2.jpeg", caption: "Pretty, peaceful, and completely unaware of how good you look. 🌸" },
  { src: "/images/rashmi-3.jpeg", caption: "The flowers are pretty... but somehow you still stole the whole garden. ✨" },
  { src: "/images/rashmi-4.jpeg", caption: "Cute cute cutest < Rashmii. No further arguments. 🥹❤️" },
  { src: "/images/rashmi-5.jpeg", caption: "You being effortlessly you... and somehow making it look perfect. 🌷" },
  { src: "/images/rashmi-6.jpeg", caption: "Caught in your own little world... and honestly, I love this version of you. 🫶" },
{ 
  src: "/images/rashmi-7.jpeg", 
  caption: "Ayyyy baautiiiiii  😭❤️ Cutieeee since day one! 😂✨ Matlab bachpan se hi dil churane ka practice chal raha tha kya?" 
},  { src: "/images/rashmi-8.jpeg", caption: "Casually standing there like you don't know you're looking this good. 😌" },
{ 
  src: "/images/rashmi-9.jpeg", 
  caption: "Flowers bhi soch rahe honge... humse zyada sundar toh ye khud hai 😭🌸❤️ OHHHHH cutieeee!" 
}, 

{ src: "/images/rashmi-10.jpeg", caption: "Just you,the sunlight touched your face—and somehow, the entire scene became poetry. ☀️✨" },
  { src: "/images/rashmi-11.jpeg", caption: "Tiny human in a huge world... still somehow the prettiest thing in the frame. 🌿 and A beautiful subject deserves a great photographer... and thankfully, the camera was in the right hands. 😉📸✨ " },
  { src: "/images/rashmi-12.jpeg", caption: "Simple outfit, simple smile, unnecessarily pretty. 🙃❤️" },
  { src: "/images/rashmi-13.jpeg", caption: "Okay princess... who gave you permission to look this adorable? 👀🌸" },
  { src: "/images/rashmi-14.jpeg", caption: "This one has that quiet, old-memory kind of charm. And I love it. 🖤" },
  { src: "/images/rashmi-15.jpeg", caption: "That smile says 'I'm innocent'... I don't believe it for a second. 😂❤️" },
  { src: "/images/rashmi-16.jpeg", caption: "Even hiding by the pillar, you still managed to make the picture cute. 😭❤️" },

  // =====================================================
  // US — MEMORIES TOGETHER
  // =====================================================
  { src: "/images/us-1.jpeg", caption: "Some memories don't need a caption. They just need to be kept forever. ❤️" },
  { src: "/images/us-2.jpeg", caption: "Two people, one picture, and a memory I'll always smile at. 🫶" },
  { src: "/images/us-3.jpeg", caption: "Proof that some of the best memories are the ones we make together. ❤️" },
  { src: "/images/us-4.jpeg", caption: "Good view, good company... honestly, what more do we need? 🌄❤️" },
];

function MagicalFinale({
  onClose,
}: {
  onClose: () => void;
}) {
  const [showTreasure, setShowTreasure] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);

  const openTreasure = () => {
    setShowTreasure(true);

    burstConfetti(2);

    setTimeout(() => {
      heartRain(5000);
    }, 300);
  };

  return (
    <motion.div
      className="
        fixed inset-0 z-[100]
        overflow-y-auto
        overflow-x-hidden
        px-4 py-10
        bg-[radial-gradient(circle_at_50%_35%,#3b173f_0%,#160f25_42%,#070711_100%)]
      "
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
    >
      {/* =================================================
          CONTINUOUS MAGIC
          ================================================= */}

      {/* =================================================
          DREAMY FINALE BACKGROUND
          ================================================= */}

      <style>{`
        /*
        =====================================================
        FULL SCREEN DREAMY BACKGROUND
        =====================================================
        */

        .finale-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;

          background:
            radial-gradient(
              circle at 50% 35%,
              #3b173f 0%,
              #160f25 42%,
              #070711 100%
            );
        }

        .finale-bg__orb {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 9999px;
          filter: blur(90px);
          opacity: .22;
          will-change: transform;
        }

        .finale-bg__orb--pink {
          top: 8%;
          left: -8%;
          background: rgba(244, 114, 182, .45);
          animation: finalePinkFloat 14s ease-in-out infinite;
        }

        .finale-bg__orb--purple {
          right: -10%;
          bottom: 8%;
          background: rgba(168, 85, 247, .40);
          animation: finalePurpleFloat 16s ease-in-out infinite;
        }

        .finale-bg__center {
          position: absolute;
          left: 50%;
          top: 42%;
          width: 520px;
          height: 520px;
          transform: translate3d(-50%, -50%, 0);
          border-radius: 9999px;

          background: radial-gradient(
            circle,
            rgba(244, 114, 182, .14) 0%,
            rgba(236, 72, 153, .06) 30%,
            transparent 70%
          );

          filter: blur(35px);
          animation: finaleCenterPulse 7s ease-in-out infinite;
        }

        .finale-bg__stars,
        .finale-bg__hearts,
        .finale-bg__rain {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .finale-bg__stars span,
        .finale-bg__hearts span {
          position: absolute;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform, opacity;
        }

        .finale-bg__stars span {
          color: rgba(255,255,255,.72);
          font-size: 11px;
          animation-name: finaleTwinkle;
          animation-duration: 3.5s;
        }

        .finale-bg__hearts span {
          color: rgba(244,114,182,.62);
          font-size: 17px;
          animation-name: finaleHeartFloat;
          animation-duration: 8s;
        }

        /*
        =====================================================
        HEART RAIN
        =====================================================
        */

        .finale-bg__rain {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .finale-rain-heart {
          position: absolute;
          top: -40px;
          left: var(--x);

          color: rgba(255, 190, 220, .62);
          font-size: var(--size);
          opacity: 0;

          text-shadow:
            0 0 4px rgba(255, 190, 220, .55),
            0 0 10px rgba(255, 105, 180, .32),
            0 0 18px rgba(244, 114, 182, .18);

          will-change: transform, opacity;

          animation:
            finaleRandomRain var(--duration) linear infinite,
            finaleHeartGlow var(--glow-duration) ease-in-out infinite;

          animation-delay: var(--delay);
        }

        .finale-rain-heart:nth-child(1)  {
          --x: 3%;
          --size: 11px;
          --duration: 9.5s;
          --delay: -6.2s;
          --glow-duration: 3.1s;
        }

        .finale-rain-heart:nth-child(2)  {
          --x: 9%;
          --size: 16px;
          --duration: 12.5s;
          --delay: -2.7s;
          --glow-duration: 3.8s;
        }

        .finale-rain-heart:nth-child(3)  {
          --x: 16%;
          --size: 10px;
          --duration: 10.8s;
          --delay: -8.4s;
          --glow-duration: 4.2s;
        }

        .finale-rain-heart:nth-child(4)  {
          --x: 23%;
          --size: 14px;
          --duration: 14.2s;
          --delay: -4.1s;
          --glow-duration: 3.4s;
        }

        .finale-rain-heart:nth-child(5)  {
          --x: 31%;
          --size: 9px;
          --duration: 11.3s;
          --delay: -7.3s;
          --glow-duration: 4.5s;
        }

        .finale-rain-heart:nth-child(6)  {
          --x: 38%;
          --size: 17px;
          --duration: 13.6s;
          --delay: -1.8s;
          --glow-duration: 3.6s;
        }

        .finale-rain-heart:nth-child(7)  {
          --x: 46%;
          --size: 11px;
          --duration: 10.1s;
          --delay: -5.5s;
          --glow-duration: 4.1s;
        }

        .finale-rain-heart:nth-child(8)  {
          --x: 53%;
          --size: 15px;
          --duration: 15s;
          --delay: -9.1s;
          --glow-duration: 3.3s;
        }

        .finale-rain-heart:nth-child(9)  {
          --x: 61%;
          --size: 10px;
          --duration: 11.7s;
          --delay: -3.4s;
          --glow-duration: 4.4s;
        }

        .finale-rain-heart:nth-child(10) {
          --x: 68%;
          --size: 18px;
          --duration: 13.1s;
          --delay: -6.9s;
          --glow-duration: 3.7s;
        }

        .finale-rain-heart:nth-child(11) {
          --x: 75%;
          --size: 9px;
          --duration: 9.9s;
          --delay: -2.2s;
          --glow-duration: 4s;
        }

        .finale-rain-heart:nth-child(12) {
          --x: 82%;
          --size: 14px;
          --duration: 14.6s;
          --delay: -10.3s;
          --glow-duration: 3.5s;
        }

        .finale-rain-heart:nth-child(13) {
          --x: 89%;
          --size: 11px;
          --duration: 12s;
          --delay: -4.8s;
          --glow-duration: 4.6s;
        }

        .finale-rain-heart:nth-child(14) {
          --x: 96%;
          --size: 16px;
          --duration: 10.9s;
          --delay: -7.8s;
          --glow-duration: 3.2s;
        }

        .finale-rain-heart:nth-child(15) {
          --x: 13%;
          --size: 13px;
          --duration: 16s;
          --delay: -12s;
          --glow-duration: 4.3s;
        }

        .finale-rain-heart:nth-child(16) {
          --x: 43%;
          --size: 9px;
          --duration: 12.8s;
          --delay: -8.8s;
          --glow-duration: 3.9s;
        }

        .finale-rain-heart:nth-child(17) {
          --x: 71%;
          --size: 12px;
          --duration: 15.4s;
          --delay: -11.2s;
          --glow-duration: 4.7s;
        }

        .finale-rain-heart:nth-child(18) {
          --x: 94%;
          --size: 10px;
          --duration: 13.9s;
          --delay: -5.9s;
          --glow-duration: 3.6s;
        }

        /*
        =====================================================
        ANIMATIONS
        =====================================================
        */

        @keyframes finaleRandomRain {
          0% {
            transform: translate3d(0, -50px, 0) rotate(-8deg);
            opacity: 0;
          }

          8% {
            opacity: .65;
          }

          45% {
            transform: translate3d(18px, 50vh, 0) rotate(8deg);
            opacity: .72;
          }

          72% {
            transform: translate3d(-15px, 78vh, 0) rotate(-5deg);
            opacity: .55;
          }

          94% {
            opacity: .22;
          }

          100% {
            transform: translate3d(12px, 112vh, 0) rotate(10deg);
            opacity: 0;
          }
        }

        @keyframes finaleHeartGlow {
          0%, 100% {
            filter: brightness(.88);

            text-shadow:
              0 0 4px rgba(255, 190, 220, .42),
              0 0 9px rgba(255, 105, 180, .22),
              0 0 16px rgba(244, 114, 182, .12);
          }

          50% {
            filter: brightness(1.08);

            text-shadow:
              0 0 5px rgba(255, 215, 235, .72),
              0 0 11px rgba(255, 105, 180, .38),
              0 0 20px rgba(244, 114, 182, .22);
          }
        }

        .finale-bg__vignette {
          position: absolute;
          inset: 0;

          background: radial-gradient(
            circle at center,
            transparent 18%,
            rgba(0,0,0,.18) 58%,
            rgba(0,0,0,.62) 100%
          );
        }

        @keyframes finalePinkFloat {
          0%,100% {
            transform: translate3d(0,0,0) scale(1);
          }

          50% {
            transform: translate3d(80px,45px,0) scale(1.08);
          }
        }

        @keyframes finalePurpleFloat {
          0%,100% {
            transform: translate3d(0,0,0) scale(1);
          }

          50% {
            transform: translate3d(-70px,-55px,0) scale(1.08);
          }
        }

        @keyframes finaleCenterPulse {
          0%,100% {
            opacity: .55;
            transform: translate3d(-50%,-50%,0) scale(.95);
          }

          50% {
            opacity: 1;
            transform: translate3d(-50%,-50%,0) scale(1.08);
          }
        }

        @keyframes finaleTwinkle {
          0%,100% {
            opacity: .12;
            transform: scale(.7);
          }

          50% {
            opacity: .9;
            transform: scale(1.3);
          }
        }

        @keyframes finaleHeartFloat {
          0%,100% {
            opacity: .22;
            transform: translate3d(0,0,0) rotate(-5deg);
          }

          50% {
            opacity: .62;
            transform: translate3d(0,-18px,0) rotate(5deg);
          }
        }

        /*
        =====================================================
        CERTIFICATE
        =====================================================
        */

        .certificate-signature {
          font-family: "Brush Script MT", "Segoe Script", cursive;
          font-size: 25px;
          line-height: 1;
          font-weight: 500;
          font-style: italic;
          color: rgba(190, 55, 120, .88);
          text-shadow: 0 2px 10px rgba(244, 114, 182, .14);
          transform: rotate(-3deg);
        }

        .certificate-sparkles span {
          position: absolute;
          color: rgba(244, 114, 182, .55);
          font-size: 12px;
          animation: certificateTwinkle 3.5s ease-in-out infinite;
        }

        .certificate-sparkles span:nth-child(1) {
          animation-delay: 0s;
        }

        .certificate-sparkles span:nth-child(2) {
          animation-delay: .7s;
        }

        .certificate-sparkles span:nth-child(3) {
          animation-delay: 1.4s;
        }

        .certificate-sparkles span:nth-child(4) {
          animation-delay: 2.1s;
        }

        .certificate-sparkles span:nth-child(5) {
          animation-delay: 2.8s;
        }

        .certificate-sparkles span:nth-child(6) {
          animation-delay: 1.1s;
        }

        @keyframes certificateTwinkle {
          0%, 100% {
            opacity: .2;
            transform: scale(.7) rotate(0deg);
          }

          50% {
            opacity: .9;
            transform: scale(1.25) rotate(12deg);
          }
        }

        /*
        =====================================================
        MOBILE
        =====================================================
        */

        @media (max-width: 640px) {
          .finale-bg__orb {
            width: 280px;
            height: 280px;
            filter: blur(70px);
          }

          .finale-bg__center {
            width: 340px;
            height: 340px;
            filter: blur(25px);
          }

          .finale-bg__rain {
            opacity: .78;
          }

          .certificate-sparkles span,
          .finale-rain-heart {
            font-size: max(9px, var(--size));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .finale-bg__orb,
          .finale-bg__center,
          .finale-bg__stars span,
          .finale-bg__hearts span,
          .finale-rain-heart {
            animation: none !important;
            filter: none !important;
          }
        }
      `}</style>

      {/* =================================================
          BACKGROUND
          ================================================= */}

      <div className="finale-bg">
        {/* Pink glowing orb */}
        <div className="finale-bg__orb finale-bg__orb--pink" />

        {/* Purple glowing orb */}
        <div className="finale-bg__orb finale-bg__orb--purple" />

        {/* Center glow */}
        <div className="finale-bg__center" />

        {/* =================================================
            HEART RAIN
            ================================================= */}

        <div className="finale-bg__rain">
          <span className="finale-rain-heart">♥</span>
          <span className="finale-rain-heart">♡</span>
          <span className="finale-rain-heart">♥</span>
          <span className="finale-rain-heart">♡</span>
          <span className="finale-rain-heart">♥</span>
          <span className="finale-rain-heart">♡</span>
          <span className="finale-rain-heart">♥</span>
          <span className="finale-rain-heart">♡</span>
          <span className="finale-rain-heart">♥</span>
          <span className="finale-rain-heart">♡</span>
          <span className="finale-rain-heart">♥</span>
          <span className="finale-rain-heart">♡</span>
          <span className="finale-rain-heart">♥</span>
          <span className="finale-rain-heart">♡</span>
          <span className="finale-rain-heart">♥</span>
          <span className="finale-rain-heart">♡</span>
          <span className="finale-rain-heart">♥</span>
          <span className="finale-rain-heart">♡</span>
        </div>

        {/* =================================================
            TWINKLING STARS
            ================================================= */}

        <div className="finale-bg__stars">
          <span
            style={{
              top: "12%",
              left: "18%",
              animationDelay: "0s",
            }}
          >
            ✦
          </span>

          <span
            style={{
              top: "21%",
              left: "72%",
              animationDelay: ".8s",
            }}
          >
            ·
          </span>

          <span
            style={{
              top: "34%",
              left: "9%",
              animationDelay: "1.4s",
            }}
          >
            ✧
          </span>

          <span
            style={{
              top: "42%",
              left: "86%",
              animationDelay: "2s",
            }}
          >
            ·
          </span>

          <span
            style={{
              top: "57%",
              left: "14%",
              animationDelay: ".5s",
            }}
          >
            ✦
          </span>

          <span
            style={{
              top: "64%",
              left: "78%",
              animationDelay: "1.8s",
            }}
          >
            ·
          </span>

          <span
            style={{
              top: "73%",
              left: "27%",
              animationDelay: "2.5s",
            }}
          >
            ✧
          </span>

          <span
            style={{
              top: "81%",
              left: "91%",
              animationDelay: "1.1s",
            }}
          >
            ·
          </span>

          <span
            style={{
              top: "15%",
              left: "46%",
              animationDelay: "2.2s",
            }}
          >
            ✦
          </span>

          <span
            style={{
              top: "48%",
              left: "58%",
              animationDelay: ".9s",
            }}
          >
            ·
          </span>

          <span
            style={{
              top: "88%",
              left: "53%",
              animationDelay: "1.7s",
            }}
          >
            ✧
          </span>
        </div>

        {/* =================================================
            FLOATING HEARTS
            ================================================= */}

        <div className="finale-bg__hearts">
          <span
            style={{
              top: "24%",
              left: "7%",
              animationDelay: "0s",
            }}
          >
            ♡
          </span>

          <span
            style={{
              top: "18%",
              right: "8%",
              animationDelay: "2s",
            }}
          >
            ♥
          </span>

          <span
            style={{
              bottom: "18%",
              left: "12%",
              animationDelay: "4s",
            }}
          >
            ♡
          </span>

          <span
            style={{
              bottom: "25%",
              right: "14%",
              animationDelay: "6s",
            }}
          >
            ♥
          </span>
        </div>

        {/* Dark vignette */}
        <div className="finale-bg__vignette" />
      </div>

      {/* =================================================
          BACK BUTTON
          ================================================= */}

      <motion.button
        type="button"
        onClick={onClose}
        className="
          fixed left-4 top-4 z-[120]
          rounded-full
          border border-white/20
          bg-white/10
          px-4 py-2.5
          text-xs font-semibold text-white
          shadow-xl
          backdrop-blur-md
          transition-colors
          hover:bg-white/15
          md:left-6 md:top-6
        "
        initial={{
          opacity: 0,
          x: -20,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          delay: 0.35,
          duration: 0.45,
        }}
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: 0.95,
        }}
      >
        ← Back to the journey
      </motion.button>

      {/* =================================================
          CONTENT
          ================================================= */}

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">

        {/* =================================================
            TOP MAGIC
            ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.2,
            type: "spring",
          }}
          className="mt-8 text-4xl"
        >
          ✨ 💗 ✨
        </motion.div>

        {/* =================================================
            TITLE
            ================================================= */}

        <motion.h2
          className="
            font-heading
            relative
            mt-5
            text-center
            text-3xl
            font-bold
            text-white
            sm:text-5xl
          "
          initial={{
            opacity: 0,
            y: -25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.4,
            duration: 0.8,
          }}
        >
          You found every star ✨
        </motion.h2>

        <motion.p
          className="
            relative
            mt-4
            max-w-md
            text-center
            text-sm
            leading-7
            text-white/80
            sm:text-base
          "
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.8,
            duration: 0.8,
          }}
        >
          ...just like you unknowingly became one
          <br />
          of the brightest people in my life. ❤️
        </motion.p>

        {/* =================================================
            MEMORY WALL
            ================================================= */}

{/* =================================================
    📸 RASHMI MEMORY WALL
    ================================================= */}

<motion.div
  className="relative mt-14 w-full max-w-6xl px-2 sm:px-4"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.9, duration: 0.8 }}
>
  <div className="mb-10 text-center">
    <div className="mb-3 flex items-center justify-center gap-3">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-pink-300/40" />
      <span className="text-lg text-pink-200">✦</span>
      <span className="text-2xl">📸</span>
      <span className="text-lg text-pink-200">✦</span>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-pink-300/40" />
    </div>
    <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
      Little pieces of you ❤️
    </h3>
    <p className="mt-2 text-xs text-white/45 sm:text-sm">
      20 pictures. Way too many memories. And somehow, still not enough.
    </p>
  </div>

  {/* =================================================
      ART GALLERY — STRAIGHT / SOPHISTICATED
      ================================================= */}

  <div className="relative">
    {/* Gallery wall glow */}
    <div className="pointer-events-none absolute inset-x-8 -top-8 h-32 rounded-full bg-pink-500/10 blur-3xl" />

    <div className="
      grid
      grid-cols-2
      gap-x-4 gap-y-10
      sm:grid-cols-3
      sm:gap-x-6 sm:gap-y-12
      lg:grid-cols-4
      lg:gap-x-7 lg:gap-y-14
    ">
      {MEMORIES.map((memory, i) => (
        <motion.article
          key={memory.src}
          className="group relative w-full"
          initial={{ opacity: 0, y: 30, scale: 0.98, rotate: 0 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          transition={{
            delay: 1 + i * 0.055,
            duration: 0.55,
            ease: "easeOut",
          }}
          whileHover={{
            y: -6,
            scale: 1.015,
            rotate: 0,
            zIndex: 20,
          }}
          style={{ transform: "none" }}
        >
          {/* Very subtle gallery light behind the frame */}
          <div className="
            pointer-events-none
            absolute -inset-3
            bg-pink-400/10
            opacity-0
            blur-2xl
            transition-opacity duration-500
            group-hover:opacity-100
          " />

          {/* Straight gallery frame */}
          <div className="
            relative
            overflow-hidden
            border border-white/20
            bg-white/[0.06]
            p-2
            shadow-[0_14px_40px_rgba(0,0,0,0.30)]
            transition-all duration-500
            group-hover:border-pink-200/35
            group-hover:shadow-[0_20px_55px_rgba(244,114,182,0.20)]
          "
          style={{
            borderRadius: "8px",
            transform: "none",
          }}
          >
            {/* Inner matte / photograph area */}
            <div
              className="
                relative
                aspect-[4/5]
                w-full
                overflow-hidden
                bg-[#0b0911]
              "
              style={{
                borderRadius: "4px",
                transform: "none",
              }}
            >
              <img
                src={memory.src}
                alt={memory.caption}
                loading={i < 8 ? "eager" : "lazy"}
                className="
                  block
                  h-full
                  w-full
                  object-contain
                  transition-transform
                  duration-700
                  group-hover:scale-[1.025]
                "
                style={{
                  transform: "none",
                }}
              />

              {/* Soft museum-light overlay */}
              <div className="
                pointer-events-none
                absolute inset-0
                bg-gradient-to-br
                from-white/[0.06]
                via-transparent
                to-black/10
              " />

              {/* Small heart detail */}
              <motion.span
                className="
                  absolute bottom-2.5 right-2.5
                  text-sm
                  drop-shadow-[0_2px_8px_rgba(244,114,182,0.8)]
                "
                animate={{ scale: [1, 1.08, 1] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: i * 0.08,
                }}
              >
                ❤️
              </motion.span>
            </div>

            {/* Gallery caption plate */}
            <div className="px-2 pb-2 pt-3 text-center">
              <p className="
                font-heading
                text-[10px]
                font-medium
                leading-4
                text-white/85
                sm:text-xs sm:leading-5
              ">
                {memory.caption}
              </p>
            </div>
          </div>

          {/* Minimal museum-style number */}
          <div className="mt-2 text-center">
            <span className="
              text-[8px]
              font-semibold
              tracking-[0.32em]
              text-white/25
            ">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        </motion.article>
      ))}
    </div>
  </div>

  <motion.div
    className="mt-12 text-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 3, duration: 1 }}
  >
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-pink-300/30" />
      <span className="text-sm text-pink-200/60">✦</span>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-pink-300/30" />
    </div>
    <p className="mt-4 font-heading text-xs italic text-white/40 sm:text-sm">
      And yes... I could've added more. I just didn't want your gallery
      to become a whole documentary. 😂❤️
    </p>
  </motion.div>
</motion.div>

  {/* =================================================
    💌 FRIENDSHIP LETTER / POEM
    ================================================= */}

<motion.div
  className="relative mt-16 w-full max-w-2xl px-3"
  initial={{
    opacity: 0,
    y: 30,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    delay: 2.7,
    duration: 0.9,
  }}
>
  {/* Soft glow behind the letter */}
  <div className="pointer-events-none absolute inset-8 rounded-[3rem] bg-pink-500/10 blur-3xl" />

  <div
    className="
      relative overflow-hidden
      rounded-[2rem]
      border border-white/15
      bg-white/[0.07]
      px-7 py-10
      shadow-[0_20px_80px_rgba(244,114,182,0.12)]
      backdrop-blur-xl
      sm:px-12 sm:py-12
    "
  >

    {/* Decorative corner glow */}
    <div className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-pink-400/10 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-20 -right-16 h-44 w-44 rounded-full bg-purple-400/10 blur-3xl" />

    {/* Top decoration */}
    <div className="relative flex items-center justify-center gap-3">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-pink-300/50" />

      <span className="text-sm text-pink-200">✦</span>

      <span className="text-2xl text-pink-200/80">♡</span>

      <span className="text-sm text-pink-200">✦</span>

      <span className="h-px w-16 bg-gradient-to-l from-transparent to-pink-300/50" />
    </div>

    {/* Small heading */}
    <p className="relative mt-5 text-center text-[9px] font-semibold uppercase tracking-[0.4em] text-pink-200/60">
      A little piece of my heart
    </p>

    {/* Large decorative quote */}
    <div className="relative mt-5 text-center">
      <span className="absolute -left-1 -top-7 font-serif text-6xl leading-none text-pink-300/20 sm:left-2">
        “
      </span>

      <p className="font-heading relative text-lg font-semibold leading-9 text-white/90 sm:text-xl sm:leading-10">

        <span className="block">
          Some people become{" "}
          <span className="text-pink-200">
            memories,
          </span>
        </span>

        <span className="block">
          some become{" "}
          <span className="text-pink-200">
            chapters,
          </span>
        </span>

        <span className="block text-white/70">
          and some...
        </span>

        <span className="mt-1 block text-pink-100">
          somehow become a little
          <br className="sm:hidden" />
          <span className="relative mx-1 inline-block">
            piece of your heart.
            <span className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-transparent via-pink-300/60 to-transparent" />
          </span>
        </span>

      </p>

      <span className="absolute -bottom-8 -right-1 font-serif text-6xl leading-none text-pink-300/20 sm:right-3">
        ”
      </span>
    </div>

    {/* Decorative divider */}
    <div className="relative mx-auto my-9 flex items-center justify-center gap-3">
      <span className="h-px w-20 bg-gradient-to-r from-transparent via-pink-300/30 to-pink-300/50" />

      <span className="text-xs text-pink-300/70">
        ✦
      </span>

      <span className="h-px w-20 bg-gradient-to-l from-transparent via-pink-300/30 to-pink-300/50" />
    </div>

    {/* Thank you message */}
    <div className="relative text-center">

      <p className="font-heading text-sm leading-8 text-white/65 sm:text-base sm:leading-9">
        Thank you for every{" "}
        <span className="text-pink-200/90">laugh</span>,
        <br />

        every stupid{" "}
        <span className="text-pink-200/90">conversation</span>,
        <br />

        every random{" "}
        <span className="text-pink-200/90">moment</span>,
        <br />

        every{" "}
        <span className="text-pink-200/90">argument</span>,
        <br />

        and every{" "}
        <span className="text-pink-200/90">memory.</span>
      </p>

    </div>

    {/* Final emotional line */}
    <motion.div
      className="relative mt-9 text-center"
      animate={{
        y: [0, -3, 0],
      }}
      transition={{
        duration: 3.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >

      <div className="mx-auto mb-5 flex items-center justify-center gap-2">
        <span className="h-px w-8 bg-pink-300/30" />
        <span className="text-sm">🌷</span>
        <span className="h-px w-8 bg-pink-300/30" />
      </div>

      <p className="font-heading text-base font-medium italic leading-8 text-white/85 sm:text-lg">
        I'd still choose you as my
        <br />

        <span className="font-bold text-pink-100">
          best friend,
        </span>

        <br />

        every single time.
        <span className="ml-1 not-italic">
          ❤️
        </span>
      </p>

    </motion.div>

    {/* Bottom signature-style decoration */}
    <div className="relative mt-8 flex items-center justify-center gap-2">
      <span className="text-[10px] text-pink-200/40">
        ♡
      </span>

      <span className="h-px w-12 bg-gradient-to-r from-transparent via-pink-300/30 to-transparent" />

      <span className="text-[10px] tracking-[0.35em] text-pink-200/50">
        FOREVER
      </span>

      <span className="h-px w-12 bg-gradient-to-r from-transparent via-pink-300/30 to-transparent" />

      <span className="text-[10px] text-pink-200/40">
        ♡
      </span>
    </div>

  </div>
</motion.div>
        {/* =================================================
            LITTLE LOVE GESTURE
            ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 3.3,
            type: "spring",
          }}
          className="mt-10 flex items-center gap-4 text-2xl"
        >
          <span>🌸</span>

          <motion.span
            animate={{
              scale: [1, 1.25, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            ❤️
          </motion.span>

          <span>🌸</span>
        </motion.div>

        {/* =================================================
            TREASURE
            ================================================= */}

        {!showTreasure ? (
          <motion.div
            className="relative mt-14 flex flex-col items-center"
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 3.5,
              type: "spring",
            }}
          >
            <p className="mb-6 text-xs tracking-wide text-white/50">
              There's still one thing left...
            </p>

            <motion.button
              onClick={openTreasure}
              whileHover={{
                scale: 1.1,
              }}
              whileTap={{
                scale: 0.9,
              }}
              animate={{
                y: [0, -10, 0],
                rotate: [0, -2, 2, 0],
              }}
              transition={{
                y: {
                  duration: 2,
                  repeat: Infinity,
                },
                rotate: {
                  duration: 3,
                  repeat: Infinity,
                },
              }}
              className="group flex flex-col items-center"
            >
              {/* Glow behind gift */}
              <div className="relative">
                <motion.div
                  className="
                    absolute
                    inset-0
                    rounded-full
                    bg-pink-400/20
                    blur-2xl
                  "
                  animate={{
                    scale: [0.8, 1.4, 0.8],
                    opacity: [0.3, 0.7, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />

                <div className="relative text-8xl transition-transform duration-500 group-hover:scale-110">
                  🎁
                </div>
              </div>

              <div
                className="
                  mt-5
                  rounded-full
                  border border-white/20
                  bg-white/10
                  px-7 py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-xl
                  backdrop-blur-md
                "
              >
                Open your final treasure ✨
              </div>
            </motion.button>
          </motion.div>
        ) : (
          <>
            {/* =================================================
                TREASURE REVEALED
                ================================================= */}

            <motion.div
              className="relative mt-14 max-w-lg text-center"
              initial={{
                opacity: 0,
                scale: 0.6,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                type: "spring",
                stiffness: 120,
              }}
            >
              {/* Giant heart */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  rotate: [-4, 4, -4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="text-7xl"
              >
                💖
              </motion.div>

              <h3 className="mt-6 font-heading text-3xl font-bold text-white sm:text-5xl">
                Surprise...
              </h3>

              <p className="mt-7 text-base leading-9 text-white/90">
                You spent all this time
                <br />
                looking for the treasure...
                <br />
                <br />
                <span className="font-bold text-pink-200">
                  but you had already found it.
                </span>
              </p>

              {/* YOU + HEART */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.4,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  delay: 0.7,
                  type: "spring",
                }}
                className="my-9 flex items-center justify-center gap-3 text-6xl"
              >
                🫵🏻

                <motion.span
                  animate={{
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                  }}
                >
                  ❤️
                </motion.span>
              </motion.div>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 1,
                }}
                className="font-heading text-3xl font-bold text-white sm:text-4xl"
              >
                The treasure was me. 😌
              </motion.p>

              <p className="mt-5 text-sm leading-8 text-white/60">
                Your permanently assigned best friend.
                <br />
                No refunds.
                <br />
                No exchanges.
                <br />
                No escape. 😂❤️
              </p>

              {/* =================================================
    ✨ FRIENDSHIP CERTIFICATE
    Bright, premium, keepsake-style design
    ================================================= */}

<motion.div
  className="relative mt-20 w-full max-w-4xl overflow-hidden rounded-[2rem] border border-pink-200/40 bg-white/95 shadow-[0_25px_100px_rgba(244,114,182,0.35)]"
  initial={{
    opacity: 0,
    y: 45,
    scale: 0.96,
  }}
  animate={{
    opacity: 1,
    y: 0,
    scale: 1,
  }}
  transition={{
    delay: 1.3,
    duration: 0.8,
    ease: "easeOut",
  }}
>
  {/* Certificate glow / aura */}
  <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-pink-500/20 blur-3xl" />

  {/* Elegant certificate background */}
  <div className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#fff1f8_0%,#ffffff_38%,#fff7fb_72%,#fde7f3_100%)] px-6 py-10 sm:px-12 sm:py-14">

    {/* Decorative pink glow */}
    <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-pink-300/25 blur-3xl" />

    <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-rose-300/20 blur-3xl" />

    {/* Floating certificate sparkles */}
    <div className="certificate-sparkles pointer-events-none absolute inset-0 overflow-hidden">
      <span style={{ top: "9%", left: "8%" }}>✦</span>
      <span style={{ top: "16%", right: "11%" }}>✧</span>
      <span style={{ top: "47%", left: "4%" }}>·</span>
      <span style={{ top: "53%", right: "5%" }}>✦</span>
      <span style={{ bottom: "12%", left: "12%" }}>✧</span>
      <span style={{ bottom: "9%", right: "14%" }}>·</span>
    </div>

    {/* Double ornamental frame */}
    <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-pink-300/60 sm:inset-6" />

    <div className="pointer-events-none absolute inset-6 rounded-[1.25rem] border border-rose-200/50 sm:inset-9" />

    {/* Top ornament */}
    <div className="relative z-10 mb-6 flex items-center justify-center gap-3 text-pink-400">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-pink-300" />

      <span className="text-xl">✦</span>

      <span className="text-2xl">♡</span>

      <span className="text-xl">✦</span>

      <span className="h-px w-16 bg-gradient-to-l from-transparent to-pink-300" />
    </div>

    <div className="relative z-10 text-center">

      {/* Small heading */}
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.45em] text-pink-400 sm:text-xs">
        An Official Keepsake
      </p>

      {/* Certificate title */}
      <h3 className="bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 bg-clip-text font-serif text-4xl font-bold tracking-tight text-transparent drop-shadow-[0_3px_12px_rgba(244,114,182,0.18)] sm:text-6xl">
        Friendship Certificate
      </h3>

      {/* Title underline */}
      <div className="mx-auto mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-rose-300 via-pink-500 to-fuchsia-300 shadow-[0_0_18px_rgba(244,114,182,0.35)]" />

      {/* Names */}
      <p className="mt-3 text-xs font-medium tracking-[0.18em] text-slate-400 sm:text-sm">
        Rashmi
        <span className="mx-1 text-pink-500">❤️</span>
        Me
      </p>

      {/* Description */}
      <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
        This certificate is lovingly awarded in recognition of a friendship
        filled with laughter, memories, chaos, support, and countless little
        moments worth keeping forever.
      </p>

      {/* Recipient card */}
      <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-pink-200/80 bg-white/75 px-5 py-5 shadow-[0_12px_35px_rgba(244,114,182,0.12)] backdrop-blur-sm">

        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-pink-400">
          Presented to
        </p>

        <p className="mt-2 font-serif text-3xl font-semibold text-slate-800 sm:text-4xl">
          My Favorite Human
        </p>

        <p className="mt-1 font-serif text-xl font-medium italic text-pink-500 sm:text-2xl">
          Rashmi
        </p>

        <div className="mx-auto mt-3 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />

        <p className="mt-3 text-sm italic text-slate-500">
          “For being a truly unforgettable part of this journey.”
        </p>

      </div>

      {/* Certificate seal */}
      <div className="mx-auto mt-8 flex h-24 w-24 items-center justify-center rounded-full border-2 border-pink-300 bg-gradient-to-br from-pink-50 via-white to-rose-100 shadow-[0_0_30px_rgba(244,114,182,0.25)]">

        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-pink-200 text-pink-500">

          <span className="text-lg">
            ♥
          </span>

          <span className="text-[8px] font-bold uppercase tracking-[0.18em]">
            Forever
          </span>

          <span className="text-[8px] font-bold uppercase tracking-[0.18em]">
            Friends
          </span>

        </div>

      </div>

      {/* =================================================
          ✍️ REAL SIGNATURES
          ================================================= */}

      <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-8 text-center">

        {/* OMKAR */}
        <div className="flex flex-col items-center justify-end">

          {/* Real Omkar signature */}
          <div className="flex h-16 w-full items-end justify-center sm:h-20">
            <img
              src="/images/oksig.png"
              alt="Omkar signature"
              className="
                h-auto
                max-h-14
                w-auto
                max-w-[150px]
                object-contain
                sm:max-h-16
                sm:max-w-[180px]
              "
            />
          </div>

          {/* Signature line */}
          <div className="mt-2 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent sm:w-40" />

          <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-slate-400">
            With Love
          </p>

        </div>

        {/* RASHMI */}
        <div className="flex flex-col items-center justify-end">

          {/* Real Rashmi signature */}
          <div className="flex h-16 w-full items-end justify-center sm:h-20">
            <img
              src="/images/rashmisign.png"
              alt="Rashmi signature"
              className="
                h-auto
                max-h-14
                w-auto
                max-w-[150px]
                object-contain
                sm:max-h-16
                sm:max-w-[180px]
              "
            />
          </div>

          {/* Signature line */}
          <div className="mt-2 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent sm:w-40" />

          <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-slate-400">
            Forever & Always
          </p>

        </div>

      </div>

      {/* Bottom ornament */}
      <div className="mt-9 flex items-center justify-center gap-3 text-pink-400">

        <span className="h-px w-20 bg-gradient-to-r from-transparent to-pink-300" />

        <span className="text-lg">
          ♡
        </span>

        <span className="text-xs tracking-[0.35em]">
          ✦ ✦ ✦
        </span>

        <span className="text-lg">
          ♡
        </span>

        <span className="h-px w-20 bg-gradient-to-l from-transparent to-pink-300" />

      </div>

    </div>
  </div>
</motion.div>

              {/* =================================================
                  FINAL QUESTION
                  ================================================= */}

              {!yesClicked ? (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 2,
                  }}
                  className="mt-16"
                >
                  <p className="font-heading text-2xl font-semibold text-white">
                    So...
                  </p>

                  <p className="mt-3 text-sm text-white/60">
                    Will you keep me as your best friend forever?
                  </p>

                  <div className="mt-8 flex flex-wrap justify-center gap-3">

                    <motion.button
                      onClick={() => {
                        setYesClicked(true);

                        burstConfetti(2);

                        setTimeout(() => {
                          heartRain(6000);
                        }, 300);
                      }}
                      whileHover={{
                        scale: 1.1,
                      }}
                      whileTap={{
                        scale: 0.9,
                      }}
                      className="
                        rounded-full
                        bg-white
                        px-8 py-3
                        font-heading
                        text-sm
                        font-bold
                        text-pink-600
                        shadow-2xl
                      "
                    >
                      Obviously ❤️
                    </motion.button>

                    <motion.button
                      onClick={() => {
                        setYesClicked(true);

                        burstConfetti(2);

                        setTimeout(() => {
                          heartRain(6000);
                        }, 300);
                      }}
                      whileHover={{
                        scale: 1.08,
                      }}
                      whileTap={{
                        scale: 0.9,
                      }}
                      className="
                        rounded-full
                        border border-white/30
                        bg-white/10
                        px-8 py-3
                        font-heading
                        text-sm
                        font-bold
                        text-white
                        backdrop-blur-md
                      "
                    >
                      I don't have a choice 😂
                    </motion.button>

                  </div>
                </motion.div>
              ) : (
                <>
                  {/* =================================================
                      FINAL MESSAGE
                      ================================================= */}

                  <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.5,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 150,
                    }}
                    className="mt-16"
                  >
                    <motion.div
                      animate={{
                        scale: [1, 1.15, 1],
                        rotate: [-3, 3, -3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="text-6xl"
                    >
                      🎉💗✨
                    </motion.div>

                    <h3 className="mt-6 font-heading text-3xl font-bold text-white">
                      I knew it. 😌
                    </h3>

                    <p className="mt-5 text-sm leading-8 text-white/70">
                      Happy Friendship Day, Rashmi. ❤️
                      <br />
                      Here's to every laugh we've shared,
                      <br />
                      every memory we've made,
                      <br />
                      and all the memories
                      <br />
                      we haven't made yet.
                    </p>

                    {/* =================================================
                        FINAL PHOTO
                        ================================================= */}

                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      transition={{
                        delay: 1,
                        duration: 0.8,
                        type: "spring",
                      }}
                      className="
                        mx-auto
                        mt-10
                        max-w-sm
                        rounded-3xl
                        border border-white/20
                        bg-white/10
                        p-3
                        shadow-2xl
                        backdrop-blur-md
                      "
                    >
                      <div className="overflow-hidden rounded-2xl">
                        <img
                          src="/images/final.png"
                          alt="One final memory"
                          className="w-full object-cover"
                        />
                      </div>

                      <p className="mt-4 pb-2 font-heading text-sm text-white/70">
                        One of my favourite memories. ❤️
                      </p>
                    </motion.div>

                    <div className="mt-10 text-3xl">
                      ⭐ 🌸 💗 🌸 ⭐
                    </div>

                    <p className="mt-6 font-heading text-xs uppercase tracking-[0.3em] text-pink-200">
                      Forever Buddiess ❤️
                    </p>

                    <p className="mt-4 text-xs text-white/40">
                      Made with a lot of love, a little stupidity,
                      <br />
                      and probably too many hearts. ❤️
                    </p>

                  </motion.div>
                </>
              )}
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
}
/* =========================================================
   TREASURE HUNT
   ========================================================= */

export function TreasureHunt() {
  const [found, setFound] = useState<number[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [activeStar, setActiveStar] = useState<number | null>(null);

  const [scrollY, setScrollY] = useState(0);
  const [pageHeight, setPageHeight] = useState(0);

  const [showFinale, setShowFinale] = useState(false);

  const all = found.length === STARS.length;

  /* =======================================================
     TRACK ENTIRE PAGE
     ======================================================= */

  useEffect(() => {
    const updatePage = () => {
      setScrollY(window.scrollY);

      const height =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setPageHeight(Math.max(height, 1));
    };

    updatePage();

    window.addEventListener("scroll", updatePage, {
      passive: true,
    });

    window.addEventListener("resize", updatePage);

    return () => {
      window.removeEventListener("scroll", updatePage);
      window.removeEventListener("resize", updatePage);
    };
  }, []);

  /* =======================================================
     STAR CLICK
     ======================================================= */

  const click = (i: number, msg: string) => {
    if (found.includes(i)) return;

    const next = [...found, i];

    setFound(next);
    setMessage(msg);
    setActiveStar(i);

    burstConfetti(0.8);

    /* =====================================================
       LAST STAR
       ===================================================== */

    if (next.length === STARS.length) {
      heartRain(3000);

      setTimeout(() => {
        setMessage(null);
        setActiveStar(null);

        setTimeout(() => {
          setShowFinale(true);
        }, 700);
      }, 6000);

      return;
    }

    /* =====================================================
       NORMAL STAR
       ===================================================== */

    setTimeout(() => {
      setMessage(null);
      setActiveStar(null);
    }, 9000);
  };

  /* =======================================================
     CLOSE POPUP WHEN CLICKING OUTSIDE
     ======================================================= */

  const closePopup = () => {
    setMessage(null);
    setActiveStar(null);
  };

  return (
    <>
      {/* ===================================================
          GLOBAL STARS
          =================================================== */}

      <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
        {STARS.map((star, i) => {
          if (found.includes(i)) return null;

          const pagePosition =
            star.position * pageHeight;

          const viewportPosition =
            pagePosition - scrollY;

          return (
            <motion.button
              key={i}
              aria-label={`Hidden star ${i + 1}`}

              onClick={(e) => {
                /*
                 * Prevent the click from reaching the
                 * popup/background click handler.
                 */
                e.stopPropagation();

                click(i, star.msg);
              }}

              className="
                pointer-events-auto
                absolute
                text-xl
                drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]
                md:text-2xl
              "

              style={{
                top: `${viewportPosition}px`,
                left: star.left,
              }}

              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.9, 1.2, 0.9],
                rotate: [0, 8, -8, 0],
              }}

              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 0.2,
              }}

              whileHover={{
                scale: 1.7,
              }}

              whileTap={{
                scale: 0.6,
              }}
            >
              ⭐
            </motion.button>
          );
        })}
      </div>

      {/* ===================================================
          COUNTER
          =================================================== */}

      <div className="pointer-events-none fixed bottom-4 left-4 z-[70]">
        <motion.div
          animate={{
            scale:
              found.length > 0
                ? [1, 1.06, 1]
                : 1,
          }}

          transition={{
            duration: 0.5,
          }}

          className="
            glass
            rounded-full
            px-4
            py-2
            font-heading
            text-xs
            font-semibold
            text-primary
            shadow-lg
          "
        >
          ⭐ Stars found: {found.length}/10
        </motion.div>
      </div>

      {/* ===================================================
          STAR MESSAGE POPUP
          =================================================== */}

      <AnimatePresence>
        {message && activeStar !== null && (
          <motion.div
            key={activeStar}

            /*
             * Clicking the background closes the popup.
             */
            onClick={closePopup}

            className="
              fixed
              inset-0
              z-[200]
              flex
              items-center
              justify-center
              px-6
            "

            initial={{
              opacity: 0,
              scale: 0.7,
            }}

            animate={{
              opacity: 1,
              scale: 1,
            }}

            exit={{
              opacity: 0,
              scale: 1.15,
            }}

            transition={{
              type: "spring",
              stiffness: 220,
              damping: 18,
            }}
          >
            {/* =================================================
                POPUP CARD

                Clicking inside this card does NOT close it.
                ================================================= */}

            <div
              onClick={(e) => {
                e.stopPropagation();
              }}

              className="
                relative
                max-w-md
                overflow-hidden
                rounded-3xl
                border
                border-white/30
                bg-black/60
                px-7
                py-6
                text-center
                shadow-2xl
                backdrop-blur-xl
              "
            >
              {/* Pink glow */}

              <div
                className="
                  absolute
                  -left-10
                  -top-10
                  h-24
                  w-24
                  rounded-full
                  bg-pink-400/20
                  blur-2xl
                "
              />

              {/* Star */}

              <div className="relative text-4xl">
                ⭐
              </div>

              {/* Message */}

              <p
                className="
                  relative
                  mt-3
                  font-heading
                  text-base
                  font-semibold
                  leading-7
                  text-white
                  md:text-lg
                "
              >
                {message}
              </p>

              {/* Counter */}

              <p
                className="
                  relative
                  mt-2
                  text-[10px]
                  uppercase
                  tracking-[0.25em]
                  text-white/50
                "
              >
                Star {found.length} / 10
              </p>

              {/* Small hint */}

              <p
                className="
                  relative
                  mt-4
                  text-[10px]
                  text-white/40
                "
              >
                Tap outside to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================
          MAGICAL FINALE
          =================================================== */}

      <AnimatePresence>
        {showFinale && (
          <MagicalFinale
            onClose={() => setShowFinale(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}