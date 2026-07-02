"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import SectionBanner from "@/components/section-banner";
import { IMAGES } from "@/lib/images";

const cols = [
  {
    n: 1,
    title: "Técnica antes de velocidade",
    accent: "#e0524f",
    items: [
      "Sessão não é apressada — cada peça recebe o tempo que precisa.",
      "Consulta gratuita antes de qualquer agendamento.",
      "Eu falo se o desenho ou o momento ainda não estão certos.",
      "Preço honesto, sem venda casada de sessão extra.",
      "Retoque incluso se precisar.",
    ],
    photoLabel: "Processo.",
    photo: IMAGES.process[1],
  },
  {
    n: 2,
    title: "Especialista, não generalista",
    accent: "#f0f0f0",
    items: [
      "Só old school e black work — nada de fazer um pouco de tudo.",
      "Traço e sombreado testados em milhares de sessões.",
      "Desenho exclusivo pra cada cliente.",
      "Atualização constante de referência e técnica.",
      "Recuso projeto fora do meu estilo — indico quem faz melhor.",
    ],
    photoLabel: "",
    photo: IMAGES.blackwork[1],
  },
  {
    n: 3,
    title: "Um espaço pra voltar sempre",
    accent: "#888888",
    items: [
      "Estúdio próprio, sala privativa.",
      "Material esterilizado e descartável em toda sessão.",
      "Ambiente tranquilo, sem clima de clínica.",
      "Arquivo digital do seu histórico de tattoos.",
      "Desconto pra quem já é cliente.",
    ],
    photoLabel: "Estúdio",
    photo: IMAGES.studio[2],
  },
];

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function TrabalhosWhy() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section className="w-full flex flex-col gap-3 lg:h-[calc(100vh-24px)]" style={{ scrollSnapAlign: "start" }}>
      <SectionBanner title="Por que tatuar comigo." />

      <div className="flex flex-col lg:flex-row gap-3 flex-1 min-h-0">
        {cols.map((c, i) => {
          const isOpen = hovered === i;
          return (
            <div
              key={c.n}
              className="flex-1 min-w-0 flex flex-col gap-3 lg:h-full min-h-0"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Top: text card */}
              <motion.div
                className="px-6 pt-6 pb-4 overflow-hidden"
                style={{
                  backgroundColor: "#111111",
                  borderRadius: "4px",
                  border: isOpen ? `1px solid ${c.accent}20` : "1px solid rgba(255,255,255,0.06)",
                  flexBasis: isMobile ? "auto" : 0,
                  flexShrink: isMobile ? 0 : 1,
                }}
                animate={isMobile ? undefined : { flexGrow: isOpen ? 3.6 : 1 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <div className="flex items-start gap-3 mb-4">
                  <span className="w-7 h-7 flex items-center justify-center text-[15px] font-extrabold flex-shrink-0" style={{ border: "1px solid rgba(255,255,255,0.1)", borderRadius: "3px", color: "#e0524f", fontFamily: "var(--font-mono)" }}>
                    {c.n}
                  </span>
                  <h3 className="leading-[1.05]" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(19px, 1.4vw, 25px)", fontWeight: 800, color: "#f0f0f0" }}>
                    {c.title}
                  </h3>
                </div>

                <motion.ul
                  className="flex flex-col"
                  animate={{ opacity: isMobile || isOpen ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  {c.items.map((item) => (
                    <li key={item} className="text-[12.5px] leading-snug py-2 border-b last:border-0" style={{ color: "#888888", borderColor: "rgba(255,255,255,0.06)" }}>
                      {item}
                    </li>
                  ))}
                </motion.ul>
              </motion.div>

              {/* Bottom: photo */}
              <motion.div
                className="relative overflow-hidden min-h-[200px] lg:min-h-0"
                style={{
                  flexBasis: isMobile ? "auto" : 0,
                  flexShrink: isMobile ? 0 : 1,
                  backgroundImage: `url(${c.photo})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRadius: "4px",
                  border: "1px solid rgba(255,255,255,0.04)",
                }}
                animate={isMobile ? undefined : { flexGrow: isOpen ? 1 : 2.4 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                {c.photoLabel && (
                  <span
                    className="absolute top-4 left-5"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, color: "rgba(255,255,255,0.5)" }}
                  >
                    {c.photoLabel}
                  </span>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
