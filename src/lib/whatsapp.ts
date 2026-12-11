/** Builds a WhatsApp click-to-chat link (wa.me). Returns undefined when no number is configured. */
export function whatsappLink(number: string | null | undefined, text: string) {
  const digits = (number || "").replace(/\D/g, "");
  if (digits.length < 10) return undefined;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
