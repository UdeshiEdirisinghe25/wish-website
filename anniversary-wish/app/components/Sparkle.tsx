"use client";

interface SparkleProps {
  top: string;
  left: string;
  delay?: number;
  size?: number;
}

export default function Sparkle({ top, left, delay = 0, size = 16 }: SparkleProps) {
  return (
    <div
      className="absolute pointer-events-none select-none"
      style={{
        top,
        left,
        fontSize: size,
        animation: `twinkle ${2 + Math.random()}s ${delay}s ease-in-out infinite`,
      }}
    >
      ✨
    </div>
  );
}

export function SparkleField() {
  const sparkles = [
    { top: "5%", left: "8%", delay: 0, size: 20 },
    { top: "12%", left: "85%", delay: 1, size: 14 },
    { top: "25%", left: "5%", delay: 0.5, size: 12 },
    { top: "35%", left: "92%", delay: 1.5, size: 18 },
    { top: "60%", left: "3%", delay: 0.3, size: 16 },
    { top: "70%", left: "90%", delay: 0.8, size: 14 },
    { top: "88%", left: "10%", delay: 1.2, size: 20 },
    { top: "80%", left: "88%", delay: 0.4, size: 12 },
    { top: "50%", left: "96%", delay: 0.9, size: 16 },
    { top: "45%", left: "1%", delay: 1.8, size: 14 },
  ];

  return (
    <>
      {sparkles.map((s, i) => (
        <Sparkle key={i} {...s} />
      ))}
    </>
  );
}
