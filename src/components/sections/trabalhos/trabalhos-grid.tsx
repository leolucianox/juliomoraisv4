"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WORK_PHOTOS, pick } from "@/lib/images";

const labels = [
  "Águia old school",
  "Blackout geométrico",
  "Rosa tradicional",
  "Ornamental costas",
  "Andorinha antebraço",
  "Mandala black work",
  "Adaga peito",
  "Cover-up blackwork",
  "Bússola náutica",
  "Flash old school",
  "Ponto e linha",
  "Fechamento braço",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function TrabalhosGrid() {
  return (
    <section className="w-full" style={{ backgroundColor: "#0a0a0a", borderRadius: "4px" }}>
      <div className="px-3 pt-3 pb-5">
        <p className="text-[13px] font-bold uppercase tracking-wider mb-2" style={{ color: "#e0524f", fontFamily: "var(--font-mono)" }}>
          Catálogo
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 2.6vw, 44px)", fontWeight: 800, color: "#f0f0f0" }}>
          Mais peças, mais estilo.
        </h2>
      </div>
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
      >
        {labels.map((label, i) => (
          <motion.div
            key={label}
            variants={fadeUp}
            className="relative overflow-hidden flex items-end p-3"
            style={{ aspectRatio: "3 / 4", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.04)" }}
          >
            <Image
              src={pick(WORK_PHOTOS, i)}
              alt={label}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              style={{ objectFit: "cover" }}
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.7) 100%)" }} />
            <span className="relative text-[13px] font-bold" style={{ color: "rgba(255,255,255,0.9)", fontFamily: "var(--font-mono)" }}>
              {label}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
