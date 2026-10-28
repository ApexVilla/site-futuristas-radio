import React, { useSyncExternalStore } from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { useRouter, Link } from './Router';
import { Reveal } from './Reveal';
import { MotionProvider } from './MotionProvider';
import { handleInternalLink } from './sectionNav';
import { FOCO_ESCURO, AREA_TOQUE } from './foco';
import { LEGAL_PAGES } from './legalInfo';
import { openCookieSettings } from './consent';
import { imageProps } from '../images';

// Ano do copyright: na pré-renderização não há ano (null) e o cliente completa depois da
// hidratação, sem divergência entre o HTML do servidor e o primeiro render do cliente.
const semAssinatura = () => () => {};
const useAnoAtual = () => useSyncExternalStore(semAssinatura, () => new Date().getFullYear(), () => null);

// Links rápidos: área de toque maior (py) sem mudar o espaçamento desenhado (-my).
const LINK_RAPIDO = `inline-block py-1 -my-1 rounded-sm hover:text-[#D4AF37] transition-colors ${FOCO_ESCURO}`;

const Footer: React.FC = () => {
  const { path, navigate } = useRouter();
  const ano = useAnoAtual();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    handleInternalLink(e, href, path, navigate);
  };

  return (
    <MotionProvider>
    {/* pb-28 no celular: o botão flutuante do WhatsApp não cobre a última linha do rodapé.
        + --cookie-banner-altura: com o aviso de cookies aberto, o fim do rodapé ainda rola para cima dele. */}
    <footer id="contact" className="bg-[#121316] text-white pt-20 pb-[calc(7rem+var(--cookie-banner-altura,0px))] md:pb-[calc(2.5rem+var(--cookie-banner-altura,0px))] border-t border-white/5 relative overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#800020]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <Reveal variant="fade-up">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-full bg-white shadow-lg overflow-hidden shrink-0">
                  <img {...imageProps('/img/logo.webp', '64px')} alt="Logo de la Academia de Locución Futuristas de la Radio" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
                <h2 className="font-serif text-lg font-bold leading-tight">
                  Academia <br /><span className="text-[#D4AF37]">"Futuristas de la Radio"</span>
                </h2>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Más de 21 años formando oradores, locutores y podcasters con ética, excelencia y máximo profesionalismo académico en Venezuela y toda Latinoamérica.
              </p>
            </Reveal>
          </div>

          {/* Column 2: Contact & Locations (Local SEO value) */}
          <div className="space-y-6">
            <Reveal delay={0.2} variant="fade-up">
              <h3 className="font-bold text-lg mb-4 text-[#D4AF37] uppercase tracking-wider text-sm">Contacto y Sedes</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center gap-3">
                  <Phone className="text-[#D4AF37] shrink-0" size={16} />
                  <span>0412-111-08-78</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-[#D4AF37] shrink-0" size={16} />
                  <span>futuristasdelaradio@gmail.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="text-[#D4AF37] shrink-0 mt-1" size={16} />
                  <span>Sede Central: La Campiña, Caracas. Cabinas equipadas presenciales.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="text-[#D4AF37] shrink-0 mt-1" size={16} />
                  <span>Sedes Académicas: Caracas • Valencia • Maracay • Barquisimeto • Maracaibo • Online.</span>
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-6">
            <Reveal delay={0.4} variant="fade-up">
              <h3 className="font-bold text-lg mb-4 text-[#D4AF37] uppercase tracking-wider text-sm">Enlaces Rápidos</h3>
              <ul className="space-y-2.5 text-sm text-gray-400">
                <li><a href="/" onClick={(e) => handleNavClick(e, '/')} className={LINK_RAPIDO}>Inicio</a></li>
                <li><a href="/#about" onClick={(e) => handleNavClick(e, '/#about')} className={LINK_RAPIDO}>Nosotros</a></li>
                <li><a href="/#courses" onClick={(e) => handleNavClick(e, '/#courses')} className={LINK_RAPIDO}>Nuestros Cursos</a></li>
                <li><a href="/#beneficios" onClick={(e) => handleNavClick(e, '/#beneficios')} className={LINK_RAPIDO}>Beneficios</a></li>
                <li><a href="/blog" onClick={(e) => handleNavClick(e, '/blog')} className={`${LINK_RAPIDO} font-semibold`}>Blog Educativo</a></li>
              </ul>
            </Reveal>
          </div>

          {/* Column 4: Social media connect */}
          <div className="space-y-6">
            <Reveal delay={0.6} variant="fade-up">
              <h3 className="font-bold text-lg mb-4 text-[#D4AF37] uppercase tracking-wider text-sm">Síguenos</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-4">Acompáñanos en nuestras redes sociales y mantente al día con tips y promociones semanales.</p>
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/futuristasdelaradio/" target="_blank" rel="noopener noreferrer" className={`transition-transform duration-300 transform hover:scale-110 rounded-lg ${AREA_TOQUE} ${FOCO_ESCURO}`} aria-label="Instagram de Futuristas de la Radio">
                  <svg width="36" height="36" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M96 0H36C16.1 0 0 16.1 0 36V96C0 115.9 16.1 132 36 132H96C115.9 132 132 115.9 132 96V36C132 16.1 115.9 0 96 0Z" fill="url(#instagram-gradient-footer)" />
                    <defs>
                      <radialGradient id="instagram-gradient-footer" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(38.5 137.5) rotate(-90) scale(143 148.5)">
                        <stop stopColor="#FFDD55" />
                        <stop offset="0.1" stopColor="#FFDD55" />
                        <stop offset="0.5" stopColor="#FF543E" />
                        <stop offset="1" stopColor="#C837AB" />
                      </radialGradient>
                    </defs>
                    <path d="M66 32C47.2 32 32 47.2 32 66C32 84.8 47.2 100 66 100C84.8 100 100 84.8 100 66C100 47.2 84.8 32 66 32ZM66 88C53.8 88 44 78.2 44 66C44 53.8 53.8 44 66 44C78.2 44 88 53.8 88 66C88 78.2 78.2 88 66 88ZM109 31C109 35.4 105.4 39 101 39C96.6 39 93 35.4 93 31C93 26.6 96.6 23 101 23C105.4 23 109 26.6 109 31Z" fill="white" />
                  </svg>
                </a>
                <a href="https://www.facebook.com/FuturistasdelaRadio" target="_blank" rel="noopener noreferrer" className={`transition-transform duration-300 transform hover:scale-110 rounded-full ${AREA_TOQUE} ${FOCO_ESCURO}`} aria-label="Facebook de Futuristas de la Radio">
                  <svg width="36" height="36" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M132 66C132 29.5 102.5 0 66 0C29.5 0 0 29.5 0 66C0 99 24.1 126.4 55.7 131.3V85.1H38.9V66H55.7V51.4C55.7 34.8 65.6 25.7 80.7 25.7C88 25.7 95.6 27 95.6 27V43.3H87.2C78.9 43.3 76.4 48.4 76.4 53.7V66H94.8L91.8 85.1H76.4V131.3C108 126.4 132 99 132 66Z" fill="#1877F2" />
                    <path d="M91.8 85.1L94.8 66H76.4V53.7C76.4 48.4 78.9 43.3 87.2 43.3H95.6V27C95.6 27 88 25.7 80.7 25.7C65.6 25.7 55.7 34.8 55.7 51.4V66H38.9V85.1H55.7V131.3C59.1 131.9 62.5 132.1 66 132.1C69.5 132.1 72.9 131.9 76.3 131.3V85.1H91.8Z" fill="white" />
                  </svg>
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-gray-400 text-xs">
          <nav aria-label="Información legal" className="mb-5">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-gray-400">
              {LEGAL_PAGES.map((page) => (
                <li key={page.to}>
                  <Link to={page.to} className="hover:text-[#D4AF37] transition-colors">{page.label}</Link>
                </li>
              ))}
              <li>
                <button type="button" onClick={() => openCookieSettings()} className="hover:text-[#D4AF37] transition-colors" aria-haspopup="dialog">
                  Configurar cookies
                </button>
              </li>
            </ul>
          </nav>
          <Reveal variant="blur-in" delay={0.8}>
            <p>&copy; {ano ? `${ano} ` : ''}Academia Futuristas de la Radio. Todos los derechos reservados. Optimizado para Venezuela y América Latina.</p>
          </Reveal>
        </div>
      </div>
    </footer>
    </MotionProvider>
  );
};

export default Footer;