"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buildWhatsAppLink, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/whatsapp";

const MotionLink = motion.create(Link);

const navItems = [
  { label: "Home", idx: "01", href: "/" },
  { label: "Sobre", idx: "02", href: "/sobre" },
  { label: "Trabalhos", idx: "03", href: "/trabalhos" },
  { label: "Contato", idx: "04", href: "/contato" },
];

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="rgba(255,255,255,0.5)" stroke="none"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(255,255,255,0.5)">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.9-4.44 9.9-9.9C21.96 6.45 17.5 2 12.04 2Zm5.8 14.1c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.3-1.64-.6-2.88-1.24-4.76-4.13-4.9-4.32-.14-.19-1.17-1.56-1.17-2.98s.73-2.11 1-2.4c.24-.27.53-.34.71-.34.18 0 .35.002.5.008.16.007.38-.06.6.46.24.56.8 1.95.87 2.09.07.14.12.31.02.5-.1.19-.15.3-.29.47-.14.16-.3.36-.43.48-.14.13-.29.28-.13.55.17.27.75 1.24 1.61 2 1.11.99 2.04 1.3 2.31 1.44.27.14.43.12.6-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.53.72 1.79.85.27.13.44.19.51.3.07.11.07.63-.17 1.31Z"/>
  </svg>
);

export default function SidebarNav() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<"en" | "pt">("pt");
  const pathname = usePathname();

  const close = () => setIsOpen(false);

  return (
    <>
      {/* Hamburger — mobile only */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-40 lg:hidden w-10 h-10 flex items-center justify-center"
        style={{ backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.08)" }}
        aria-label="Open menu"
      >
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
          <path d="M0 1h18M0 7h18M0 13h18" stroke="#f0f0f0" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
          onClick={close}
        />
      )}

      <nav
        className={`fixed left-3 top-3 bottom-3 z-50 flex-col p-3 gap-2 ${isOpen ? "flex" : "hidden lg:flex"}`}
        style={{
          width: "220px",
          backgroundColor: "#0d0d0d",
          borderRadius: "4px",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center py-2 px-1 mb-1">
          <Link href="/" onClick={close}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 800, color: "#f0f0f0", letterSpacing: "-0.02em" }}>
              MORAIS.
            </span>
          </Link>
        </div>

        {/* Nav blocks */}
        <div className="flex flex-col gap-2 flex-1 min-h-0">
          {navItems.map((item) => {
            const isHovered = hovered === item.label;
            const isActive = item.href !== "#" && pathname === item.href;
            const bg = isActive ? "#9c1c1c" : isHovered ? "#1a1a1a" : "#111111";
            const fg = "#f0f0f0";
            const fgOpacity = isActive ? 1 : isHovered ? 0.9 : 0.5;
            return (
              <MotionLink
                key={item.label}
                href={item.href}
                className="flex-1 flex flex-col justify-between p-5 cursor-pointer"
                style={{
                  backgroundColor: bg,
                  border: `1px solid ${isActive ? "transparent" : "rgba(255,255,255,0.06)"}`,
                  borderRadius: "4px",
                }}
                onHoverStart={() => setHovered(item.label)}
                onHoverEnd={() => setHovered(null)}
                onClick={close}
                whileHover={{ scale: 1.025 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <div className="flex justify-between items-start">
                  <span
                    className="text-[13px] font-medium transition-colors duration-200"
                    style={{ color: fg, opacity: fgOpacity, fontFamily: "var(--font-mono)" }}
                  >
                    {item.idx}
                  </span>
                  <motion.div
                    animate={{ rotate: isHovered || isActive ? 45 : 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    style={{ originX: "50%", originY: "50%", display: "flex" }}
                  >
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path
                        d="M7.17418 1.66471L0.574525 1.66471L0.589256 6.74452e-05L10.0173 6.90346e-05L10.0173 9.42815L8.3527 9.44288L8.3527 2.84322L1.17851 10.0174L3.1533e-06 8.8389L7.17418 1.66471Z"
                        fill={fg}
                        opacity={fgOpacity}
                      />
                    </svg>
                  </motion.div>
                </div>
                <span
                  className="text-[14px] font-bold leading-tight transition-colors duration-200"
                  style={{ color: fg }}
                >
                  {item.label}
                </span>
              </MotionLink>
            );
          })}
        </div>

        {/* Bottom controls */}
        <div className="flex flex-col gap-1.5 mt-1">
          <motion.a
            href={buildWhatsAppLink(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3 text-[14px] font-bold text-center"
            style={{ backgroundColor: "#9c1c1c", color: "#f0f0f0", borderRadius: "4px" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Agendar no WhatsApp
          </motion.a>

          <div className="p-1 flex items-center gap-0.5" style={{ backgroundColor: "#111111", borderRadius: "4px" }}>
            <button
              type="button"
              onClick={() => setLang("en")}
              className="flex-1 py-1 text-[12px] font-bold text-center transition-all duration-200"
              style={{
                backgroundColor: lang === "en" ? "#1a1a1a" : "transparent",
                color: lang === "en" ? "#f0f0f0" : "rgba(255,255,255,0.3)",
                borderRadius: "3px",
              }}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("pt")}
              className="flex-1 py-1 text-[12px] font-bold text-center transition-all duration-200"
              style={{
                backgroundColor: lang === "pt" ? "#1a1a1a" : "transparent",
                color: lang === "pt" ? "#f0f0f0" : "rgba(255,255,255,0.3)",
                borderRadius: "3px",
              }}
            >
              Português
            </button>
          </div>

          <div className="px-3 py-2 flex items-center justify-center gap-4" style={{ backgroundColor: "#111111", borderRadius: "4px" }}>
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href={buildWhatsAppLink(WHATSAPP_DEFAULT_MESSAGE)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
          </div>
        </div>
      </nav>
    </>
  );
}
