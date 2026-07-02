"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { WORK_PHOTOS, pick } from "@/lib/images";

const GAP = 12;

const works = [
  "Águia peito old school",
  "Blackout antebraço",
  "Rosa tradicional",
  "Ornamental costas black work",
  "Adaga braço",
  "Mandala blackwork perna",
].map((label, i) => ({ label, src: pick(WORK_PHOTOS, i + 3) }));

const VISIBLE_DESKTOP = 2;
const VISIBLE_MOBILE = 1;

function NavButton({ dir, onClick, disabled }: { dir: "prev" | "next"; onClick: () => void; disabled: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={dir}
      className="w-12 h-12 flex items-center justify-center transition-opacity"
      style={{ backgroundColor: "rgba(255,255,255,0.06)", opacity: disabled ? 0.2 : 1, borderRadius: "4px", border: "1px solid rgba(255,255,255,0.08)" }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: dir === "next" ? "none" : "scaleX(-1)" }}>
        <path d="M5.5 3L10.5 8L5.5 13" stroke="#f0f0f0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export default function TrabalhosGallery() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setVw(el.clientWidth));
    ro.observe(el);
    setVw(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const visibleCount = vw > 640 ? VISIBLE_DESKTOP : VISIBLE_MOBILE;
  const maxIndex = works.length - visibleCount;
  const clampedIndex = Math.min(index, maxIndex);
  const slideW = vw > 0 ? (vw - GAP * (visibleCount - 1)) / visibleCount : 0;
  const step = slideW + GAP;

  return (
    <section
      className="w-full p-3 flex flex-col lg:flex-row gap-1 lg:gap-3 lg:items-stretch"
      style={{ backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      {/* Left: text */}
      <motion.div
        className="w-full lg:w-[30%] min-w-0 flex flex-col justify-between gap-6 p-6"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="text-[13px] font-bold uppercase tracking-wider mb-3" style={{ color: "#e0524f", fontFamily: "var(--font-mono)" }}>
            Peças selecionadas
          </p>
          <h2
            className="leading-[0.98] mb-5"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 2.6vw, 42px)", fontWeight: 800, color: "#f0f0f0" }}
          >
            Trabalho que<br />tenho orgulho
          </h2>
          <p
            className="leading-relaxed"
            style={{ fontSize: "clamp(15px, 1vw, 17px)", maxWidth: 320, color: "#888888" }}
          >
            Uma seleção do que já tatuei. Old school e black work, cada peça representa o padrão que eu sigo.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <NavButton dir="prev" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={clampedIndex === 0} />
          <NavButton dir="next" onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))} disabled={clampedIndex === maxIndex} />
        </div>
      </motion.div>

      {/* Right: carousel */}
      <div ref={viewportRef} className="flex-1 overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: -clampedIndex * step }}
          transition={{ type: "spring", stiffness: 260, damping: 34 }}
        >
          {works.map((s, i) => (
            <div
              key={i}
              className="relative flex-shrink-0 overflow-hidden flex items-end p-4"
              style={{
                width: slideW || "calc(50% - 6px)",
                aspectRatio: "1 / 1",
                marginRight: GAP,
                borderRadius: "4px",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <Image src={s.src} alt={s.label} fill sizes="(max-width: 640px) 100vw, 50vw" style={{ objectFit: "cover" }} />
              <span className="relative px-3 py-1 text-[13px] font-bold" style={{ backgroundColor: "rgba(0,0,0,0.55)", color: "rgba(255,255,255,0.85)", borderRadius: "4px", fontFamily: "var(--font-mono)" }}>
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
