"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const stats = [
  { n: "27", label: "anos" },
  { n: "8", label: "anos tatuando" },
  { n: "SP", label: "São Paulo" },
];

export default function SobreHero() {
  return (
    <section
      className="w-full flex flex-col lg:h-[calc((100vh-80px)/2)]"
      style={{
        scrollSnapAlign: "start",
        backgroundColor: "#0a0a0a",
        borderRadius: "4px",
      }}
    >
      {/* Two cards side by side, same height: photo on the left, text on the right */}
      <div className="flex flex-col lg:flex-row gap-3 flex-1 min-h-0">
        {/* Left: photo */}
        <motion.div
          className="relative overflow-hidden min-h-[280px] lg:min-h-0"
          style={{
            flex: "1 1 0%",
            borderRadius: "4px",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: EASE }}
        >
          <Image
            src={IMAGES.artistPortrait[2]}
            alt="Julio Morais, tatuador"
            fill
            sizes="(max-width: 1024px) 100vw, 65vw"
            style={{ objectFit: "cover" }}
            priority
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 40%)" }} />
          <div className="absolute bottom-4 left-4" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>
            Julio Morais
          </div>
        </motion.div>

        {/* Right: text */}
        <motion.div
          className="flex flex-col justify-between p-8 min-w-0"
          style={{ flex: "1 1 0%", backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: EASE }}
        >
          <p className="text-[13px] font-bold uppercase tracking-wider" style={{ color: "#e0524f", fontFamily: "var(--font-mono)" }}>
            Sobre
          </p>
          <div>
            <h1
              className="font-extrabold leading-[0.96] mb-4"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(24px, 2.4vw, 42px)",
                color: "#f0f0f0",
              }}
            >
              Um artista, uma especialidade.
            </h1>
            <p
              className="leading-relaxed mb-6"
              style={{ fontSize: "clamp(15px, 1vw, 17px)", maxWidth: 620, color: "#888888" }}
            >
              Não tento fazer de tudo. Old school e black work são o que eu sei fazer bem — e é nisso que eu foco, sessão após sessão, há 8 anos.
            </p>
            <div className="flex items-center gap-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: "#f0f0f0", lineHeight: 1 }}>{s.n}</span>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-mono)" }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
