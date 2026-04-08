"use client";

import { useEffect, useState } from "react";

interface TimeUnit {
  value: number;
  label: string;
  emoji: string;
}

// Set your anniversary start date here
const ANNIVERSARY_DATE = new Date("2023-03-28T00:00:00");

function calcTime() {
  const now = new Date();
  const diff = now.getTime() - ANNIVERSARY_DATE.getTime();

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 31);
  const years = Math.floor(months / 12);

  return {
    years,
    months: months % 12,
    days: days % 30,
    hours: hours % 24,
    minutes: minutes % 60,
    seconds: seconds % 60,
  };
}

export default function LoveTimer() {
  const [time, setTime] = useState(calcTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calcTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const units: TimeUnit[] = [
    { value: time.years, label: "Years", emoji: "🌟" },
    { value: time.months, label: "Months", emoji: "🌙" },
    { value: time.days, label: "Days", emoji: "☀️" },
    { value: time.hours, label: "Hours", emoji: "⏰" },
    { value: time.minutes, label: "Minutes", emoji: "💫" },
    { value: time.seconds, label: "Seconds", emoji: "❤️" },
  ];

  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="glass-card rounded-2xl p-4 text-center flex flex-col items-center gap-1"
        >
          <span className="text-xl">{unit.emoji}</span>
          <span className="font-display text-2xl sm:text-3xl font-bold text-rose-600 tabular-nums">
            {String(unit.value).padStart(2, "0")}
          </span>
          <span className="font-body text-rose-400 text-xs uppercase tracking-wide">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
