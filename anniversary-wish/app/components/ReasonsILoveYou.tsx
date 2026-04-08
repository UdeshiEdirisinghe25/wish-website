"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reasons = [
  { emoji: "😊", text: "Your smile that lights up my entire world" },
  { emoji: "🤗", text: "The way you hug me and make everything feel safe" },
  { emoji: "😂", text: "How you make me laugh even on my worst days" },
  { emoji: "💪", text: "Your strength and how you inspire me every day" },
  { emoji: "💛", text: "Your kind heart that loves so deeply and purely" },
  { emoji: "🌙", text: "Our late night talks that go on till the stars fade" },
  { emoji: "🍕", text: "How excited you get about your favourite Lava Cake" },
  { emoji: "✨", text: "Simply everything about you! You are my everything" },
];

export default function ReasonsILoveYou() {
  const [revealed, setRevealed] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);
  const [bursting, setBursting] = useState(false);

  const allRevealed = current >= reasons.length;

  const revealNext = () => {
    if (!allRevealed) {
      setBursting(true);
      setTimeout(() => setBursting(false), 400);
      setRevealed((prev) => [...prev, current]);
      setCurrent((prev) => prev + 1);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg mx-auto">
      {/* Progress dots */}
      <div className="flex gap-2 mb-1">
        {reasons.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: revealed.includes(i) ? 1 : 0.7,
              background: revealed.includes(i) ? "#fb7185" : "#fecdd3",
            }}
            transition={{ duration: 0.3 }}
            className="w-2 h-2 rounded-full"
          />
        ))}
      </div>

      {/* Cards stack */}
      <div className="w-full flex flex-col gap-3">
        <AnimatePresence>
          {revealed.map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: -20, scale: 0.92, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              style={{
                background: "rgba(255,255,255,0.72)",
                border: "1px solid rgba(251,113,133,0.2)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderRadius: "18px",
                padding: "14px 20px",
                boxShadow: "0 4px 24px rgba(244,63,94,0.08)",
              }}
              className="flex items-center gap-4"
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#ffe4e6,#fce7f3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: 22,
                }}
              >
                {reasons[i].emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  style={{
                    color: "#9f1239",
                    fontSize: "14px",
                    lineHeight: 1.6,
                    margin: 0,
                    fontFamily: "var(--font-body, serif)",
                  }}
                >
                  {reasons[i].text}
                </p>
              </div>
              <span style={{ color: "#fda4af", fontSize: 13, flexShrink: 0 }}>
                #{i + 1}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Placeholder */}
        {!allRevealed && (
          <motion.div
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              border: "1.5px dashed #fda4af",
              borderRadius: "18px",
              padding: "14px 20px",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#fff1f2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: 20,
              }}
            >
              💕
            </div>
            <p style={{ color: "#9b0113", fontSize: "16px", margin: 0, fontStyle: "italic" }}>
              {current === 0 ? "Tap below to reveal your first reason…" : "There's more — keep tapping…"}
            </p>
          </motion.div>
        )}
      </div>

      {/* Button / Completion */}
      {!allRevealed ? (
        <motion.button
          onClick={revealNext}
          whileHover={{ scale: 1.06, boxShadow: "0 12px 40px rgba(244,63,94,0.35)" }}
          whileTap={{ scale: 0.93 }}
          animate={bursting ? { scale: [1, 1.15, 0.97, 1] } : {}}
          transition={{ duration: 0.35 }}
          style={{
            marginTop: 8,
            padding: "13px 40px",
            background: "linear-gradient(135deg, #fb7185, #f43f5e, #e879a0)",
            color: "white",
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
            fontFamily: "var(--font-script, cursive)",
            boxShadow: "0 8px 28px rgba(244,63,94,0.3)",
            letterSpacing: "0.02em",
          }}
        >
          Reveal reason #{revealed.length + 1} 💖
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="text-center mt-2"
          style={{
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(251,113,133,0.25)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            borderRadius: 24,
            padding: "28px 36px",
            marginBottom: 24,
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>💝</div>
          <p
            style={{
              fontFamily: "var(--font-script, cursive)",
              color: "#e11d48",
              fontSize: "20px",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            And a million more reasons<br />I can't put into words…
          </p>
        </motion.div>
      )}
    </div>
  );
}