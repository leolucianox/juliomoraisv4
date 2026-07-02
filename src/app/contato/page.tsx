import ContactForm from "@/components/sections/contato/contact-form";
import Footer from "@/components/sections/footer";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const InstagramIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.9-4.44 9.9-9.9C21.96 6.45 17.5 2 12.04 2Zm5.8 14.1c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.3-1.64-.6-2.88-1.24-4.76-4.13-4.9-4.32-.14-.19-1.17-1.56-1.17-2.98s.73-2.11 1-2.4c.24-.27.53-.34.71-.34.18 0 .35.002.5.008.16.007.38-.06.6.46.24.56.8 1.95.87 2.09.07.14.12.31.02.5-.1.19-.15.3-.29.47-.14.16-.3.36-.43.48-.14.13-.29.28-.13.55.17.27.75 1.24 1.61 2 1.11.99 2.04 1.3 2.31 1.44.27.14.43.12.6-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.53.72 1.79.85.27.13.44.19.51.3.07.11.07.63-.17 1.31Z"/>
  </svg>
);

export default function Contato() {
  return (
    <div className="flex flex-col gap-4 p-4" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Main section — fills the first viewport on desktop, stacks on mobile */}
      <div className="flex flex-col lg:flex-row gap-4 lg:h-[calc(100vh-32px)]">

        {/* Left column — 40% */}
        <div className="flex flex-col gap-4 min-w-0 lg:flex-[40_1_0%]">

          {/* Map card — 60% height */}
          <div className="relative overflow-hidden h-[300px] lg:h-auto lg:flex-[6_1_0%]" style={{ borderRadius: "4px" }}>
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-46.7050%2C-23.5620%2C-46.6800%2C-23.5480&layer=mapnik&marker=-23.5556%2C-46.6910"
              style={{ width: "100%", height: "100%", border: "none", display: "block" }}
              loading="lazy"
              title="Localização do estúdio de Julio Morais"
            />
            {/* Location label overlay */}
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              pointerEvents: "none",
            }}>
              <div style={{
                backgroundColor: "#9c1c1c",
                color: "#f0f0f0",
                padding: "4px 10px",
                borderRadius: 4,
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: "nowrap",
                boxShadow: "0 2px 8px rgba(156,28,28,0.3)",
                fontFamily: "var(--font-mono)",
              }}>
                Estúdio Julio Morais
              </div>
              <div style={{ width: 2, height: 10, backgroundColor: "#9c1c1c" }} />
              <div style={{ width: 10, height: 10, backgroundColor: "#9c1c1c", borderRadius: "50%" }} />
            </div>
          </div>

          {/* Info card — 40% height */}
          <div
            className="overflow-hidden flex flex-col lg:flex-row min-h-[180px] lg:flex-[4_1_0%]"
            style={{ backgroundColor: "#111111", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {/* Left: headline + social */}
            <div style={{
              flex: 1,
              minWidth: 0,
              padding: "28px 20px 24px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 20,
            }}>
              <div style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center" }}>
                <h2 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(22px, 1.8vw, 32px)",
                  fontWeight: 800,
                  color: "#f0f0f0",
                  lineHeight: 1.0,
                  margin: 0,
                  wordBreak: "break-word",
                }}>
                  Vamos conversar!
                </h2>
              </div>
              <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
                <a href="#" aria-label="Instagram" style={{ display: "flex" }}><InstagramIcon /></a>
                <a href="#" aria-label="WhatsApp" style={{ display: "flex" }}><WhatsAppIcon /></a>
              </div>
            </div>

            {/* Sub-card */}
            <div
              className="w-full min-w-0 border-t lg:w-[46%] lg:border-t-0 lg:border-l"
              style={{
                backgroundColor: "#3c1010",
                borderRadius: "4px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderColor: "rgba(150,40,40,0.25)",
              }}
            >
              <span style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 22,
                color: "#f0f0f0",
                letterSpacing: "-0.02em",
              }}>
                MORAIS.
              </span>
              <div>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, margin: 0, lineHeight: 1.7, fontFamily: "var(--font-mono)", wordBreak: "break-word" }}>
                  contato@<wbr />juliomoraistattoo.com
                </p>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, margin: 0, lineHeight: 1.7, fontFamily: "var(--font-mono)" }}>
                  {WHATSAPP_DISPLAY}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column — 60%, form card */}
        <div className="min-w-0 min-h-[560px] lg:min-h-0 lg:flex-[60_1_0%]">
          <ContactForm />
        </div>
      </div>

      <div className="h-4" />
      {/* Footer */}
      <Footer />
    </div>
  );
}
