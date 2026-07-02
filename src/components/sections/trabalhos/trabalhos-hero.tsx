"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WORK_PHOTOS, pick } from "@/lib/images";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

function PortfolioGrid() {
  return (
    <div className="grid grid-cols-3 grid-rows-3 gap-2 w-full h-full min-h-[300px] lg:min-h-0">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="relative overflow-hidden" style={{ borderRadius: "3px" }}>
          <Image
            src={pick(WORK_PHOTOS, i)}
            alt="Trabalho de tatuagem"
            fill
            sizes="(max-width: 1024px) 33vw, 20vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      ))}
    </div>
  );
}

export default function TrabalhosHero() {
  return (
    <section className="flex flex-col lg:flex-row gap-3 lg:h-[calc(100vh-24px)]" style={{ scrollSnapAlign: "start" }}>
      {/* Left: text card */}
      <motion.div
        className="w-full lg:w-[42%] min-w-0 flex flex-col px-7 py-8 lg:px-10 lg:py-10 min-h-[360px] lg:min-h-0"
        style={{ backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      >
        <div className="mt-auto pb-2">
          <motion.p variants={fadeUp} className="text-[13px] font-bold uppercase tracking-wider mb-4" style={{ color: "#e0524f", fontFamily: "var(--font-mono)" }}>
            Trabalhos
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="leading-[0.98] mb-5 mt-8 lg:mt-0"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(30px, 3.4vw, 62px)",
              fontWeight: 800,
              color: "#f0f0f0",
              overflowWrap: "break-word",
              wordBreak: "break-word",
            }}
          >
            O trabalho<br />fala por si.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="leading-relaxed"
            style={{ fontSize: "clamp(14px, 1vw, 17px)", maxWidth: "420px", color: "#888888" }}
          >
            Old school e black work, sem desvio. Aqui embaixo tem mais peças do que na home — cada uma, uma sessão de verdade.
          </motion.p>
        </div>
      </motion.div>

      {/* Right: grid visual */}
      <motion.div
        className="flex-1 overflow-hidden min-h-[300px] lg:min-h-0"
        style={{ borderRadius: "4px" }}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <PortfolioGrid />
      </motion.div>
    </section>
  );
}
