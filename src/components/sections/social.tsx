"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WORK_PHOTOS, pick } from "@/lib/images";

const posts = [
  { label: "Sessão de hoje 💜", likes: 218 },
  { label: "Delicada e cheia de significado", likes: 501 },
  { label: "Pontilhismo em progresso", likes: 276 },
  { label: "Detalhe fresquinho", likes: 189 },
  { label: "Um dia no estúdio", likes: 412 },
].map((post, i) => ({ ...post, src: pick(WORK_PHOTOS, i) }));

const CARD_GAP = 12;
const TICKER_REPEATS = 4;

function InstagramGlyph({ opacity = 0.9 }: { opacity?: number }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f0f0f0" strokeWidth="1.8" opacity={opacity}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="#f0f0f0" stroke="none" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2">
      <path d="M12 21s-7.5-4.6-10-9.3C.5 8 2.2 4 6 4c2 0 3.5 1 6 3.5C14.5 5 16 4 18 4c3.8 0 5.5 4 4 7.7-2.5 4.7-10 9.3-10 9.3z" />
    </svg>
  );
}

export default function Social() {
  return (
    <section aria-label="Instagram" className="w-full overflow-hidden" style={{ backgroundColor: "#0a0a0a", borderRadius: "4px" }}>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Intro card */}
          <motion.a
            href="https://instagram.com/juliomoraistattoo"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 flex flex-col justify-between flex-shrink-0 overflow-hidden"
            style={{
              height: "clamp(200px, 25vw, 300px)",
              width: "min(260px, 55vw)",
              backgroundColor: "#111111",
              borderRadius: "4px",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-bold w-fit"
              style={{ backgroundColor: "#9c1c1c", color: "#f0f0f0", borderRadius: "999px" }}
            >
              <InstagramGlyph />
              Instagram
            </span>
            <h2
              className="leading-[0.93]"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(22px, 1.8vw, 30px)",
                fontWeight: 800,
                color: "#f0f0f0",
              }}
            >
              @julio<br />morais.<br />tattoo
            </h2>
          </motion.a>

          {/* Infinite photo ticker */}
          <div className="flex-1 overflow-hidden" style={{ height: "clamp(200px, 25vw, 300px)", borderRadius: "4px" }}>
            <motion.div
              className="flex h-full"
              animate={{ x: ["0%", `-${100 / TICKER_REPEATS}%`] }}
              transition={{ duration: 28, ease: "linear", repeat: Infinity }}
              style={{ width: "fit-content" }}
            >
              {Array.from({ length: TICKER_REPEATS }).flatMap(() => posts).map((post, i) => (
                <div
                  key={i}
                  className="relative flex-shrink-0 flex flex-col justify-between p-3 overflow-hidden"
                  style={{
                    width: "min(260px, 55vw)",
                    height: "clamp(200px, 25vw, 300px)",
                    marginRight: CARD_GAP,
                    borderRadius: "4px",
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}
                >
                  <Image
                    src={post.src}
                    alt={post.label}
                    fill
                    sizes="260px"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 50%, rgba(0,0,0,0.7) 100%)" }} />

                  <div
                    className="relative w-7 h-7 flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(20,20,20,0.6)", borderRadius: "999px", backdropFilter: "blur(2px)" }}
                  >
                    <InstagramGlyph />
                  </div>

                  <div className="relative flex flex-col gap-1">
                    <span style={{ color: "#f0f0f0", fontSize: "14px", fontWeight: 700 }}>{post.label}</span>
                    <span className="inline-flex items-center gap-1.5" style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px", fontFamily: "var(--font-mono)" }}>
                      <HeartIcon />
                      {post.likes}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
