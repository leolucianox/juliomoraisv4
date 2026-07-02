"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const PEEK = 22;

const CARDS = [
  {
    color: "#111111",
    border: "rgba(156,28,28,0.15)",
    accent: "#e0524f",
    text: "Porque cada traço é feito à mão, sem pressa.",
    subtext: "Sem máquina automática, sem atalho — cada linha nasce da mão e da experiência.",
  },
  {
    color: "#3c1010",
    border: "rgba(150,40,40,0.25)",
    accent: "#f0f0f0",
    text: "Porque tradição e técnica andam juntas.",
    subtext: "Old school não é sobre nostalgia, é sobre disciplina que atravessa décadas.",
  },
  {
    color: "#0d0d0d",
    border: "rgba(156,28,28,0.1)",
    accent: "#e0524f",
    text: "Porque tatuagem boa dura a vida toda.",
    subtext: "Traço firme, preto absoluto e cuidado pós-tattoo pra envelhecer bem com você.",
  },
];

function CircleProgress({ activeIdx, total }: { activeIdx: number; total: number }) {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const pct = (activeIdx + 1) / total;
  const offset = circ * (1 - pct);

  return (
    <svg width="52" height="52" viewBox="0 0 52 52">
      <circle cx="26" cy="26" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
      <circle
        cx="26"
        cy="26"
        r={r}
        fill="none"
        stroke="#9c1c1c"
        strokeWidth="2.5"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 26 26)"
        style={{ transition: "stroke-dashoffset 0.55s cubic-bezier(0.4,0,0.2,1)" }}
      />
    </svg>
  );
}

export default function SobreStack() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const card2Y = useTransform(scrollYProgress, [0.15, 0.45], ["100%", "0%"]);
  const card3Y = useTransform(scrollYProgress, [0.5, 0.8], ["100%", "0%"]);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      if (v < 0.45) setActiveIdx(0);
      else if (v < 0.8) setActiveIdx(1);
      else setActiveIdx(2);
    });
  }, [scrollYProgress]);

  return (
    <div
      ref={wrapperRef}
      style={{ height: "300vh", scrollSnapAlign: "start" }}
    >
      <div
        className="sticky flex flex-col gap-3 overflow-hidden"
        style={{ top: "12px", height: "calc(100vh - 24px)" }}
      >
        {/* Title area */}
        <div className="relative flex items-center justify-start lg:justify-center py-2 pt-14 lg:pt-2 px-6 lg:px-0 flex-shrink-0">
          <h2
            className="font-extrabold tracking-tight text-left lg:text-center"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 4vw, 60px)", color: "#f0f0f0" }}
          >
            Por que é diferente
          </h2>
        </div>

        {/* Cards container */}
        <div className="relative flex-1 min-h-0 overflow-hidden" style={{ borderRadius: "4px" }}>
          {/* Card 1 */}
          <div
            className="absolute inset-0 p-6 lg:p-10 flex flex-col"
            style={{ backgroundColor: CARDS[0].color, borderRadius: "4px", border: `1px solid ${CARDS[0].border}`, zIndex: 1 }}
          >
            <p
              className="font-extrabold"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 2.4vw, 38px)", maxWidth: "65%", lineHeight: 1.2, color: CARDS[0].accent }}
            >
              {CARDS[0].text}
            </p>
            <p
              className="font-extrabold mt-4"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 2.4vw, 38px)", maxWidth: "65%", lineHeight: 1.2, color: CARDS[0].accent }}
            >
              {CARDS[0].subtext}
            </p>
          </div>

          {/* Card 2 */}
          <motion.div
            className="absolute left-0 right-0 bottom-0 p-6 lg:p-10 flex flex-col"
            style={{ top: PEEK, backgroundColor: CARDS[1].color, borderRadius: "4px", border: `1px solid ${CARDS[1].border}`, zIndex: 2, y: card2Y }}
          >
            <p
              className="font-extrabold"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 2.4vw, 38px)", maxWidth: "65%", lineHeight: 1.2, color: CARDS[1].accent }}
            >
              {CARDS[1].text}
            </p>
            <p
              className="font-extrabold mt-4"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 2.4vw, 38px)", maxWidth: "65%", lineHeight: 1.2, color: CARDS[1].accent }}
            >
              {CARDS[1].subtext}
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            className="absolute left-0 right-0 bottom-0 p-6 lg:p-10 flex flex-col"
            style={{ top: PEEK * 2, backgroundColor: CARDS[2].color, borderRadius: "4px", border: `1px solid ${CARDS[2].border}`, zIndex: 3, y: card3Y }}
          >
            <p
              className="font-extrabold"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 2.4vw, 38px)", maxWidth: "65%", lineHeight: 1.2, color: CARDS[2].accent }}
            >
              {CARDS[2].text}
            </p>
            <p
              className="font-extrabold mt-4"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 2.4vw, 38px)", maxWidth: "65%", lineHeight: 1.2, color: CARDS[2].accent }}
            >
              {CARDS[2].subtext}
            </p>
          </motion.div>

          {/* Circle progress */}
          <div className="absolute bottom-8 right-8 z-10 pointer-events-none">
            <CircleProgress activeIdx={activeIdx} total={CARDS.length} />
          </div>
        </div>
      </div>
    </div>
  );
}
