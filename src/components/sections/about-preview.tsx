"use client";

import Image from "next/image";
import { IMAGES } from "@/lib/images";

const specialties = ["Old school tradicional", "Black work", "Blackout", "Cover-up"];
const process = ["Consulta gratuita", "Orçamento sem compromisso", "Agendamento via WhatsApp", "Cuidados pós-tattoo inclusos"];

function ArrowSmall({ color = "#888", opacity = 1 }: { color?: string; opacity?: number }) {
  return (
    <svg width="10" height="10" viewBox="0 0 11 11" fill="none" className="flex-shrink-0">
      <path
        d="M7.17418 1.66471L0.574525 1.66471L0.589256 0L10.0173 0L10.0173 9.42815L8.3527 9.44288L8.3527 2.84322L1.17851 10.0174L0 8.8389L7.17418 1.66471Z"
        fill={color}
        opacity={opacity}
      />
    </svg>
  );
}

export default function AboutPreview() {
  return (
    <section
      aria-label="Sobre Julio Morais"
      className="w-full grid grid-cols-2 gap-3 lg:grid-cols-4 lg:h-[calc(100vh-24px)]"
      style={{ gridTemplateRows: "auto auto", backgroundColor: "#0a0a0a", scrollSnapAlign: "start", borderRadius: "4px" }}
    >
      {/* Bio card */}
      <div
        className="col-span-2 row-span-2 lg:col-span-1 p-7 flex flex-col justify-between"
        style={{ backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <p className="text-[13px] font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-mono)" }}>Sobre</p>
        <div>
          <h2
            className="leading-[0.98] mb-4"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(30px, 2.4vw, 42px)",
              fontWeight: 800,
              color: "#f0f0f0",
            }}
          >
            Julio<br />Morais.
          </h2>
          <p style={{ color: "#888888", fontSize: "15px", lineHeight: 1.55 }}>
            27 anos, 8 tatuando. Old school e black work, em São Paulo — sem desvio de rota.
          </p>
        </div>
        <a href="/sobre" className="inline-flex items-center gap-2 text-[14px] font-bold mt-6" style={{ color: "#e0524f" }}>
          Conhecer a história
          <ArrowSmall color="#e0524f" />
        </a>
      </div>

      {/* Photo — top center */}
      <div
        className="relative overflow-hidden col-span-2 lg:col-span-2 lg:row-span-1 min-h-[180px]"
        style={{ borderRadius: "4px", border: "1px solid rgba(255,255,255,0.04)" }}
      >
        <Image
          src={IMAGES.artistPortrait[0]}
          alt="Julio Morais tatuando um cliente"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Specialties card — right */}
      <div
        className="col-span-2 lg:col-span-1 lg:row-span-2 p-6 flex flex-col"
        style={{ backgroundColor: "#3c1010", borderRadius: "4px", border: "1px solid rgba(150,40,40,0.25)" }}
      >
        <p className="text-[13px] font-bold uppercase tracking-wider mb-1" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-mono)" }}>
          O que eu tatuo
        </p>
        <h3
          className="text-[20px] font-bold mb-5"
          style={{ fontFamily: "var(--font-display)", color: "#f0f0f0" }}
        >
          Especialidades
        </h3>
        <ul className="flex flex-col gap-3 mt-auto">
          {specialties.map((item) => (
            <li
              key={item}
              className="flex items-center justify-between text-[14px] font-semibold pb-3 last:border-0 last:pb-0"
              style={{ color: "#888888", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              {item}
              <ArrowSmall color="#444" />
            </li>
          ))}
        </ul>
      </div>

      {/* Process card — bottom center */}
      <div
        className="col-span-2 lg:col-span-1 lg:row-span-1 p-6 flex flex-col justify-start"
        style={{ backgroundColor: "rgba(156,28,28,0.06)", borderRadius: "4px", border: "1px solid rgba(156,28,28,0.12)" }}
      >
        <p
          className="text-[13px] font-bold uppercase tracking-wider mb-1"
          style={{ color: "rgba(224,82,79,0.7)", fontFamily: "var(--font-mono)" }}
        >
          Como funciona
        </p>
        <h3 className="text-[18px] font-bold mb-3" style={{ fontFamily: "var(--font-display)", color: "#e0524f" }}>
          O atendimento
        </h3>
        <ul className="flex flex-col gap-1.5">
          {process.map((item) => (
            <li key={item} className="text-[13px] pb-1.5 last:border-0" style={{ color: "rgba(255,255,255,0.7)", borderBottom: "1px solid rgba(156,28,28,0.1)" }}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Needle icon card */}
      <div
        className="col-span-2 lg:col-span-1 min-h-[90px] lg:min-h-0 flex items-center justify-center"
        style={{ backgroundColor: "#0d0d0d", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.04)" }}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" opacity="0.25">
          <line x1="6" y1="30" x2="30" y2="6" stroke="#f0f0f0" strokeWidth="2" strokeLinecap="round" />
          <circle cx="30" cy="6" r="3" stroke="#f0f0f0" strokeWidth="1.5" />
        </svg>
      </div>
    </section>
  );
}
