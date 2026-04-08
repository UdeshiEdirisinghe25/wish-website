"use client";

import { useEffect, useState } from "react";

interface FloatingHeart {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  emoji: string;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    const emojis = ["❤️", "💕", "💖", "💗", "💝", "🌸", "✨", "💫", "🌹", "💞"];
    const generated: FloatingHeart[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 12,
      duration: 10 + Math.random() * 8,
      size: 14 + Math.random() * 20,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-0 select-none"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animation: `drift ${heart.duration}s ${heart.delay}s linear infinite`,
            opacity: 0,
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  );
}
