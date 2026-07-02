"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const lines = [
  "Tatuar não é sobre seguir tendência.",
  "É sobre técnica, tempo e respeito à pele.",
  "Comecei aos 19 anos, autodidata,",
  "entre agulhas artesanais e muita pesquisa.",
  "Hoje, 8 anos depois, sigo só duas linguagens:",
  "traço firme e preto absoluto.",
  "Old school e black work —",
  "o resto é ruído.",
];

export default function SobreQuote() {
  return (
    <section className="lg:h-[calc((100vh-24px)/2)]" style={{ scrollSnapAlign: "start" }}>
      <motion.div
        className="relative w-full lg:h-full min-h-[calc(100svh-24px)] lg:min-h-0 p-6 lg:p-10 flex flex-col overflow-hidden"
        style={{ backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      >
        {/* Accent corner element */}
        <motion.div
          className="hidden lg:block absolute lg:top-8 lg:right-8"
          initial={{ opacity: 0, scale: 0.88, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
        >
          <div style={{ width: 80, height: 80, border: "1px solid rgba(156,28,28,0.3)", borderRadius: "4px", position: "relative" }}>
            <div style={{ position: "absolute", inset: 8, border: "1px solid rgba(156,28,28,0.15)", borderRadius: "2px" }} />
            <div style={{ position: "absolute", inset: 16, border: "1px solid rgba(156,28,28,0.08)", borderRadius: "1px" }} />
          </div>
        </motion.div>

        {/* Label */}
        <motion.p variants={fadeUp} className="text-[13px] font-bold uppercase tracking-wider mb-8" style={{ color: "#e0524f", fontFamily: "var(--font-mono)" }}>
          Filosofia
        </motion.p>

        {/* Text block */}
        <div className="mt-auto max-w-[88%]">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(21px, 2.1vw, 31px)",
                fontWeight: 800,
                lineHeight: 1.38,
                color: i % 4 === 3 || i === 7 ? "rgba(255,255,255,0.3)" : "#f0f0f0",
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
