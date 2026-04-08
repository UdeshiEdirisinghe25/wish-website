"use client";

import { motion } from "framer-motion";

interface MemoryCardProps {
  emoji: string;
  title: string;
  description: string;
  color: string;
  rotate: number;
  index: number;
}

export default function MemoryCard({
  emoji,
  title,
  description,
  color,
  rotate,
  index,
}: MemoryCardProps) {
  return (
    <motion.div
  initial={{ opacity: 0, y: 40, rotate: rotate - 2 }}
  whileInView={{ opacity: 1, y: 0, rotate }}
  whileHover={{
    scale: 1.04,
    rotate: 0,
    zIndex: 20,
    boxShadow: "0 24px 60px rgba(244,63,94,0.2)",
  }}
  viewport={{ once: true }}
  transition={{ delay: index * 0.12, duration: 0.55, ease: "easeOut" }}
  className="rounded-2xl relative overflow-hidden"
  style={{
    background: "rgba(255,255,255,0.75)",
    border: "1px solid rgba(244,63,94,0.15)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    padding: "24px 28px",
    willChange: "transform",
  }}
>
  {/* Soft tinted blob */}
  <div
    className="absolute -top-8 -right-8 w-28 h-28 rounded-full pointer-events-none"
    style={{ background: color, opacity: 0.25, filter: "blur(24px)" }}
  />

  {/* Top accent bar */}
  <div
    className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
    style={{ background: color }}
  />

  {/* Content */}
  <div className="relative z-10 flex flex-col gap-3 mt-2">
    <span style={{ fontSize: "20px", lineHeight: 1 }}>{emoji}</span>

    <h3 className="font-display  leading-snug"
        style={{ color: "#be123c", fontSize: "20px", margin: 0 }}>
      {title}
    </h3>

    <p className="font-body leading-relaxed"
       style={{ color: "#44000b", fontSize: "16px", margin: 0 }}>
      {description}
    </p>
  </div>
</motion.div>
  );
}