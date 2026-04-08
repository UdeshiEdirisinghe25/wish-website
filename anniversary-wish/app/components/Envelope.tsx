"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EnvelopeProps {
  message: string;
}

export default function Envelope({ message }: EnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 48, width: "100%" }}>

      {/* Envelope */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            exit={{ scale: 0.8, opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            onClick={() => setIsOpen(true)}
            style={{ cursor: "pointer", position: "relative", userSelect: "none" }}
            whileHover={{ scale: 1.05, y: -8 } as any}
            whileTap={{ scale: 0.96 } as any}
          >
            {/* Pulse ring */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute",
                inset: -12,
                borderRadius: 20,
                border: "2px solid rgba(244,63,94,0.3)",
                pointerEvents: "none",
              }}
            />

            {/* Envelope box */}
            <div style={{
              width: 280,
              height: 190,
              borderRadius: 18,
              background: "linear-gradient(135deg, #ffe4e6, #fda4af)",
              boxShadow: "0 16px 48px rgba(244,63,94,0.3)",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              {/* Flap triangle top */}
              <div style={{
                position: "absolute",
                top: 0, left: 0, right: 0,
                height: 0,
                borderLeft: "140px solid transparent",
                borderRight: "140px solid transparent",
                borderTop: "95px solid #f43f5e",
              }} />

              {/* Left fold */}
              <div style={{
                position: "absolute",
                bottom: 0, left: 0,
                width: 0, height: 0,
                borderBottom: "190px solid rgba(253,164,175,0.5)",
                borderRight: "140px solid transparent",
              }} />

              {/* Right fold */}
              <div style={{
                position: "absolute",
                bottom: 0, right: 0,
                width: 0, height: 0,
                borderBottom: "190px solid rgba(254,205,211,0.5)",
                borderLeft: "140px solid transparent",
              }} />

              {/* Bottom fold */}
              <div style={{
                position: "absolute",
                bottom: 0, left: 0, right: 0,
                height: 0,
                borderLeft: "140px solid transparent",
                borderRight: "140px solid transparent",
                borderBottom: "90px solid rgba(251,113,133,0.25)",
              }} />

              {/* Seal emoji */}
              <div style={{
                position: "relative",
                zIndex: 10,
                fontSize: 44,
                marginTop: 40,
              }}>
                💌
              </div>
            </div>

            {/* Tap hint */}
            <motion.div
              animate={{ opacity: [0.7, 1, 0.7], y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                marginTop: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                background: "rgba(255,255,255,0.85)",
                border: "1px solid rgba(251,113,133,0.3)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                borderRadius: 999,
                padding: "7px 20px",
              }}
            >
              <span style={{ fontSize: 14 }}>💌</span>
              <span style={{
                fontFamily: "var(--font-script, cursive)",
                color: "#fb7185",
                fontSize: 15,
              }}>tap to open</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Letter */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            style={{
              width: "100%",
              borderRadius: 24,
              padding: "36px 32px",
              position: "relative",
              overflow: "hidden",
              background: "rgba(255,252,250,0.95)",
              border: "1px solid rgba(251,113,133,0.25)",
              boxShadow: "0 20px 60px rgba(244,63,94,0.15)",
            }}
          >
            {/* Corner glows */}
            <div style={{
              position: "absolute", top: -30, right: -30,
              width: 140, height: 140, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(244,63,94,0.1), transparent 70%)",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", bottom: -30, left: -30,
              width: 140, height: 140, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(244,114,182,0.08), transparent 70%)",
              pointerEvents: "none",
            }} />

            {/* Ruled lines */}
            <div style={{ position: "absolute", inset: 0, paddingTop: 64, pointerEvents: "none" }}>
              {Array.from({ length: 14 }).map((_, i) => (
                <div key={i} style={{ height: 32, borderBottom: "1px solid rgba(251,113,133,0.1)" }} />
              ))}
            </div>

            <div style={{ position: "relative", zIndex: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                <div style={{ flex: 1, height: 1, background: "rgba(251,113,133,0.2)" }} />
                <span style={{ fontSize: 16 }}>💕</span>
                <div style={{ flex: 1, height: 1, background: "rgba(251,113,133,0.2)" }} />
              </div>

              <p style={{
                fontFamily: "var(--font-script, cursive)",
                color: "#fb7185",
                fontSize: "clamp(18px, 3vw, 22px)",
                margin: "0 0 16px",
              }}>
                My dearest love, 💕
              </p>

              <p style={{
                fontFamily: "var(--font-body, serif)",
                color: "#9f1239",
                fontSize: "clamp(13px, 2vw, 15px)",
                lineHeight: 2,
                whiteSpace: "pre-line",
                margin: "0 0 28px",
              }}>
                {message}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{ flex: 1, height: 1, background: "rgba(251,113,133,0.2)" }} />
                <span style={{ fontSize: 16 }}>💕</span>
                <div style={{ flex: 1, height: 1, background: "rgba(251,113,133,0.2)" }} />
              </div>

              <p style={{
                fontFamily: "var(--font-script, cursive)",
                color: "#e11d48",
                fontSize: "clamp(16px, 2.5vw, 20px)",
                textAlign: "right",
                margin: "0 0 24px",
              }}>
                Forever yours, Lava Cake :)
              </p>

              <div style={{ textAlign: "center" }}>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  whileHover={{ scale: 1.05 } as any}
                  whileTap={{ scale: 0.95 } as any}
                  style={{
                    background: "linear-gradient(135deg, #fb7185, #f43f5e)",
                    color: "white",
                    border: "none",
                    borderRadius: 999,
                    padding: "9px 28px",
                    fontSize: 14,
                    cursor: "pointer",
                    fontFamily: "var(--font-script, cursive)",
                    boxShadow: "0 4px 16px rgba(244,63,94,0.25)",
                  }}
                >
                  seal it back 💌
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}