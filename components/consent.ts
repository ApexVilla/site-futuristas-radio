/**
 * Consentimiento de cookies y almacenamiento opcional.
 *
 * Hoy el sitio no usa cookies ni herramientas de análisis o marketing. Lo único
 * que se guarda en el navegador es la elección hecha en el aviso, en
 * localStorage (clave CONSENT_STORAGE_KEY). Ese registro es estrictamente
 * necesario y no requiere consentimiento propio.
 *
 * Para incorporar en el futuro un script opcional (p. ej. analítica):
 *   1. Describirlo en pages/CookiePolicy.tsx y en la categoría correspondiente.
 *   2. Subir CONSENT_VERSION: las elecciones anteriores dejan de valer y el
 *      aviso vuelve a pedir permiso, ya informado de la nueva herramienta.
 *   3. Cargarlo solo si hasConsent('analytics') es true y reaccionar a
 *      onConsentChange() (cargar al aceptar, dejar de usarlo al rechazar).
 *   4. Ajustar la CSP del Traefik para el nuevo origen.
 *
 * Todo es seguro para SSR: sin window/localStorage no hay consentimiento.
 */

export type ConsentCategory = 'necessary' | 'analytics' | 'marketing';
export type OptionalCategory = Exclude<ConsentCategory, 'necessary'>;

export interface ConsentChoices {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
}

export interface StoredConsent {
  version: number;
  /** Fecha ISO 8601 de la elección. */
  date: string;
  choices: ConsentChoices;
}

export const CONSENT_VERSION = 1;
export const CONSENT_STORAGE_KEY = 'futuristas-cookie-consent';

const OPEN_SETTINGS_EVENT = 'futuristas:open-cookie-settings';
const CHANGE_EVENT = 'futuristas:cookie-consent-change';

const isBrowser = () => typeof window !== 'undefined';

function storage(): Storage | null {
  if (!isBrowser()) return null;
  try {
    return window.localStorage;
  } catch {
    // Navegadores con almacenamiento bloqueado lanzan al acceder.
    return null;
  }
}

/** Elección vigente, o null si no hay una válida para esta versión. */
export function readConsent(): StoredConsent | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (parsed?.version !== CONSENT_VERSION || typeof parsed.date !== 'string' || !parsed.choices) {
      return null;
    }
    return {
      version: CONSENT_VERSION,
      date: parsed.date,
      choices: {
        necessary: true,
        analytics: parsed.choices.analytics === true,
        marketing: parsed.choices.marketing === true,
      },
    };
  } catch {
    return null;
  }
}

/** Guarda la elección (con versión y fecha) y avisa a quien esté escuchando. */
export function saveConsent(optional: Record<OptionalCategory, boolean>): StoredConsent {
  const consent: StoredConsent = {
    version: CONSENT_VERSION,
    date: new Date().toISOString(),
    choices: { necessary: true, analytics: optional.analytics, marketing: optional.marketing },
  };
  const store = storage();
  if (store) {
    try {
      store.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
    } catch {
      // Sin almacenamiento la elección vale solo para esta visita.
    }
  }
  if (isBrowser()) {
    window.dispatchEvent(new CustomEvent<StoredConsent>(CHANGE_EVENT, { detail: consent }));
  }
  return consent;
}

/**
 * ¿Hay permiso para esta categoría? Las necesarias siempre lo tienen; las
 * opcionales solo con una elección explícita y vigente.
 */
export function hasConsent(category: ConsentCategory): boolean {
  if (category === 'necessary') return true;
  return readConsent()?.choices[category] === true;
}

/** Suscripción a cambios de consentimiento. Devuelve la función para anularla. */
export function onConsentChange(listener: (consent: StoredConsent) => void): () => void {
  if (!isBrowser()) return () => undefined;
  const handler = (event: Event) => listener((event as CustomEvent<StoredConsent>).detail);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}

/** Abre el panel de configuración (enlace «Configurar cookies» del pie, etc.). */
export function openCookieSettings(): void {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

export function onOpenCookieSettings(listener: () => void): () => void {
  if (!isBrowser()) return () => undefined;
  window.addEventListener(OPEN_SETTINGS_EVENT, listener);
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, listener);
}
