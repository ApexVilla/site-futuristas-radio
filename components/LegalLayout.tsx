import React from 'react';
import { ArrowLeft, Calendar, FileText, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from './Router';
import { SEO } from './SEO';
import {
  CONTACT_EMAIL,
  LEGAL_LAST_UPDATED,
  LEGAL_PAGES,
  SITE_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from './legalInfo';

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalLayoutProps {
  /** Ruta canónica de la página, p. ej. /politica-de-privacidad. */
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}

// Bloques de texto con el mismo estilo de los artículos del blog.
export const LegalP: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-5">{children}</p>
);

export const LegalList: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
  <ul className="list-disc pl-6 space-y-3 my-5 text-gray-300 text-base md:text-lg leading-relaxed marker:text-[#D4AF37]">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

export const LegalStrong: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <strong className="text-[#D4AF37] font-bold">{children}</strong>
);

export const LegalNote: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="border-l-4 border-[#D4AF37] bg-[#800020]/10 p-6 rounded-r-xl my-6 text-gray-200 text-base md:text-lg leading-relaxed">
    {children}
  </div>
);

export const LegalLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  const className = 'text-[#D4AF37] underline underline-offset-2 hover:text-white transition-colors';
  if (/^(https?:|mailto:)/.test(to)) {
    const external = to.startsWith('http');
    return (
      <a
        href={to}
        className={className}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
};

export const LegalLayout: React.FC<LegalLayoutProps> = ({ path, title, seoTitle, seoDescription, intro, sections }) => {
  const whatsappUrl = buildWhatsAppUrl('Hola! Tengo una consulta sobre la privacidad o las condiciones de uso del sitio web.');

  return (
    <>
      <SEO title={seoTitle} description={seoDescription} canonicalUrl={`${SITE_URL}${path}`} />

      <div className="bg-[#121316] min-h-screen pt-24 pb-20 text-white relative overflow-hidden">
        <div className="absolute top-40 right-0 w-96 h-96 bg-[#800020]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-40 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-8">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#D4AF37] transition-colors font-medium text-sm">
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al Inicio</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <article className="lg:col-span-8 min-w-0">
              <header className="mb-10">
                <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800020]/30 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-4">
                  Información Legal
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">{title}</h1>
                <div className="flex items-center gap-2 text-xs md:text-sm text-gray-400 pb-6 border-b border-white/10">
                  <Calendar className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Última actualización: {LEGAL_LAST_UPDATED}</span>
                </div>
              </header>

              <div className="mb-10">{intro}</div>

              {sections.map((section, index) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-titulo`} className="mb-10">
                  <h2
                    id={`${section.id}-titulo`}
                    className="text-2xl md:text-3xl font-bold text-white mb-4 font-sans tracking-wide"
                  >
                    <span className="text-[#D4AF37]">{index + 1}.</span> {section.title}
                  </h2>
                  {section.content}
                </section>
              ))}
            </article>

            <aside className="lg:col-span-4 space-y-8">
              <nav
                aria-label="Contenido de la página"
                className="bg-[#1C1D21]/80 backdrop-blur-md p-6 rounded-3xl border border-white/5 shadow-xl"
              >
                <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  <span>En esta página</span>
                </h2>
                <ol className="space-y-2.5 text-sm">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className="text-gray-400 hover:text-[#D4AF37] transition-colors leading-snug flex gap-2">
                        <span className="text-[#D4AF37] font-bold">{index + 1}.</span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <nav
                aria-label="Documentos legales"
                className="bg-[#1C1D21]/80 backdrop-blur-md p-6 rounded-3xl border border-white/5 shadow-xl"
              >
                <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Documentos legales</span>
                </h2>
                <ul className="space-y-2.5 text-sm">
                  {LEGAL_PAGES.map((page) => (
                    <li key={page.to}>
                      {page.to === path ? (
                        <span className="text-[#D4AF37] font-semibold" aria-current="page">
                          {page.label}
                        </span>
                      ) : (
                        <Link to={page.to} className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                          {page.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="bg-gradient-to-br from-[#800020]/90 to-[#121316] p-8 rounded-3xl border border-[#D4AF37]/35 shadow-2xl space-y-5">
                <h2 className="text-xl font-bold text-white leading-tight">¿Dudas sobre tus datos?</h2>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Escríbenos y te responderemos. Para ejercer tus derechos, indica «Privacidad» en el asunto o al inicio del mensaje.
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Privacidad')}`}
                  className="flex items-center gap-2 text-sm text-gray-200 hover:text-[#D4AF37] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#121316] font-bold transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageCircle className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};
