"use client";

import { useState } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const inputBase: React.CSSProperties = {
  width: "100%",
  backgroundColor: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 4,
  padding: "10px 14px",
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
  color: "#f0f0f0",
};

const labelBase: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
  color: "rgba(255,255,255,0.35)",
  display: "block",
  marginBottom: 5,
  fontFamily: "var(--font-mono)",
};

function Field({
  label,
  type = "text",
  value,
  onChange,
  alignBottom = false,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  alignBottom?: boolean;
}) {
  return (
    <div style={alignBottom ? { height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end" } : undefined}>
      <label style={labelBase}>{label}</label>
      <input type={type} style={inputBase} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function CheckboxRow({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label style={{ display: "flex", alignItems: "flex-start", gap: 8, cursor: "pointer" }}>
      <div
        onClick={onChange}
        style={{
          width: 14,
          height: 14,
          borderRadius: 3,
          border: "1.5px solid rgba(255,255,255,0.2)",
          backgroundColor: checked ? "#9c1c1c" : "transparent",
          flexShrink: 0,
          marginTop: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {checked && (
          <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
            <path d="M1 3L3 5L7 1" stroke="#f0f0f0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", lineHeight: 1.5 }}>{label}</span>
    </label>
  );
}

export default function ContactForm() {
  const [terms, setTerms] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const canSend = name.trim().length > 0 && message.trim().length > 0 && terms;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;

    const lines = [
      `Olá, Julio! Meu nome é ${name}.`,
      message,
      phone ? `Meu telefone: ${phone}` : null,
      email ? `Meu email: ${email}` : null,
    ].filter(Boolean);

    window.open(buildWhatsAppLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="flex flex-col min-h-[560px] lg:min-h-0 lg:h-full"
      style={{ backgroundColor: "#111111", padding: "32px", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.08)" }}
    >
      {/* Badge */}
      <span style={{
        display: "inline-block",
        alignSelf: "flex-start",
        backgroundColor: "rgba(156,28,28,0.1)",
        color: "#e0524f",
        borderRadius: 4,
        padding: "4px 14px",
        fontSize: 13,
        fontWeight: 700,
        marginBottom: 22,
        border: "1px solid rgba(156,28,28,0.15)",
        fontFamily: "var(--font-mono)",
      }}>
        Agendar no WhatsApp
      </span>

      {/* Heading */}
      <h1 style={{
        fontFamily: "var(--font-display)",
        fontSize: "clamp(28px, 2.8vw, 50px)",
        fontWeight: 800,
        color: "#f0f0f0",
        lineHeight: 1.05,
        margin: 0,
      }}>
        Alguma dúvida?<br />Fala comigo.
      </h1>

      {/* Subtitle */}
      <p style={{ fontSize: 15, color: "#888888", margin: "8px 0 24px" }}>
        Preenche o formulário e ele já monta a mensagem pra você me chamar direto no WhatsApp.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, minHeight: 0 }}>
        <Field label="Nome *" value={name} onChange={setName} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="WhatsApp / Telefone" type="tel" value={phone} onChange={setPhone} alignBottom />
          <Field label="Email (opcional)" type="email" value={email} onChange={setEmail} alignBottom />
        </div>

        {/* Textarea grows to fill available space */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
          <label style={labelBase}>Sua ideia de tattoo *</label>
          <textarea
            placeholder="Conta o estilo, tamanho, local do corpo e alguma referência..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              ...inputBase,
              flex: 1,
              resize: "none",
              minHeight: 0,
            }}
          />
        </div>

        {/* Checkbox */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <CheckboxRow
            checked={terms}
            onChange={() => setTerms((v) => !v)}
            label="Li e aceito ser contatado pelo WhatsApp para tratar da minha tattoo."
          />
        </div>

        {/* Send button */}
        <div className="flex justify-center lg:justify-end" style={{ marginTop: 2 }}>
          <button
            type="submit"
            disabled={!canSend}
            style={{
              backgroundColor: "#9c1c1c",
              color: "#f0f0f0",
              borderRadius: 4,
              padding: "10px 26px",
              fontSize: 15,
              fontWeight: 700,
              border: "none",
              cursor: canSend ? "pointer" : "not-allowed",
              opacity: canSend ? 1 : 0.4,
              letterSpacing: "0.02em",
              fontFamily: "var(--font-display)",
            }}
          >
            Enviar pelo WhatsApp →
          </button>
        </div>
      </form>
    </div>
  );
}
