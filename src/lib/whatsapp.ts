export const WHATSAPP_NUMBER = "5511999999999";
export const WHATSAPP_DISPLAY = "(11) 99999-9999";

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá, Julio! Vim pelo site e gostaria de agendar uma tatuagem.";
