"use client";

import { motion } from "framer-motion";

interface TickerProps {
  items: string[];
  bg: string;
  color: string;
  duration?: number;
}

const Diamond = ({ color }: { color: string }) => (
  <svg width="6" height="6" viewBox="0 0 6 6" className="mx-4 flex-shrink-0">
    <path d="M3 0L6 3L3 6L0 3Z" fill={color} />
  </svg>
);

const TICKER_REPEATS = 6;

export default function Ticker({ items, bg, color, duration = 24 }: TickerProps) {
  const repeated = Array.from({ length: TICKER_REPEATS }).flatMap(() => items);

  return (
    <div
      className="overflow-hidden py-2.5 flex items-center"
      style={{ backgroundColor: bg, borderRadius: "4px" }}
    >
      <motion.div
        className="flex items-center whitespace-nowrap"
        animate={{ x: ["0%", `-${100 / TICKER_REPEATS}%`] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className="text-[15px] font-semibold tracking-widest uppercase"
              style={{ color, fontFamily: "var(--font-mono)" }}
            >
              {item}
            </span>
            <Diamond color={color} />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
