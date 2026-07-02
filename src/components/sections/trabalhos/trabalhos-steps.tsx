"use client";

import { motion } from "framer-motion";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const steps = [
  { n: "01", t: "Veja o portfólio" },
  { n: "02", t: "Escolha o tamanho" },
  { n: "03", t: "Agende pelo WhatsApp" },
  { n: "04", t: "Dia da sessão" },
  { n: "05", t: "Cuidados pós-tattoo" },
];

function PinIcon({ size = 11, color = "#e0524f" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 10 14" fill={color}>
      <path d="M5 0C2.2 0 0 2.2 0 5c0 3.8 5 9 5 9s5-5.2 5-9c0-2.8-2.2-5-5-5zm0 7c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
    </svg>
  );
}

function StudioMap() {
  return (
    <div className="relative w-full h-full min-h-[260px] lg:min-h-0 overflow-hidden" style={{ borderRadius: "4px" }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <rect width="600" height="400" fill="#0d0d0d" />
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={14 + i * 30} x2="600" y2={14 + i * 30} stroke="#fff" strokeWidth={i % 4 === 0 ? 1 : 0.5} opacity="0.05" />
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={`v-${i}`} x1={15 + i * 31} y1="0" x2={15 + i * 31} y2="400" stroke="#fff" strokeWidth={i % 4 === 0 ? 1 : 0.5} opacity="0.05" />
        ))}
        {[
          [40, 40, 90, 46], [170, 40, 80, 46], [300, 40, 100, 46], [440, 40, 90, 46],
          [40, 130, 70, 50], [160, 130, 110, 50], [320, 130, 90, 50], [450, 130, 90, 50],
          [40, 240, 120, 48], [210, 240, 90, 48], [360, 240, 100, 48],
          [40, 330, 95, 46], [190, 330, 110, 46], [360, 330, 95, 46],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} fill="#fff" opacity="0.03" rx="3" />
        ))}
        <path d="M300 150 L410 150 L410 250 L350 250 L350 215 L300 215 Z" fill="#9c1c1c" opacity="0.05" />
      </svg>

      <div className="absolute" style={{ top: "30%", left: "50%" }}>
        <div className="flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-bold shadow-xl" style={{ backgroundColor: "#9c1c1c", color: "#f0f0f0", borderRadius: "4px" }}>
          <PinIcon size={9} color="#f0f0f0" />
          Estúdio Julio Morais
        </div>
        <div className="w-0.5 h-3 mx-auto" style={{ backgroundColor: "#9c1c1c" }} />
        <div className="w-2.5 h-2.5 mx-auto" style={{ backgroundColor: "#9c1c1c", borderRadius: "2px" }} />
      </div>
    </div>
  );
}

export default function TrabalhosSteps() {
  return (
    <section className="flex flex-col lg:flex-row gap-3 lg:h-[calc((100vh-24px)*0.6)]" style={{ scrollSnapAlign: "start" }}>
      {/* Left: info card */}
      <motion.div
        className="w-full lg:w-[60%] min-w-0 flex flex-col px-7 py-8 lg:px-10 lg:py-9"
        style={{ backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {/* top row: label + address */}
        <motion.div variants={fadeUp} className="flex items-center justify-between gap-4 mb-7">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-bold flex-shrink-0" style={{ backgroundColor: "rgba(156,28,28,0.08)", color: "#e0524f", borderRadius: "4px", fontFamily: "var(--font-mono)" }}>
            <PinIcon size={10} /> Estúdio
          </span>
          <div className="text-right text-[12px] leading-snug min-w-0" style={{ color: "#888888" }}>
            <p className="font-bold" style={{ color: "#f0f0f0" }}>Rua Harmonia, 123</p>
            <p>Vila Madalena, São Paulo - SP</p>
            <p>{WHATSAPP_DISPLAY}</p>
          </div>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="leading-[0.98] mb-4"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 2.8vw, 44px)", fontWeight: 800, color: "#f0f0f0" }}
        >
          Como agendar<br />sua tattoo
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="leading-relaxed mb-8"
          style={{ fontSize: "clamp(15px, 1vw, 17px)", maxWidth: "560px", color: "#888888" }}
        >
          Processo direto, sem enrolação. Veja o portfólio, escolha o tamanho e me chama no WhatsApp. Cuido do resto — da consulta até o pós-tattoo.
        </motion.p>

        <motion.p variants={fadeUp} className="text-[15px] font-bold mb-3" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-mono)" }}>
          O caminho:
        </motion.p>

        <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-auto">
          {steps.map((s) => (
            <div key={s.n} className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: "rgba(255,255,255,0.04)", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}>
              <span className="text-[20px] font-extrabold leading-none flex-shrink-0" style={{ fontFamily: "var(--font-mono)", color: "#e0524f" }}>
                {s.n}
              </span>
              <span className="text-[14px] leading-tight" style={{ color: "#888888" }}>{s.t}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Right: map + dark card */}
      <motion.div
        className="flex-1 min-w-0 flex flex-col gap-3"
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Map */}
        <div className="overflow-hidden min-h-[260px] lg:min-h-0 flex-1" style={{ borderRadius: "4px" }}>
          <StudioMap />
        </div>
      </motion.div>
    </section>
  );
}
