"use client";

import { useEffect, useRef } from "react";
import { IMAGES } from "@/lib/images";

const NUM_COLS = 7;
const NUM_VISIBLE = 3;
const WRAPPER_HVH = (NUM_COLS - NUM_VISIBLE + 1) * 100;
const TRACK_WIDTH_PCT = (NUM_COLS / NUM_VISIBLE) * 100;
const COL_WIDTH_PCT   = 100 / NUM_COLS;
const SHIFT_PCT       = 100 * (NUM_COLS - NUM_VISIBLE) / NUM_COLS;

type ColDef =
  | { kind: "solid";     bg: string; accent: string; tag: string; title: string; body: string; body2?: string }
  | { kind: "photo-top"; photo: string; accent: string; tag: string; title: string; body: string }
  | { kind: "text-top";  photo: string; accent: string; tag: string; title: string; body: string };

const COLS: ColDef[] = [
  {
    kind:  "solid",
    bg:    "#3c1010",
    accent: "#e0524f",
    tag:   "Trajetória",
    title: "8 anos, uma especialidade",
    body:  "Comecei autodidata aos 19, tatuando amigos com o que tinha. Hoje é o único trabalho que faço — e o único que quero fazer.",
    body2: "Sem atalho, sem terceirizar sessão.",
  },
  {
    kind:  "photo-top",
    photo: IMAGES.oldSchool[0],
    accent: "#e0524f",
    tag:   "Old School",
    title: "Traço grosso, cores vivas, motivos que não saem de moda.",
    body:  "Águias, rosas, andorinhas, adagas — a tradição americana feita pra durar a pele toda.",
  },
  {
    kind:  "text-top",
    photo: IMAGES.blackwork[0],
    accent: "rgba(255,255,255,0.6)",
    tag:   "Black Work",
    title: "Preto sólido, geometria e ornamental sem meio-tom.",
    body:  "Peças que jogam com contraste puro — sem gradiente, sem sombreado, só preto bem aplicado.",
  },
  {
    kind:  "photo-top",
    photo: IMAGES.studio[1],
    accent: "#e0524f",
    tag:   "Formação",
    title: "Testado na prática, não em curso de fim de semana.",
    body:  "Anos de flash day, convenção e retrabalho até o traço sair automático.",
  },
  {
    kind:  "text-top",
    photo: IMAGES.process[2],
    accent: "rgba(255,255,255,0.5)",
    tag:   "Clientes fixos",
    title: "Boa parte da minha agenda vem de indicação.",
    body:  "Cliente que fecha uma peça comigo geralmente volta pra próxima — e traz um amigo.",
  },
  {
    kind:  "solid",
    bg:    "rgba(156,28,28,0.06)",
    accent: "#e0524f",
    tag:   "Compromisso",
    title: "Cada peça é única.",
    body:  "Não repito flash em duas pessoas da mesma turma de amigos, e não faço cover-up correndo.",
  },
  {
    kind:  "photo-top",
    photo: IMAGES.studio[0],
    accent: "#e0524f",
    tag:   "Estúdio",
    title: "Estúdio próprio na Vila Madalena, sem sala compartilhada.",
    body:  "Ambiente calmo, material esterilizado, sem gente de fora circulando durante a sessão.",
  },
];

const badge = (light?: boolean): React.CSSProperties => ({
  display: "inline-block",
  backgroundColor: light ? "rgba(156,28,28,0.15)" : "rgba(156,28,28,0.08)",
  color: light ? "#e0524f" : "rgba(156,28,28,0.7)",
  borderRadius: "4px",
  padding: "4px 10px",
  fontSize: 12,
  fontWeight: 700,
  marginBottom: 14,
  alignSelf: "flex-start" as const,
  border: "1px solid rgba(156,28,28,0.1)",
  fontFamily: "var(--font-mono)",
});

const textCard = (): React.CSSProperties => ({
  flex: 1,
  borderRadius: "4px",
  backgroundColor: "#111111",
  padding: "18px 24px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  border: "1px solid rgba(255,255,255,0.06)",
});

const photoCard = (photo: string): React.CSSProperties => ({
  flex: 4,
  borderRadius: "4px",
  overflow: "hidden",
  position: "relative",
  backgroundImage: `url(${photo})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  border: "1px solid rgba(255,255,255,0.04)",
});

function SobreJourneyMobile() {
  return (
    <div className="flex flex-col gap-3 lg:hidden" style={{ marginTop: 12 }}>
      {COLS.map((col, i) => {
        if (col.kind === "solid") {
          return (
            <div
              key={i}
              style={{
                borderRadius: "4px",
                backgroundColor: col.bg,
                border: "1px solid rgba(156,28,28,0.1)",
                padding: 28,
                minHeight: 260,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <span style={badge()}>{col.tag}</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 7vw, 40px)", fontWeight: 800, color: col.accent, lineHeight: 1.05, marginBottom: 12 }}>
                {col.title}
              </h2>
              <p style={{ color: "#888888", fontSize: 15, lineHeight: 1.6 }}>{col.body}</p>
              {col.body2 && (
                <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 14, lineHeight: 1.5, marginTop: 8 }}>{col.body2}</p>
              )}
            </div>
          );
        }

        const textBlock = (
          <div style={textCard()}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 800, color: "#f0f0f0", lineHeight: 1.15, marginBottom: 5 }}>
              {col.kind === "text-top" ? col.tag : col.title}
            </h3>
            <p style={{ fontSize: 14, color: "#888888", lineHeight: 1.5 }}>{col.body}</p>
          </div>
        );

        const photoBlock = (
          <div style={{ ...photoCard(col.photo), minHeight: 200 }}>
            {col.kind === "photo-top" && (
              <span style={{ ...badge(true), position: "absolute", top: 14, left: 14 }}>{col.tag}</span>
            )}
          </div>
        );

        return (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {col.kind === "photo-top" ? (
              <>{photoBlock}{textBlock}</>
            ) : (
              <>{textBlock}{photoBlock}</>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function SobreJourney() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const wrapper = wrapperRef.current;
      const track   = trackRef.current;
      if (!wrapper || !track) return;

      const rect       = wrapper.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const p = rect.top < 0 ? Math.min(1, -rect.top / scrollable) : 0;

      track.style.transform = `translateX(-${p * SHIFT_PCT}%)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <SobreJourneyMobile />
      <div
        ref={wrapperRef}
        className="hidden lg:block"
        style={{ height: `${WRAPPER_HVH}vh`, position: "relative", scrollSnapAlign: "start", marginTop: "12px" }}
      >
        <div
          style={{
            position: "sticky",
            top: 12,
            height: "calc(100vh - 24px)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            borderRadius: "4px",
            backgroundColor: "#0a0a0a",
            border: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          <div
            ref={trackRef}
            style={{
              display: "flex",
              width: `${TRACK_WIDTH_PCT}%`,
              flex: "1 1 0",
              willChange: "transform",
            }}
          >
            {COLS.map((col, i) => {
              const isFirst = i === 0;
              const isLast  = i === COLS.length - 1;
              const pad: React.CSSProperties = {
                width:     `${COL_WIDTH_PCT}%`,
                flexShrink: 0,
                padding: `0 ${isLast ? 10 : 5}px 0 ${isFirst ? 0 : 5}px`,
              };

              if (col.kind === "solid") {
                return (
                  <div key={i} style={pad}>
                    <div style={{
                      height: "100%", borderRadius: "4px",
                      backgroundColor: col.bg,
                      border: "1px solid rgba(156,28,28,0.1)",
                      padding: 32,
                      display: "flex", flexDirection: "column", justifyContent: "flex-end",
                    }}>
                      <span style={badge()}>{col.tag}</span>
                      <h2 style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(24px, 2.2vw, 42px)", fontWeight: 800,
                        color: col.accent, lineHeight: 1.05, marginBottom: 12,
                      }}>{col.title}</h2>
                      <p style={{ color: "#888888", fontSize: 15, lineHeight: 1.6 }}>{col.body}</p>
                      {col.body2 && (
                        <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 14, lineHeight: 1.5, marginTop: 8 }}>{col.body2}</p>
                      )}
                    </div>
                  </div>
                );
              }

              if (col.kind === "photo-top") {
                return (
                  <div key={i} style={pad}>
                    <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={photoCard(col.photo)}>
                        <span style={{ ...badge(true), position: "absolute", top: 14, left: 14 }}>
                          {col.tag}
                        </span>
                      </div>
                      <div style={textCard()}>
                        <h3 style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "clamp(15px, 1.1vw, 19px)", fontWeight: 800,
                          color: "#f0f0f0", lineHeight: 1.15, marginBottom: 5,
                        }}>{col.title}</h3>
                        <p style={{ fontSize: 14, color: "#888888", lineHeight: 1.5 }}>{col.body}</p>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div key={i} style={pad}>
                  <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={textCard()}>
                      <h3 style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(15px, 1.1vw, 19px)", fontWeight: 800,
                        color: "#f0f0f0", lineHeight: 1.15, marginBottom: 5,
                      }}>{col.tag}</h3>
                      <p style={{ fontSize: 14, color: "#888888", lineHeight: 1.5 }}>{col.body}</p>
                    </div>
                    <div style={{ ...photoCard(col.photo), position: "relative" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
