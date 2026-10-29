// Datos de contacto y rutas usados por las páginas legales, el aviso de
// cookies y el formulario de mensajes. Solo datos que ya publica el sitio.

export const LEGAL_LAST_UPDATED = '29 de octubre de 2026';

export const SITE_NAME = 'Futuristas de la Radio';
export const SITE_URL = 'https://futuristasdelaradio.com';
export const CONTACT_EMAIL = 'futuristasdelaradio@gmail.com';
export const WHATSAPP_NUMBER = '584121110878';
export const WHATSAPP_DISPLAY = '+58 412-111-08-78';
export const INSTAGRAM_HANDLE = 'futuristasdelaradio';

export const LEGAL_ROUTES = {
  privacy: '/politica-de-privacidad',
  cookies: '/politica-de-cookies',
  terms: '/terminos-y-condiciones',
} as const;

export const LEGAL_PAGES = [
  { to: LEGAL_ROUTES.privacy, label: 'Política de Privacidad' },
  { to: LEGAL_ROUTES.cookies, label: 'Política de Cookies' },
  { to: LEGAL_ROUTES.terms, label: 'Términos y Condiciones' },
] as const;

/** Enlace wa.me al WhatsApp oficial, con el texto ya codificado. */
export function buildWhatsAppUrl(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
