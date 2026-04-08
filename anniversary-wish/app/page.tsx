"use client";

import { motion } from "framer-motion";
import FloatingHearts from "./components/FloatingHearts";
import { SparkleField } from "./components/Sparkle";
import MemoryCard from "./components/MemoryCard";
import Envelope from "./components/Envelope";
import LoveTimer from "./components/LoveTimer";
import ReasonsILoveYou from "./components/ReasonsILoveYou";

const memories = [
  {
    emoji: "🌅",
    title: "Our First Date",
    description: "We fisrt met at Saman Dewale and it was a best day of my life💕",
    color: "#f43f5e",
    rotate: -2,
  },
  {
    emoji: "🎂",
    title: "Celebrations Together",
    description: "Every birthday, every little win, better because you were right there beside me. And your surprise for my birthday is neveer forgotten 🥹",
    color: "#ff6b9d",
    rotate: 1.5,
  },
  {
    emoji: "🌧️",
    title: "Rainy Day Cuddles",
    description: "Wrapped in blankets, rain on the window, nowhere else I'd rather be in the world.",
    color: "#a855f7",
    rotate: -1,
  },
  {
    emoji: "🌍",
    title: "Adventures Together",
    description: "All the 99n berenna giya moments you handled like a pro, if not we're not here anymore 😂",
    color: "#06b6d4",
    rotate: 2,
  },
  {
    emoji: "🍝",
    title: "Tea Time Together",
    description: "I like your delicious tea, But I don't tell you always because oya Uda yanawane 😌😏",
    color: "#f59e0b",
    rotate: -1.5,
  },
  {
    emoji: "🌙",
    title: "Late Night Talks",
    description: "2 AM conversations about dreams, fears, and everything in between. My favourite hours.",
    color: "#8b5cf6",
    rotate: 1,
  },
];

const loveLetterMessage = `Every single day with you feels like the most beautiful dream I never want to wake up from.

From the way you laugh at your own jokes before the punchline, to how you hold my hand just a little tighter when I need it most — you are, without doubt, my favourite person on this entire planet.

You have filled my life with colours I didn't even know existed. You make the ordinary feel extraordinary, and the difficult feel possible.

On this anniversary, I want you to know: choosing you, every single day, is the easiest and the best decision I've ever made.

Thank you for your patience, your love, your laughter, and your heart.

Here's to us — to every moment we've shared, and to all the beautiful ones still ahead. 🌹`;

export default function Home() {
  return (
    <main className="anniversary-page min-h-screen bg-petal-gradient relative overflow-hidden">
      <FloatingHearts />
      <SparkleField />

      {/* ── HERO SECTION ── */}
<section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden">

  {/* Floating background hearts */}
  {["💗","💓","🌸","💞","✨","💕","🌷","💖"].map((h, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 60 }}
      animate={{
        opacity: [0, 0.4, 0],
        y: [-20, -120 - i * 30],
        x: [0, (i % 2 === 0 ? 1 : -1) * (20 + i * 8)],
      }}
      transition={{
        delay: i * 0.6,
        duration: 5 + i * 0.4,
        repeat: Infinity,
        repeatDelay: i * 0.3,
        ease: "easeOut",
      }}
      style={{
        position: "absolute",
        bottom: "10%",
        left: `${12 + i * 10}%`,
        fontSize: 18 + (i % 3) * 6,
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      {h}
    </motion.span>
  ))}

  {/* Main heart */}
  <motion.div
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
    style={{ marginBottom: 24, position: "relative" }}
  >
    <motion.div
      animate={{ scale: [1, 1.08, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      style={{ fontSize: "clamp(72px, 14vw, 50px)", lineHeight: 1, filter: "drop-shadow(0 8px 10px rgba(244,63,94,0.35))" }}
    >
     💞🎀
    </motion.div>
    {/* Ring pulse */}
    <motion.div
      animate={{ scale: [1, 1.6], opacity: [0.4, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        border: "2px solid rgba(244,63,94,0.3)",
        pointerEvents: "none",
      }}
    />
  </motion.div>

  {/* For my one and only */}
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4, duration: 0.8 }}
    style={{
      fontFamily: "var(--font-script, cursive)",
      color: "#fb7185",
      fontSize: "clamp(18px, 3vw, 26px)",
      marginBottom: 12,
      letterSpacing: "0.02em",
    }}
  >
    For my one and only Mi Amor 🌸
  </motion.p>

  {/* Happy Anniversary */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.6, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
    style={{ marginBottom: 16, position: "relative" }}
  >
    <h1
      className="text-shimmer"
      style={{
        fontFamily: "var(--font-display, serif)",
        fontWeight: 800,
        fontSize: "clamp(36px, 8vw, 80px)",
        lineHeight: 1.1,
        letterSpacing: "-0.02em",
      }}
    >
      Happy Anniversary
    </h1>
    {/* Underline accent */}
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
      style={{
        height: 3,
        borderRadius: 99,
        background: "linear-gradient(90deg, transparent, #fb7185, #f43f5e, transparent)",
        marginTop: 6,
        transformOrigin: "center",
      }}
    />
  </motion.div>

  {/* My Love */}
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.9, duration: 0.8 }}
    style={{
      fontFamily: "var(--font-display, serif)",
      fontStyle: "italic",
      color: "#e11d48",
      fontSize: "clamp(20px, 3.5vw, 30px)",
      marginBottom: 28,
    }}
  >
    My Love 💕
  </motion.p>

  {/* Body quote */}
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1.2, duration: 0.9 }}
    style={{
      background: "rgba(255,255,255,0.55)",
      border: "1px solid rgba(251,113,133,0.25)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      borderRadius: 999,
      padding: "14px 32px",
      maxWidth: 440,
    }}
  >
    <p
      style={{
        fontFamily: "var(--font-body, serif)",
        color: "#be123c",
        fontSize: "clamp(14px, 2vw, 17px)",
        lineHeight: 1.7,
        margin: 0,
      }}
    >
      Today, tomorrow, and every day after,<br />
      <em>it's always going to be you.</em>
    </p>
  </motion.div>

  {/* Scroll nudge */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2, duration: 1 }}
    style={{ marginTop: 48 }}
  >
    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      style={{ color: "#fda4af", fontSize: 22 }}
    >
      ↓
    </motion.div>
  </motion.div>

</section>

      {/* ── TIMER SECTION ── */}
<section className="relative z-10 py-24 px-6 sm:px-8 lg:px-10 overflow-hidden">

  {/* Soft background orbits */}
  {[...Array(3)].map((_, i) => (
    <motion.div
      key={i}
      animate={{ rotate: 360 }}
      transition={{ duration: 18 + i * 6, repeat: Infinity, ease: "linear" }}
      style={{
        position: "absolute",
        width: 300 + i * 120,
        height: 300 + i * 120,
        borderRadius: "50%",
        border: `1px solid rgba(251,113,133,${0.06 - i * 0.015})`,
        top: "50%",
        left: "50%",
        transform: "translate(-50%,-50%)",
        pointerEvents: "none",
      }}
    />
  ))}

  <div className="max-w-3xl mx-auto relative z-10">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-14"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: 44, marginBottom: 12, display: "inline-block" }}
      >
        🕰️
      </motion.div>
      <span
        style={{
          fontFamily: "var(--font-script, cursive)",
          color: "#fb7185",
          fontSize: "clamp(18px, 3vw, 24px)",
          display: "block",
          marginBottom: 8,
        }}
      >
        We've been together for
      </span>
      <h2
        style={{
          fontFamily: "var(--font-display, serif)",
          fontWeight: 800,
          fontSize: "clamp(28px, 6vw, 48px)",
          color: "#be123c",
          lineHeight: 1.2,
          margin: 0,
        }}
      >
        Every Beautiful Moment
      </h2>
      {/* Underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        style={{
          height: 3,
          borderRadius: 99,
          background: "linear-gradient(90deg, transparent, #fb7185, #f43f5e, transparent)",
          marginTop: 10,
          transformOrigin: "center",
        }}
      />
    </motion.div>

    {/* Timer card */}
    <motion.div
      initial={{ opacity: 0, scale: 0.93, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
      style={{
        background: "rgba(255,255,255,0.6)",
        border: "1px solid rgba(251,113,133,0.2)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRadius: 28,
        padding: "40px 32px",
        boxShadow: "0 8px 48px rgba(244,63,94,0.1)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Inner glow corners */}
      <div style={{
        position: "absolute", top: -40, right: -40,
        width: 160, height: 160, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(244,63,94,0.12), transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: -40, left: -40,
        width: 160, height: 160, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(244,63,94,0.08), transparent 70%)",
        pointerEvents: "none",
      }} />

      <LoveTimer />
    </motion.div>

    {/* Footer line */}
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.6, duration: 0.8 }}
      style={{
        textAlign: "center",
        marginTop: 28,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      }}
    >
      <motion.span
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: 18 }}
      >
        💞
      </motion.span>
      <span
        style={{
          fontFamily: "var(--font-script, cursive)",
          color: "#fb7185",
          fontSize: "clamp(16px, 2.5vw, 22px)",
        }}
      >
        ...and counting, forever
      </span>
      <motion.span
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        style={{ fontSize: 18 }}
      >
        💞
      </motion.span>
    </motion.div>

  </div>
</section>

      {/* ── MEMORIES SECTION ── */}
<section className="relative z-10 py-24 px-6 md:px-20 overflow-hidden">

  {/* Floating background deco */}
  {["📷","🎞️","🌸","💕","✨","📸"].map((p, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 0.3, 0],
        y: -160,
        x: (i % 2 === 0 ? 1 : -1) * (10 + i * 8),
      }}
      transition={{
        delay: i * 1.1,
        duration: 7 + i * 0.4,
        repeat: Infinity,
        repeatDelay: i * 0.5,
        ease: "easeOut",
      }}
      style={{
        position: "absolute",
        bottom: "8%",
        left: `${6 + i * 15}%`,
        fontSize: 22,
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      {p}
    </motion.span>
  ))}

  <div className="max-w-5xl mx-auto relative z-10">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-16"
    >
      <motion.div
        animate={{ rotate: [0, -8, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: 44, marginBottom: 12, display: "inline-block" }}
      >
        📸
      </motion.div>

      <span style={{
        fontFamily: "var(--font-script, cursive)",
        color: "#fb7185",
        fontSize: "clamp(18px, 3vw, 24px)",
        display: "block",
        marginBottom: 8,
      }}>
        A little scrapbook of
      </span>

      <h2 style={{
        fontFamily: "var(--font-display, serif)",
        fontWeight: 800,
        fontSize: "clamp(28px, 6vw, 48px)",
        color: "#be123c",
        margin: "0 0 12px",
      }}>
        Our Favourite Memories
      </h2>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }}
        style={{
          height: 3,
          borderRadius: 99,
          background: "linear-gradient(90deg, transparent, #fb7185, #f43f5e, transparent)",
          transformOrigin: "center",
          maxWidth: 320,
          margin: "0 auto",
        }}
      />
    </motion.div>

    {/* Cards grid */}
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
      gap: 28,
      alignItems: "start",
    }}>
      {memories.map((memory, i) => (
        <motion.div
          key={i}
          style={{ marginTop: i % 2 !== 0 ? 36 : 0 }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <MemoryCard {...memory} index={i} />
        </motion.div>
      ))}
    </div>

    {/* Footer tag */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5, duration: 0.8 }}
      style={{
        textAlign: "center",
        marginTop: 52,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      }}
    >
      <motion.span
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: 18 }}
      >
        💕
      </motion.span>
      <span style={{
        fontFamily: "var(--font-script, cursive)",
        color: "#fb7185",
        fontSize: "clamp(15px, 2.5vw, 20px)",
      }}>
        each one a treasure, every moment with you
      </span>
      <motion.span
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        style={{ fontSize: 18 }}
      >
        💕
      </motion.span>
    </motion.div>

  </div>
</section>

      {/* ── REASONS SECTION ── */}
<section className="relative z-10 py-20 px-6 sm:px-8 lg:px-10">
  <div className="max-w-5xl mx-auto">
   <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className="text-center mb-12"
>
  <motion.div
    animate={{ scale: [1, 1.12, 1] }}
    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
    style={{ fontSize: 48, marginBottom: 12, display: "inline-block",
      filter: "drop-shadow(0 8px 20px rgba(244,63,94,0.3))" }}
  >
    💝
  </motion.div>

  <span style={{
    fontFamily: "var(--font-script, cursive)",
    color: "#fb7185",
    fontSize: "clamp(18px, 3vw, 24px)",
    display: "block",
    marginBottom: 8,
  }}>
    just some of the
  </span>

  <h2 style={{
    fontFamily: "var(--font-display, serif)",
    fontWeight: 800,
    fontSize: "clamp(28px, 6vw, 48px)",
    color: "#be123c",
    margin: "0 0 12px",
  }}>
    Reasons I Love You
  </h2>

  <motion.div
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true }}
    transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }}
    style={{
      height: 3,
      borderRadius: 99,
      background: "linear-gradient(90deg, transparent, #fb7185, #f43f5e, transparent)",
      transformOrigin: "center",
      maxWidth: 300,
      margin: "0 auto 8px",
    }}
  />

  <motion.p
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: 0.6, duration: 0.8 }}
    style={{
      fontFamily: "var(--font-body, serif)",
      color: "#fda4af",
      fontSize: "clamp(13px, 2vw, 15px)",
      fontStyle: "italic",
      margin: "8px 0 0",
    }}
  >
    tap each one to unwrap a little piece of my heart 🌸
  </motion.p>
</motion.div>
    <div className="max-w-xl mx-auto">
      <ReasonsILoveYou />
    </div>
  </div>
</section>

      {/* ── LOVE LETTER SECTION ── */}
<section className="relative z-10 py-24 px-6 sm:px-8 lg:px-10 overflow-hidden">

  {/* Floating petals */}
  {["🌸","🌷","✨","💮","🌸"].map((p, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: [0, 0.5, 0], y: -180, x: (i % 2 === 0 ? 1 : -1) * 30 }}
      transition={{ delay: i * 1.2, duration: 6, repeat: Infinity, repeatDelay: i * 0.8, ease: "easeOut" }}
      style={{
        position: "absolute",
        bottom: "5%",
        left: `${10 + i * 18}%`,
        fontSize: 18,
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      {p}
    </motion.span>
  ))}

  <div className="max-w-5xl mx-auto relative z-10">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >
      <span style={{
        fontFamily: "var(--font-script, cursive)",
        color: "#fb7185",
        fontSize: "clamp(18px, 3vw, 24px)",
        display: "block",
        marginBottom: 8,
      }}>
        a little note from my heart
      </span>

      <h2 style={{
        fontFamily: "var(--font-display, serif)",
        fontWeight: 800,
        fontSize: "clamp(28px, 6vw, 48px)",
        color: "#be123c",
        margin: "0 0 10px",
      }}>
        A Letter For You 💌
      </h2>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        style={{
          height: 3,
          borderRadius: 99,
          background: "linear-gradient(90deg, transparent, #fb7185, #f43f5e, transparent)",
          transformOrigin: "center",
          maxWidth: 320,
          margin: "0 auto",
        }}
      />
    </motion.div>

    {/* Envelope */}
    <div className="max-w-xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
      >
        <Envelope message={loveLetterMessage} />
      </motion.div>
    </div>

  </div>
</section>

      {/* ── CLOSING SECTION ── */}
<section className="relative z-10 py-28 px-6 sm:px-8 lg:px-10 text-center overflow-hidden">

  {/* Floating petals */}
  {["🌸","🌷","💮","✨","🌸","💕","🌷","✨"].map((p, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 0 }}
      animate={{
        opacity: [0, 0.45, 0],
        y: -200,
        x: (i % 2 === 0 ? 1 : -1) * (15 + i * 6),
      }}
      transition={{
        delay: i * 0.9,
        duration: 6 + i * 0.5,
        repeat: Infinity,
        repeatDelay: i * 0.6,
        ease: "easeOut",
      }}
      style={{
        position: "absolute",
        bottom: "5%",
        left: `${8 + i * 11}%`,
        fontSize: 20 + (i % 3) * 4,
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      {p}
    </motion.span>
  ))}

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
    className="max-w-2xl mx-auto relative z-10"
  >

    {/* Emoji */}
    <motion.div
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      style={{ fontSize: 72, marginBottom: 20, display: "inline-block",
        filter: "drop-shadow(0 8px 24px rgba(244,63,94,0.3))" }}
    >
      👩‍❤️‍👨
    </motion.div>

    {/* Heading */}
    <h2 style={{
      fontFamily: "var(--font-display, serif)",
      fontWeight: 800,
      fontSize: "clamp(32px, 7vw, 60px)",
      color: "#be123c",
      lineHeight: 1.15,
      marginBottom: 8,
    }}>
      Here's to Us
    </h2>

    {/* Animated underline */}
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }}
      style={{
        height: 3,
        borderRadius: 99,
        background: "linear-gradient(90deg, transparent, #fb7185, #f43f5e, transparent)",
        transformOrigin: "center",
        maxWidth: 280,
        margin: "0 auto 32px",
      }}
    />

    {/* Quote card */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3, duration: 0.8 }}
      style={{
        background: "rgba(255,255,255,0.6)",
        border: "1px solid rgba(251,113,133,0.22)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: 20,
        padding: "24px 32px",
        marginBottom: 40,
        position: "relative",
      }}
    >
      {/* Quote marks */}
      <span style={{
        position: "absolute", top: -18, left: 24,
        fontSize: 72, lineHeight: 1,
        color: "rgba(251,113,133,0.2)",
        fontFamily: "Georgia, serif",
        userSelect: "none",
      }}>"</span>
      <p style={{
        fontFamily: "var(--font-body, serif)",
        color: "#9f1239",
        fontSize: "clamp(15px, 2.5vw, 19px)",
        lineHeight: 1.8,
        fontStyle: "italic",
        margin: 0,
        position: "relative",
        zIndex: 1,
      }}>
        In all the world, there is no heart for me like yours.
        In all the world, there is no love for you like mine.
      </p>
    </motion.div>

    {/* Floating image */}
    <motion.div
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.04 }}
      style={{ display: "inline-block", marginBottom: 36 }}
    >
      <img
        src="/anniversary.PNG"
        alt="Anniversary"
        style={{
          width: "clamp(200px, 55%, 320px)",
          objectFit: "cover",
          mixBlendMode: "multiply",
          filter: "drop-shadow(0 20px 40px rgba(244,63,94,0.28))",
        }}
      />
    </motion.div>

    {/* Footer line */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.6 }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        flexWrap: "wrap",
      }}
    >
      <motion.span
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: 18 }}
      >
        🌹
      </motion.span>
      <span style={{
        fontFamily: "var(--font-script, cursive)",
        color: "#fb7185",
        fontSize: "clamp(15px, 2.5vw, 20px)",
      }}>
        Made for you with love in my heart
      </span>
      <motion.span
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        style={{ fontSize: 18 }}
      >
        🌹
      </motion.span>
    </motion.div>

  </motion.div>
</section>
      {/* Bottom padding */}
      <div className="h-20" />
    </main>
  );
}
