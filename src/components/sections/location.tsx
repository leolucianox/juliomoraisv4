"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Location() {
  return (
    <section
      className="relative w-full overflow-hidden flex flex-col lg:flex-row lg:h-[calc((100vh-24px)*0.6)]"
      style={{ backgroundColor: "#111111", scrollSnapAlign: "start", borderRadius: "4px" }}
    >
      {/* Left: Text */}
      <motion.div
        className="flex flex-col justify-center px-8 py-10 lg:px-12 lg:py-16 w-full lg:w-[44%]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeUp} className="mb-8">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-bold"
            style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "#888888", borderRadius: "4px", fontFamily: "var(--font-mono)" }}
          >
            Onde estou
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="leading-[0.98] mb-6"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 3.5vw, 52px)",
            fontWeight: 800,
            color: "#f0f0f0",
          }}
        >
          Visite o estúdio
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="leading-relaxed mb-10"
          style={{ fontSize: "clamp(16px, 1.1vw, 19px)", maxWidth: "380px", color: "#888888" }}
        >
          Estúdio próprio na Vila Madalena, São Paulo. Chega com a ideia — ou sem ela — e sai com uma tatuagem que vai durar a vida toda.
        </motion.p>

        <motion.p variants={fadeUp} className="text-[15px] font-bold mb-4" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-mono)" }}>
          Horário de atendimento
        </motion.p>

        <motion.div variants={fadeUp} className="flex items-center gap-3">
          <button
            className="flex-1 px-4 py-2.5 text-[14px] font-bold whitespace-nowrap"
            style={{ backgroundColor: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "#f0f0f0", borderRadius: "4px" }}
          >
            Ter–Sáb, 11h–20h
          </button>
          <a
            href="/contato"
            className="flex-1 px-4 py-2.5 text-[14px] font-bold whitespace-nowrap text-center"
            style={{ backgroundColor: "#9c1c1c", color: "#f0f0f0", borderRadius: "4px" }}
          >
            Entre em contato
          </a>
        </motion.div>
      </motion.div>

      {/* Right: Map */}
      <div className="flex-1 relative overflow-hidden m-3 min-h-[300px] lg:min-h-0" style={{ borderRadius: "4px" }}>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 600 700"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="600" height="700" fill="#0d0d0d" />
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={20 + i * 30} x2="600" y2={20 + i * 30}
              stroke="#fff" strokeWidth={i % 5 === 0 ? 1 : 0.5} opacity="0.06" />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`v-${i}`} x1={15 + i * 31} y1="0" x2={15 + i * 31} y2="700"
              stroke="#fff" strokeWidth={i % 4 === 0 ? 1 : 0.5} opacity="0.06" />
          ))}
          {[
            [50, 60, 95, 50], [180, 60, 80, 50], [300, 60, 105, 50], [440, 60, 90, 50],
            [50, 150, 70, 48], [165, 150, 110, 48], [320, 150, 85, 48],
            [50, 250, 130, 52], [230, 250, 90, 52], [370, 250, 100, 52],
            [50, 350, 100, 50], [200, 350, 105, 50], [355, 350, 90, 50],
            [50, 450, 80, 52], [180, 450, 120, 52], [350, 450, 95, 52],
            [50, 555, 110, 48], [210, 555, 95, 48], [355, 555, 100, 48],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} fill="#fff" opacity="0.04" rx="3" />
          ))}
          {/* Highlighted district */}
          <path d="M310 250 L420 250 L420 360 L355 360 L355 320 L310 320 Z"
            fill="#9c1c1c" opacity="0.1" />
        </svg>

        {/* Pin */}
        <div className="absolute" style={{ top: "36%", left: "52%" }}>
          <div
            className="flex items-center gap-1.5 px-4 py-2 text-[14px] font-bold shadow-xl"
            style={{ backgroundColor: "#9c1c1c", color: "#f0f0f0", borderRadius: "4px" }}
          >
            <svg width="10" height="13" viewBox="0 0 10 14" fill="#f0f0f0">
              <path d="M5 0C2.2 0 0 2.2 0 5c0 3.8 5 9 5 9s5-5.2 5-9c0-2.8-2.2-5-5-5zm0 7c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
            </svg>
            Estúdio Julio Morais
          </div>
          <div className="w-0.5 h-4 mx-auto" style={{ backgroundColor: "#9c1c1c" }} />
          <div className="w-3 h-3 mx-auto" style={{ backgroundColor: "#9c1c1c", borderRadius: "2px" }} />
        </div>
      </div>
    </section>
  );
}
