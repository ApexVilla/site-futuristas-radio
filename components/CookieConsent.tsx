import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
// `m` dentro do MotionProvider (LazyMotion): sem o motor de projeção do framer-motion no bundle
// (que lia window.innerWidth ao montar cada elemento animado). O JSX continua usando `motion.*`.
import { AnimatePresence, m as motion, useReducedMotion } from 'framer-motion';
import { MotionProvider } from './MotionProvider';
import { Cookie, X } from 'lucide-react';
import { Link } from './Router';
import { LEGAL_ROUTES } from './legalInfo';
import {
  CONSENT_STORAGE_KEY,
  OptionalCategory,
  onOpenCookieSettings,
  readConsent,
  saveConsent,
} from './consent';

type Optional = Record<OptionalCategory, boolean>;

const NONE: Optional = { analytics: false, marketing: false };
const ALL: Optional = { analytics: true, marketing: true };
const EASE = [0.22, 1, 0.36, 1] as const;

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Aviso de cookies + panel de configuración.
 *
 * No renderiza nada en el servidor ni en el primer render del cliente: solo
 * aparece tras montar (useEffect), así la hidratación del HTML prerenderizado
 * coincide siempre.
 */
const CookieConsent: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const ids = useId();
  const [mounted, setMounted] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draft, setDraft] = useState<Optional>(NONE);
  const [status, setStatus] = useState('');

  const bannerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogTitleRef = useRef<HTMLHeadingElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
    if (!readConsent()) setBannerOpen(true);
  }, []);

  const openSettings = useCallback(() => {
    const active = document.activeElement;
    returnFocusRef.current = active instanceof HTMLElement && active !== document.body ? active : null;
    const current = readConsent();
    setDraft(current ? { analytics: current.choices.analytics, marketing: current.choices.marketing } : NONE);
    setSettingsOpen(true);
  }, []);

  useEffect(() => onOpenCookieSettings(openSettings), [openSettings]);

  // Devuelve el foco a quien abrió el panel. Tras decidir, el aviso se cierra:
  // si el panel se abrió desde el aviso, el foco no vuelve a un botón que sale.
  const restoreFocus = (bannerClosing: boolean) => {
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (!target || !target.isConnected) return;
    if (bannerClosing && bannerRef.current?.contains(target)) return;
    window.setTimeout(() => target.focus(), 0);
  };

  const decide = (choices: Optional, message: string) => {
    saveConsent(choices);
    setStatus(message);
    setBannerOpen(false);
    if (settingsOpen) {
      setSettingsOpen(false);
      restoreFocus(true);
    }
  };

  const closeSettings = () => {
    setSettingsOpen(false);
    restoreFocus(false);
  };

  // Altura del aviso en --cookie-banner-altura (en <html>) mientras está abierto: en el celular
  // el botón flotante de WhatsApp sube por encima del aviso, el pie de página gana ese espacio
  // al final y el foco del teclado no queda tapado (scroll-padding-bottom en index.css).
  // Contrato con components/FloatingWhatsApp.tsx y components/Footer.tsx (agente de UI).
  useEffect(() => {
    const raiz = document.documentElement;
    const aviso = bannerRef.current;
    if (!bannerOpen || !aviso || typeof ResizeObserver === 'undefined') {
      raiz.style.removeProperty('--cookie-banner-altura');
      return;
    }
    const observador = new ResizeObserver(([entrada]) => {
      const alto = entrada.borderBoxSize?.[0]?.blockSize ?? entrada.contentRect.height;
      // + 12 px del bottom-3 del aviso.
      raiz.style.setProperty('--cookie-banner-altura', `${Math.ceil(alto) + 12}px`);
    });
    observador.observe(aviso);
    return () => {
      observador.disconnect();
      raiz.style.removeProperty('--cookie-banner-altura');
    };
  }, [bannerOpen, mounted]);

  // Panel modal: foco inicial, bloqueo de scroll y Esc.
  useEffect(() => {
    if (!settingsOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = window.requestAnimationFrame(() => dialogTitleRef.current?.focus());
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [settingsOpen]);

  const onDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      closeSettings();
      return;
    }
    if (event.key !== 'Tab' || !dialogRef.current) return;
    const focusable: HTMLElement[] = Array.from<HTMLElement>(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === dialogTitleRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  // Esc en el aviso: lo oculta en esta visita sin guardar ninguna elección.
  const onBannerKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      setBannerOpen(false);
      setStatus('Aviso de cookies ocultado. Puedes configurarlas desde el pie de página.');
    }
  };

  if (!mounted) return null;

  const bannerTitleId = `${ids}-banner-title`;
  const bannerTextId = `${ids}-banner-text`;
  const dialogTitleId = `${ids}-dialog-title`;
  const dialogTextId = `${ids}-dialog-text`;

  const fade = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.15 } }
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 24 },
        transition: { duration: 0.45, ease: EASE },
      };

  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.15 } }
    : {
        initial: { opacity: 0, scale: 0.96, y: 24 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.96, y: 24 },
        transition: { type: 'spring' as const, damping: 25, stiffness: 300 },
      };

  const buttonBase =
    'py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1D21]';
  const acceptClass = `${buttonBase} bg-[#D4AF37] hover:bg-[#c49e27] text-[#121316]`;
  const rejectClass = `${buttonBase} bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#D4AF37]/50 text-white`;
  const linkClass =
    'text-[#D4AF37] underline underline-offset-2 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm';

  const categories: {
    key: 'necessary' | OptionalCategory;
    title: string;
    badge: string;
    description: string;
  }[] = [
    {
      key: 'necessary',
      title: 'Necesarias',
      badge: 'Siempre activas',
      description: `Permiten que el sitio funcione y guardan esta elección en tu navegador (almacenamiento local «${CONSENT_STORAGE_KEY}»). No se pueden desactivar.`,
    },
    {
      key: 'analytics',
      title: 'Analíticas',
      badge: 'No se usan actualmente',
      description:
        'Servirían para medir de forma agregada cómo se usa el sitio. Hoy no usamos ninguna herramienta de análisis. Si la incorporamos, te volveremos a pedir permiso antes de activarla.',
    },
    {
      key: 'marketing',
      title: 'Marketing',
      badge: 'No se usan actualmente',
      description:
        'Servirían para medir campañas o mostrar publicidad personalizada en otras plataformas. Hoy no usamos ninguna. Si la incorporamos, te volveremos a pedir permiso.',
    },
  ];

  return (
    <MotionProvider>
      <div className="sr-only" role="status" aria-live="polite">
        {status}
      </div>

      <AnimatePresence>
        {bannerOpen && (
          <motion.div
            key="cookie-banner"
            ref={bannerRef}
            role="region"
            aria-labelledby={bannerTitleId}
            aria-describedby={bannerTextId}
            onKeyDown={onBannerKeyDown}
            className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:w-[28rem] z-[60]"
            {...fade}
          >
            <div className="bg-[#1C1D21]/95 backdrop-blur-md text-white p-5 sm:p-6 rounded-3xl border border-[#D4AF37]/20 shadow-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#D4AF37]/10 w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                  <Cookie className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                </div>
                <h2 id={bannerTitleId} className="text-lg font-bold text-white leading-tight">
                  Tu privacidad
                </h2>
              </div>
              <p id={bannerTextId} className="text-gray-300 text-sm leading-relaxed mb-5">
                Este sitio no usa cookies de análisis ni de publicidad. Solo guardamos en tu navegador la elección que
                hagas aquí. Más información en la{' '}
                <Link to={LEGAL_ROUTES.cookies} className={linkClass}>
                  Política de Cookies
                </Link>
                .
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  className={`${rejectClass} px-4`}
                  onClick={() => decide(NONE, 'Preferencias guardadas: cookies opcionales rechazadas.')}
                >
                  Rechazar
                </button>
                <button
                  type="button"
                  className={`${acceptClass} px-4`}
                  onClick={() => decide(ALL, 'Preferencias guardadas: cookies opcionales aceptadas.')}
                >
                  Aceptar
                </button>
                <button
                  type="button"
                  className={`${buttonBase} px-4 col-span-2 sm:col-span-1 text-gray-300 hover:text-[#D4AF37] border border-transparent`}
                  aria-haspopup="dialog"
                  onClick={openSettings}
                >
                  Configurar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {settingsOpen && (
          <motion.div
            key="cookie-settings"
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.25 }}
            onClick={closeSettings}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={dialogTitleId}
              aria-describedby={dialogTextId}
              onKeyDown={onDialogKeyDown}
              onClick={(event) => event.stopPropagation()}
              className="relative bg-[#1C1D21] text-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[2rem] border border-[#D4AF37]/20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] p-6 sm:p-8"
              {...panelMotion}
            >
              <button
                type="button"
                onClick={closeSettings}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                aria-label="Cerrar configuración de cookies"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800020]/30 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-4">
                Preferencias
              </span>
              <h2
                id={dialogTitleId}
                ref={dialogTitleRef}
                tabIndex={-1}
                className="text-2xl font-bold text-white mb-3 pr-10 focus:outline-none"
              >
                Configurar cookies
              </h2>
              <p id={dialogTextId} className="text-gray-400 text-sm leading-relaxed mb-6">
                Elige qué categorías permites. Las opcionales están desactivadas por defecto y puedes cambiar tu elección
                cuando quieras desde «Configurar cookies», en el pie de página.
              </p>

              <ul className="space-y-3 mb-6">
                {categories.map((category) => {
                  const isNecessary = category.key === 'necessary';
                  const checked = isNecessary ? true : draft[category.key as OptionalCategory];
                  const labelId = `${ids}-${category.key}-label`;
                  const descId = `${ids}-${category.key}-desc`;
                  return (
                    <li key={category.key} className="bg-[#121316]/60 p-4 rounded-2xl border border-white/5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span id={labelId} className="font-bold text-white">
                              {category.title}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                                isNecessary
                                  ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/25'
                                  : 'bg-white/5 text-gray-400 border-white/10'
                              }`}
                            >
                              {category.badge}
                            </span>
                          </div>
                          <p id={descId} className="text-gray-400 text-xs leading-relaxed">
                            {category.description}
                          </p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={checked}
                          aria-labelledby={labelId}
                          aria-describedby={descId}
                          disabled={isNecessary}
                          onClick={() =>
                            !isNecessary &&
                            setDraft((prev) => ({
                              ...prev,
                              [category.key]: !prev[category.key as OptionalCategory],
                            }))
                          }
                          className={`relative inline-flex h-6 w-11 shrink-0 mt-0.5 rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121316] ${
                            checked ? 'bg-[#D4AF37] border-[#D4AF37]' : 'bg-white/10 border-white/15'
                          } ${isNecessary ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute top-0.5 left-0.5 h-[18px] w-[18px] rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${
                              checked ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <p className="text-gray-500 text-xs mb-2 text-center">
                Detalles en la{' '}
                <Link to={LEGAL_ROUTES.cookies} className={linkClass} onClick={() => setSettingsOpen(false)}>
                  Política de Cookies
                </Link>{' '}
                y la{' '}
                <Link to={LEGAL_ROUTES.privacy} className={linkClass} onClick={() => setSettingsOpen(false)}>
                  Política de Privacidad
                </Link>
                .
              </p>

              {/* Acciones fijas al pie del panel: siempre visibles aunque el contenido se desplace en móvil. */}
              <div className="sticky -bottom-6 sm:-bottom-8 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 px-6 sm:px-8 py-4 sm:py-5 bg-[#1C1D21] border-t border-white/5 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  className={`${rejectClass} px-2 sm:px-4 leading-tight`}
                  onClick={() => decide(NONE, 'Preferencias guardadas: cookies opcionales rechazadas.')}
                >
                  Rechazar todas
                </button>
                <button
                  type="button"
                  className={`${rejectClass} px-2 sm:px-4 leading-tight`}
                  onClick={() => decide(draft, 'Preferencias de cookies guardadas.')}
                >
                  Guardar selección
                </button>
                <button
                  type="button"
                  className={`${acceptClass} px-2 sm:px-4 leading-tight`}
                  onClick={() => decide(ALL, 'Preferencias guardadas: cookies opcionales aceptadas.')}
                >
                  Aceptar todas
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionProvider>
  );
};

export default CookieConsent;
