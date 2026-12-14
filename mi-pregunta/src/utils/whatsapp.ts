/**
 * Utilidad para generar enlaces internacionales de WhatsApp con mensaje prellenado
 * correctamente codificado. No envía nada automáticamente: solo abre la app/web
 * para que ella revise y decida pulsar enviar.
 */

const WHATSAPP_PHONE_INTL = '584142124201';

const DEFAULT_ACCEPTANCE_MESSAGE =
  '¡Sí quiero ser tu novia! ❤️🇲🇽🇻🇪 Me encantó tu sorpresa y quiero que construyamos algo bonito juntos.';

/**
 * Construye la URL oficial wa.me con codificación segura mediante encodeURIComponent.
 */
export function buildWhatsAppUrl(message: string = DEFAULT_ACCEPTANCE_MESSAGE): string {
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE_INTL}?text=${encodedText}`;
}

/**
 * Abre WhatsApp en una nueva pestaña de forma segura (sin autoenvío).
 */
export function openWhatsAppResponse(message?: string): void {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
