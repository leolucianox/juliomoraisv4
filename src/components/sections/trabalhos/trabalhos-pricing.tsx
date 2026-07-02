"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { WORK_PHOTOS, pick } from "@/lib/images";
import { buildWhatsAppLink, WHATSAPP_DEFAULT_MESSAGE, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const packages = [
  {
    key: "Tattoo Pequena",
    price: "R$ 300",
    idx: "01",
    subtitle: "Até 10cm",
    desc: "Peças pequenas old school ou black work — flash, símbolos, letreiros curtos. Ideal pra primeira tattoo ou pra fechar um espaço específico.",
    photo1: pick(WORK_PHOTOS, 0), label1: "Flash",
    photo2: pick(WORK_PHOTOS, 1), label2: "Detalhe",
  },
  {
    key: "Tattoo Média",
    price: "R$ 600",
    idx: "02",
    subtitle: "Antebraço, panturrilha, peito",
    desc: "Peças com mais detalhe — águias, rosas, composições ornamentais. Uma sessão, às vezes duas dependendo da densidade do traço.",
    photo1: pick(WORK_PHOTOS, 2), label1: "Antebraço",
    photo2: pick(WORK_PHOTOS, 3), label2: "Peito",
  },
  {
    key: "Fechamento",
    price: "R$ 1.200",
    idx: "03",
    subtitle: "Braço, perna, costas — por sessão",
    desc: "Projetos grandes, feitos em múltiplas sessões. Old school em manga fechada ou black work ornamental cobrindo uma região inteira.",
    photo1: pick(WORK_PHOTOS, 4), label1: "Manga fechada",
    photo2: pick(WORK_PHOTOS, 5), label2: "Ornamental",
  },
  {
    key: "Cover-up",
    price: "Sob orçamento",
    idx: "04",
    subtitle: "Avaliação presencial",
    desc: "Cobertura de tattoo antiga com black work ou old school. Preço varia conforme tamanho, cor e estado da peça anterior — avaliação sem compromisso.",
    photo1: pick(WORK_PHOTOS, 6), label1: "Antes",
    photo2: pick(WORK_PHOTOS, 7), label2: "Depois",
  },
];

const includes = [
  "Consulta gratuita",
  "Desenho exclusivo",
  "Material descartável",
  "Ambiente esterilizado",
  "Cuidados pós-tattoo",
  "Retoque incluso",
  "Agendamento via WhatsApp",
  "Sem pressa na sessão",
];

export default function TrabalhosPricing() {
  const [selected, setSelected] = useState(1);
  const pkg = packages[selected];

  return (
    <section
      className="w-full flex flex-col overflow-hidden lg:h-[calc(100vh-24px)]"
      style={{ backgroundColor: "#0a0a0a", scrollSnapAlign: "start", borderRadius: "4px" }}
    >
      {/* Top row: selector + photos */}
      <div className="flex flex-col lg:flex-row gap-3 flex-1 min-h-0 mb-3">

        {/* Selector panel */}
        <div
          className="w-full lg:w-[26%] flex-shrink-0 p-4 flex flex-col gap-2"
          style={{ backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-[11px] font-bold uppercase tracking-widest px-1 mb-1" style={{ color: "rgba(255,255,255,0.2)", fontFamily: "var(--font-mono)" }}>
            Escolha um tamanho
          </p>

          {packages.map((p, i) => {
            const active = i === selected;
            return (
              <button
                key={p.key}
                onClick={() => setSelected(i)}
                className="flex items-center gap-3 px-4 py-3 text-left transition-all duration-200"
                style={{
                  backgroundColor: active ? "rgba(156,28,28,0.08)" : "rgba(255,255,255,0.03)",
                  borderRadius: "4px",
                  border: active ? "1px solid rgba(156,28,28,0.2)" : "1px solid rgba(255,255,255,0.04)",
                }}
              >
                <span
                  className="text-[11px] font-bold flex-shrink-0 w-5"
                  style={{ color: active ? "#e0524f" : "rgba(255,255,255,0.2)", fontFamily: "var(--font-mono)" }}
                >
                  {p.idx}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[14px] font-bold leading-tight" style={{ color: active ? "#f0f0f0" : "rgba(255,255,255,0.6)" }}>{p.key}</span>
                  <span
                    className="block text-[12px]"
                    style={{ color: active ? "#888888" : "rgba(255,255,255,0.25)" }}
                  >
                    A partir de {p.price}
                  </span>
                </span>
                {active && (
                  <span
                    className="w-6 h-6 flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(156,28,28,0.15)", borderRadius: "3px" }}
                  >
                    <svg width="10" height="10" viewBox="0 0 11 11" fill="none">
                      <path d="M7.17418 1.66471L0.574525 1.66471L0.589256 0L10.0173 0L10.0173 9.42815L8.3527 9.44288L8.3527 2.84322L1.17851 10.0174L0 8.8389L7.17418 1.66471Z" fill="#e0524f" />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}

          <div className="mt-auto pt-2 flex flex-col gap-2">
            <a
              href={buildWhatsAppLink(WHATSAPP_DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 font-bold text-[14px] text-center"
              style={{ backgroundColor: "#9c1c1c", color: "#f0f0f0", borderRadius: "4px" }}
            >
              Agendar no WhatsApp
            </a>
            <p className="text-[11px] text-center" style={{ color: "rgba(255,255,255,0.15)", fontFamily: "var(--font-mono)" }}>{WHATSAPP_DISPLAY}</p>
          </div>
        </div>

        {/* Photos */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pkg.key}
            className="flex-1 flex gap-3 min-h-[240px] lg:min-h-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div
              className="flex-1 relative overflow-hidden"
              style={{ borderRadius: "4px", border: "1px solid rgba(255,255,255,0.04)" }}
            >
              <Image src={pkg.photo1} alt={pkg.label1} fill sizes="(max-width: 1024px) 50vw, 33vw" style={{ objectFit: "cover" }} />
              <span
                className="absolute top-4 left-4 text-[12px] font-bold px-3 py-1"
                style={{ backgroundColor: "rgba(0,0,0,0.6)", color: "rgba(255,255,255,0.7)", borderRadius: "4px", fontFamily: "var(--font-mono)" }}
              >
                {pkg.label1}
              </span>
            </div>
            <div
              className="flex-1 relative overflow-hidden"
              style={{ borderRadius: "4px", border: "1px solid rgba(255,255,255,0.04)" }}
            >
              <Image src={pkg.photo2} alt={pkg.label2} fill sizes="(max-width: 1024px) 50vw, 33vw" style={{ objectFit: "cover" }} />
              <span
                className="absolute top-4 left-4 text-[12px] font-bold px-3 py-1"
                style={{ backgroundColor: "rgba(0,0,0,0.6)", color: "rgba(255,255,255,0.7)", borderRadius: "4px", fontFamily: "var(--font-mono)" }}
              >
                {pkg.label2}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: description card */}
      <div
        className="p-5 flex flex-col gap-4 flex-shrink-0"
        style={{ backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex flex-col lg:flex-row lg:items-start gap-5 lg:gap-8">
          {/* Package info */}
          <AnimatePresence mode="wait">
            <motion.div
              key={pkg.key}
              className="flex-1 min-w-0"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span
                  className="px-3 py-0.5 text-[11px] font-bold"
                  style={{ backgroundColor: "rgba(156,28,28,0.1)", color: "#e0524f", borderRadius: "3px", fontFamily: "var(--font-mono)" }}
                >
                  {pkg.idx}
                </span>
                <span className="text-[13px] font-semibold" style={{ color: "#888888" }}>
                  {pkg.subtitle}
                </span>
              </div>
              <h2
                className="leading-[0.95] mb-2.5"
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 2.6vw, 40px)", fontWeight: 800, color: "#f0f0f0" }}
              >
                {pkg.key}
              </h2>
              <p className="text-[13px] leading-relaxed max-w-[520px]" style={{ color: "#888888" }}>{pkg.desc}</p>
            </motion.div>
          </AnimatePresence>

          {/* Price */}
          <div className="flex items-stretch gap-3 flex-shrink-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={`price-${pkg.key}`}
                className="px-5 py-4 text-center flex flex-col justify-center min-w-[100px]"
                style={{ backgroundColor: "rgba(156,28,28,0.08)", borderRadius: "4px", border: "1px solid rgba(156,28,28,0.15)" }}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <span className="block text-[10px] font-bold uppercase tracking-wide" style={{ color: "rgba(224,82,79,0.7)", fontFamily: "var(--font-mono)" }}>A partir de</span>
                <span
                  className="block leading-none"
                  style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, color: "#e0524f" }}
                >
                  {pkg.price}
                </span>
              </motion.div>
            </AnimatePresence>

            <div
              className="px-4 py-4 flex flex-col justify-center max-w-[210px]"
              style={{ backgroundColor: "#3c1010", borderRadius: "4px", border: "1px solid rgba(150,40,40,0.25)" }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="1" width="14" height="14" stroke="rgba(156,28,28,0.35)" strokeWidth="1" />
                  <path d="M5 8l2 2 4-4" stroke="#e0524f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-[13px] font-bold" style={{ color: "#f0f0f0" }}>Tudo incluso</span>
              </div>
              <p className="text-[12px] leading-snug" style={{ color: "#888888" }}>
                Consulta, desenho exclusivo e cuidados pós-tattoo em todos os pacotes.
              </p>
            </div>
          </div>
        </div>

        {/* Includes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-2 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {includes.map((a) => (
            <div key={a} className="flex items-center gap-2 text-[12.5px] font-medium" style={{ color: "#888888" }}>
              <span
                className="w-4 h-4 flex-shrink-0 flex items-center justify-center"
                style={{ backgroundColor: "rgba(156,28,28,0.1)", borderRadius: "2px" }}
              >
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 4l2 2 3-3" stroke="#e0524f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {a}
            </div>
          ))}
        </div>
        <p className="text-[10px] leading-snug" style={{ color: "rgba(255,255,255,0.12)", fontFamily: "var(--font-mono)" }}>
          Valores de referência. Fechamentos, peças muito detalhadas ou sessões extras são orçados após a consulta.
        </p>
      </div>
    </section>
  );
}
