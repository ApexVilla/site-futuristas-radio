import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { useRouter } from './Router';
import { NavItem } from '../types';
import { MotionProvider } from './MotionProvider';
import { handleInternalLink, goTo, isModifiedClick, prefersReducedMotion } from './sectionNav';
import { FOCO_ESCURO } from './foco';
import { imageProps } from '../images';

const navItems: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/#about' },
  { label: 'Cursos', href: '/#courses' },
  { label: 'Beneficios', href: '/#beneficios' },
  { label: 'Graduados', href: '/#graduados' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contacto', href: '/#contact' },
];

// Seções da home observadas para destacar o item do menu correspondente (scroll-spy).
// Seções sem item (público, diretor, comunidade) mantêm o último destaque.
const SECOES: Record<string, string> = {
  home: '/',
  about: '/#about',
  beneficios: '/#beneficios',
  courses: '/#courses',
  graduados: '/#graduados',
  // Depoimentos reais (quando houver) também contam como "Graduados".
  testimonios: '/#graduados',
  contact: '/#contact',
};

const WHATSAPP_INSCRIPCION = 'https://wa.me/584121110878?text=Hola!%20Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20sus%20cursos%20disponibles.';

type Atual = { href: string; tipo: 'page' | 'location' | 'true' } | null;

const itemAtual = (path: string, secao: string | null): Atual => {
  if (path === '/') return secao && secao !== '/' ? { href: secao, tipo: 'location' } : { href: '/', tipo: 'page' };
  if (path === '/blog') return { href: '/blog', tipo: 'page' };
  if (path.startsWith('/blog/')) return { href: '/blog', tipo: 'true' };
  if (path.startsWith('/cursos/')) return { href: '/#courses', tipo: 'true' };
  return null;
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [secao, setSecao] = useState<string | null>(null);
  const { path, navigate } = useRouter();
  const sentinelaRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);
  // Destino escolhido no menu móvel: a navegação/rolagem só acontece depois que o menu termina
  // de fechar. A animação de altura do menu faz o framer-motion medir a página e devolver a
  // rolagem para a posição anterior (window.scrollTo), o que cancelava a rolagem até a seção.
  const destinoPendenteRef = useRef<(() => void) | null>(null);

  // Fundo do header ao rolar: observa uma sentinela de 20 px no topo do documento em vez de
  // ler window.scrollY a cada evento de scroll (evita reflow forçado e já acerta o estado
  // quando a página recarrega no meio).
  useEffect(() => {
    const el = sentinelaRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setIsScrolled(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Destaque da seção visível na home.
  useEffect(() => {
    setSecao(null);
    if (path !== '/' || typeof IntersectionObserver === 'undefined') return;
    const visiveis = new Set<string>();
    const ordem = Object.keys(SECOES);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visiveis.add(e.target.id);
          else visiveis.delete(e.target.id);
        }
        const ativa = ordem.filter((id) => visiveis.has(id)).pop();
        if (ativa) setSecao(SECOES[ativa]);
      },
      // Faixa fina um pouco acima do meio da tela.
      { rootMargin: '-40% 0px -59% 0px' },
    );
    ordem.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [path]);

  // Foco do teclado nunca escondido atrás do header fixo nem do aviso de cookies (WCAG 2.4.11).
  // O Chromium já respeita scroll-padding ao focar; o WebKit (Safari) não, e o elemento focado
  // podia ficar sob o header ou sob o aviso. Só age quando a última interação foi pelo teclado.
  useEffect(() => {
    let teclado = false;
    const aoTeclar = (e: KeyboardEvent) => { if (e.key === 'Tab') teclado = true; };
    const aoApontar = () => { teclado = false; };
    const aoFocar = (e: FocusEvent) => {
      const el = e.target;
      if (!teclado || !(el instanceof HTMLElement) || headerRef.current?.contains(el)) return;
      if (el.closest('[role="dialog"], [role="region"][aria-labelledby]')) return;
      requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const topo = headerRef.current?.getBoundingClientRect().bottom ?? 0;
        const aviso = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cookie-banner-altura')) || 0;
        if (r.top < topo || r.bottom > window.innerHeight - aviso) {
          el.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
        }
      });
    };
    document.addEventListener('keydown', aoTeclar, true);
    document.addEventListener('pointerdown', aoApontar, true);
    document.addEventListener('focusin', aoFocar);
    return () => {
      document.removeEventListener('keydown', aoTeclar, true);
      document.removeEventListener('pointerdown', aoApontar, true);
      document.removeEventListener('focusin', aoFocar);
    };
  }, []);

  // Fecha o menu ao trocar de página (inclusive pelo botão voltar).
  useEffect(() => {
    setIsOpen(false);
  }, [path]);

  // Menu móvel aberto: trava a rolagem do fundo, fecha com Esc, com toque fora
  // e quando a tela passa para o layout de desktop.
  useEffect(() => {
    if (!isOpen) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        botaoRef.current?.focus();
      }
    };
    const aoTocar = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const aoMudarLargura = () => {
      if (desktop.matches) setIsOpen(false);
    };
    document.addEventListener('keydown', aoTeclar);
    document.addEventListener('pointerdown', aoTocar);
    desktop.addEventListener('change', aoMudarLargura);
    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener('keydown', aoTeclar);
      document.removeEventListener('pointerdown', aoTocar);
      desktop.removeEventListener('change', aoMudarLargura);
    };
  }, [isOpen]);

  const atual = itemAtual(path, secao);

  const aoClicar = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    handleInternalLink(e, href, path, navigate);
  };

  const aoClicarMovel = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    const origem = path;
    destinoPendenteRef.current = () => goTo(href, origem, navigate);
    setIsOpen(false);
  };

  const aoTerminarDeFechar = () => {
    const ir = destinoPendenteRef.current;
    destinoPendenteRef.current = null;
    ir?.();
  };

  return (
    <MotionProvider>
    {/* Sentinela do estado "rolado" (fora do fluxo, invisível). */}
    <div ref={sentinelaRef} aria-hidden="true" className="absolute top-0 left-0 h-5 w-px pointer-events-none" />
    <m.header
      ref={headerRef}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed w-full z-50 transition-[background-color,border-color,box-shadow,padding] duration-500 ease-in-out border-b ${isScrolled
        ? 'bg-[#800020]/95 backdrop-blur-md shadow-xl py-2 border-white/10'
        : 'bg-transparent py-4 border-transparent'
        }`}
    >
      <nav aria-label="Principal" className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center gap-4">
          <m.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center shrink-0"
          >
            <a
              href="/"
              onClick={(e) => aoClicar(e, '/')}
              aria-label="Futuristas de la Radio, ir al inicio"
              className={`flex items-center gap-3 rounded-full ${FOCO_ESCURO}`}
            >
              <div className={`relative rounded-full overflow-hidden shadow-md transition-all duration-300 transform hover:scale-105 bg-white shrink-0 ${isScrolled ? 'w-12 h-12 md:w-16 md:h-16' : 'w-16 h-16 md:w-24 md:h-24'}`}>
                <img {...imageProps('/img/logo.webp', '(min-width: 768px) 96px, 64px')} alt="Futuristas de la Radio, ir al inicio" className="w-full h-full object-cover" />
              </div>
            </a>
          </m.div>

          {/* Desktop Menu (a partir de 1024 px: entre 768 e 1023 os itens não cabiam e o botão Inscríbete era cortado) */}
          <div className="hidden lg:flex flex-1 justify-end items-center lg:space-x-6 xl:space-x-8">
            {navItems.map((item) => {
              const ativo = atual?.href === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => aoClicar(e, item.href)}
                  aria-current={ativo ? atual!.tipo : undefined}
                  className={`relative font-semibold text-xs lg:text-sm tracking-widest transition-colors duration-300 uppercase rounded-sm after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] ${FOCO_ESCURO} ${ativo
                    ? 'text-[#D4AF37] border-b border-[#D4AF37]/50 pb-1'
                    : 'text-white/80 hover:text-[#D4AF37]'
                    }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href={WHATSAPP_INSCRIPCION}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider bg-[#D4AF37] text-[#121316] hover:bg-white hover:text-[#800020] transition-all duration-300 transform hover:scale-105 ${FOCO_ESCURO}`}
            >
              Inscríbete
            </a>
          </div>

          {/* Mobile Button: ícone de 28 px com área de toque de 44 px (p-2 compensado por -m-2) */}
          <div className="lg:hidden flex items-center">
            <button
              ref={botaoRef}
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 -m-2 rounded-lg text-white hover:text-[#D4AF37] transition-colors ${FOCO_ESCURO}`}
              aria-label="Menú principal"
              aria-expanded={isOpen}
              aria-controls="menu-movil"
            >
              {isOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence onExitComplete={aoTerminarDeFechar}>
          {isOpen && (
            <m.div
              id="menu-movil"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden absolute top-full left-0 w-full bg-[#1C1D21] border-t border-white/10 shadow-2xl overflow-hidden"
            >
              {/* Altura limitada à tela: em celular deitado o fim da lista continua alcançável. */}
              <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain">
                <ul className="px-6 pt-4 pb-8 space-y-3 flex flex-col items-center">
                  {navItems.map((item) => {
                    const ativo = atual?.href === item.href;
                    return (
                      <li key={item.label} className="w-full">
                        <a
                          href={item.href}
                          onClick={(e) => aoClicarMovel(e, item.href)}
                          aria-current={ativo ? atual!.tipo : undefined}
                          className={`block px-3 py-3 text-base font-bold border-b w-full text-center tracking-wider uppercase rounded-sm ${FOCO_ESCURO} ${ativo ? 'text-[#D4AF37] border-[#D4AF37]/50 underline decoration-2 underline-offset-8 decoration-[#D4AF37]/60' : 'text-white hover:text-[#D4AF37] border-white/5'}`}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                  <li className="w-full mt-6">
                    <a
                      href={WHATSAPP_INSCRIPCION}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className={`block w-full text-center px-6 py-4 rounded-full font-bold bg-[#D4AF37] text-[#121316] hover:bg-white transition-all uppercase text-sm tracking-widest ${FOCO_ESCURO}`}
                    >
                      Inscríbete Ahora
                    </a>
                  </li>
                </ul>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </nav>
    </m.header>
    </MotionProvider>
  );
};

export default Navbar;
