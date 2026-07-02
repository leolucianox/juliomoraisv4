"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { buildWhatsAppLink, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/whatsapp";
import { IMAGES } from "@/lib/images";

const words = ["Tinta.", "Traço.", "Pra sempre."];

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "calc(100vh - 24px)", scrollSnapAlign: "start", borderRadius: "4px" }}>
      {/* Background photo */}
      <Image
        src={IMAGES.heroAtmosphere[0]}
        alt="Julio Morais tatuando"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center 30%" }}
      />

      {/* Dark atmospheric overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 15% 65%, rgba(156, 28, 28, 0.18) 0%, transparent 55%),
            radial-gradient(ellipse at 85% 30%, rgba(156, 28, 28, 0.08) 0%, transparent 50%),
            linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.75) 55%, rgba(10,10,10,0.92) 100%)
          `,
        }}
      />

      {/* Subtle frame shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute"
          style={{ top: "12%", right: "6%", width: 200, height: 270, border: "1px solid rgba(255,255,255,0.05)", borderRadius: "4px" }}
        />
        <div
          className="absolute"
          style={{ top: "20%", right: "12%", width: 158, height: 210, border: "1px solid rgba(255,255,255,0.03)", borderRadius: "4px" }}
        />
        <div
          className="absolute"
          style={{ bottom: "18%", left: "6%", width: 130, height: 90, border: "1px solid rgba(156,28,28,0.15)", borderRadius: "4px" }}
        />
        <div
          className="absolute"
          style={{ bottom: "26%", left: "10%", width: 90, height: 60, border: "1px solid rgba(156,28,28,0.1)", borderRadius: "4px" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-8">
        <p
          className="text-[13px] font-bold uppercase tracking-wider mb-6"
          style={{ color: "#e0524f", fontFamily: "var(--font-mono)" }}
        >
          Julio Morais — Old School &amp; Black Work — São Paulo
        </p>

        <h1
          className="text-white leading-[1.0] mb-4"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(40px, 6.5vw, 98px)",
            fontWeight: 800,
            maxWidth: "800px",
          }}
        >
          {words.map((word, i) => (
            <motion.span
              key={word}
              className="inline-block mr-[0.25em]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="text-center mb-8"
          style={{ fontSize: "clamp(16px, 1.2vw, 20px)", maxWidth: "460px", lineHeight: 1.5, color: "#888888" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          8 anos tatuando old school e black work em São Paulo. Traço firme, preto absoluto, sem pressa.
        </motion.p>

        <motion.a
          href={buildWhatsAppLink(WHATSAPP_DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 font-bold text-[14px]"
          style={{ backgroundColor: "#9c1c1c", color: "#f0f0f0", borderRadius: "4px" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Agendar no WhatsApp
          <svg width="12" height="12" viewBox="0 0 11 11" fill="none">
            <path
              d="M7.17418 1.66471L0.574525 1.66471L0.589256 6.74452e-05L10.0173 6.90346e-05L10.0173 9.42815L8.3527 9.44288L8.3527 2.84322L1.17851 10.0174L3.1533e-06 8.8389L7.17418 1.66471Z"
              fill="#f0f0f0"
            />
          </svg>
        </motion.a>
      </div>
    </section>
  );
}
