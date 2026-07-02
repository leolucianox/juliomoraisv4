"use client";

import { motion } from "framer-motion";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const tags = ["Autoral", "Old School", "Black Work", "Blackout", "Cover-up", "Flash"];

export default function Footer() {
  return (
    <footer
      className="w-full overflow-hidden"
      style={{ backgroundColor: "#0a0a0a", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      {/* Quote + specialties */}
      <motion.div
        className="flex flex-col gap-5 px-6 sm:px-10 pt-10 pb-8"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.p
          variants={fadeUp}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(18px, 1.8vw, 26px)",
            fontWeight: 800,
            lineHeight: 1.3,
            color: "#f0f0f0",
            maxWidth: "clamp(320px, 72vw, 1080px)",
          }}
        >
          &ldquo;Tatuagem boa é a que carrega uma história — e que envelhece bem com quem a carrega.&rdquo;
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-[13px] font-bold"
              style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "#888888", borderRadius: "4px", fontFamily: "var(--font-mono)" }}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Wordmark */}
      <div className="px-6 sm:px-10 pt-8 pb-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 7vw, 104px)", fontWeight: 800, color: "#f0f0f0", letterSpacing: "-0.03em", lineHeight: 1 }}>
            JULIO MORAIS.
          </span>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-6 sm:px-10 py-5" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div>
          <span className="text-[14px]" style={{ color: "rgba(255,255,255,0.2)" }}>© 2026 Julio Morais Tattoo</span>
          <p className="text-[13px] mt-0.5" style={{ color: "rgba(255,255,255,0.12)", fontFamily: "var(--font-mono)" }}>São Paulo, SP · {WHATSAPP_DISPLAY}</p>
        </div>
        <div className="flex items-center gap-5 flex-wrap">
          <a href="/trabalhos" className="text-[14px] transition-colors" style={{ color: "rgba(255,255,255,0.2)" }}>Trabalhos</a>
          <a href="#" className="text-[14px] transition-colors" style={{ color: "rgba(255,255,255,0.2)" }}>Instagram</a>
          <a href="/contato" className="text-[14px] transition-colors" style={{ color: "rgba(255,255,255,0.2)" }}>Contato</a>
        </div>
      </div>
    </footer>
  );
}
