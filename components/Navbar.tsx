import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion as framerMotion, AnimatePresence } from 'framer-motion';
import { useRouter, Link } from './Router';
import { NavItem } from '../types';
import { imageProps } from '../images';

const navItems: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/#about' },
  { label: 'Cursos', href: '/#courses' },
  { label: 'Beneficios', href: '/#beneficios' },
  { label: 'Graduados', href: '/#testimonios' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contacto', href: '/#contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { path, navigate } = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smart routing click handler that scrolls or navigates
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.includes('#')) {
      e.preventDefault();
      const [routePath, hash] = href.split('#');
      
      const targetId = hash;
      
      if (path !== '/' && routePath === '/') {
        navigate('/');
        // Wait for dynamic render of homepage, then smooth scroll to ID
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    setIsOpen(false);
  };

  return (
    <framerMotion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed w-full z-50 transition-all duration-500 ease-in-out border-b ${isScrolled
        ? 'bg-[#800020]/95 backdrop-blur-md shadow-xl py-2 border-white/10'
        : 'bg-transparent py-4 border-transparent'
        }`}
    >
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center gap-4">
          <framerMotion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center shrink-0"
          >
            <Link to="/" className="flex items-center gap-3">
              <div className={`relative rounded-full overflow-hidden shadow-md transition-all duration-300 transform hover:scale-105 bg-white shrink-0 ${isScrolled ? 'w-12 h-12 md:w-16 md:h-16' : 'w-16 h-16 md:w-24 md:h-24'}`}>
                <img {...imageProps('/img/logo.webp', '(min-width: 768px) 96px, 64px')} alt="Futuristas de la Radio, ir al inicio" className="w-full h-full object-cover" />
              </div>
            </Link>
          </framerMotion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex flex-1 justify-end items-center md:space-x-4 lg:space-x-8">
            {navItems.map((item, index) => {
              const isBlogActive = item.href === '/blog' && (path === '/blog' || path.startsWith('/blog/'));
              const isActive = (item.href === '/' && path === '/') || isBlogActive;

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`font-semibold text-xs lg:text-sm tracking-widest transition-colors duration-300 uppercase ${
                    isActive 
                      ? 'text-[#D4AF37] border-b border-[#D4AF37]/50 pb-1' 
                      : 'text-white/80 hover:text-[#D4AF37]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            
            <a
              href="https://wa.me/584121110878?text=Hola!%20Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20sus%20cursos%20disponibles."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider bg-[#D4AF37] text-[#121316] hover:bg-white hover:text-[#800020] transition-all duration-300 transform hover:scale-105"
            >
              Inscríbete
            </a>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none text-white hover:text-[#D4AF37] transition-colors"
              aria-label="Menú principal"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <framerMotion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-full left-0 w-full bg-[#1C1D21] border-t border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="px-6 pt-4 pb-8 space-y-3 flex flex-col items-center">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="block px-3 py-3 text-base font-bold text-white hover:text-[#D4AF37] border-b border-white/5 w-full text-center tracking-wider uppercase"
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://wa.me/584121110878?text=Hola!%20Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20sus%20cursos%20disponibles."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-6 w-full text-center px-6 py-4 rounded-full font-bold bg-[#D4AF37] text-[#121316] hover:bg-white transition-all uppercase text-sm tracking-widest"
              >
                Inscríbete Ahora
              </a>
            </div>
          </framerMotion.div>
        )}
      </AnimatePresence>
    </framerMotion.nav>
  );
};

export default Navbar;