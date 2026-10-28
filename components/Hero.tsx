import React from 'react';
import { ChevronRight, PlayCircle } from 'lucide-react';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';
import { m, useReducedMotion } from 'framer-motion';
import { FOCO_ESCURO, AREA_TOQUE } from './foco';
import { imageProps } from '../images';

const Hero: React.FC = () => {
  // Só afeta a transição (não o HTML renderizado), então não diverge entre servidor e cliente.
  const reduzirMovimento = useReducedMotion();
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          {...imageProps('/img/krystal-studio.webp')}
          alt=""
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vinotinto-900/90 via-vinotinto-dark/80 to-black/60 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white pt-36 pb-12 md:pt-32">
        <Reveal variant="zoom-in" duration={0.8}>
          <div className="inline-block px-4 py-1.5 mb-6 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm shadow-lg">
            <span className="text-sm font-medium tracking-wider uppercase text-red-100">La excelencia se aprende</span>
          </div>
        </Reveal>

        {/* O h1 é o LCP da página: fica visível desde o primeiro paint (sem fade de opacidade);
            resta só um deslizamento curto de transform. Com reduced-motion, não se move. */}
        <m.div initial={{ x: 24 }} animate={{ x: 0 }} transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <div className="flex justify-center mb-6">
            {/* Sem quebra a partir de 360 px (ajuste anterior); em 320 px (zoom de 400%) a 2ª linha
                quebra, senão o título e o resto do hero eram cortados nas bordas. */}
            <h1 className="font-serif font-bold leading-tight tracking-wide drop-shadow-lg text-center">
              <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl whitespace-nowrap">Academia de Locución</span>{' '}
              <span className="block text-3xl sm:text-5xl md:text-6xl lg:text-7xl min-[360px]:whitespace-nowrap">"Futuristas de la Radio"</span>
            </h1>
          </div>
        </m.div>

        <Reveal delay={0.4} variant="blur-in">
          <p className="text-lg md:text-2xl text-gray-200 mb-10 font-light max-w-3xl mx-auto text-balance leading-relaxed">
            Formación profesional en locución, Oratoria, Comunicación Efectiva, producción para Radio y Periodismo.
            <strong className="block mt-2 font-medium text-white">Fórmate y potencia tu talento con los mejores.</strong>
          </p>
        </Reveal>

        <Reveal delay={0.6} variant="fade-up">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* tabIndex -1: o whileTap do framer-motion torna o invólucro focável e criava uma parada
                extra de Tab antes do próprio link. */}
            <m.div
              tabIndex={-1}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ scale: { duration: 0.2 } }}
              className="relative w-full sm:w-auto"
            >
              {/* Brilho pulsante: antes era box-shadow animado em JS a cada quadro (não compositável,
                  ocupava a thread principal sem parar). Agora a sombra é fixa numa camada e só a
                  opacidade dela pulsa, no compositor. Mesmo desenho: 0 -> 20px rgba(230,57,70,.5) -> 0. */}
              <m.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 shadow-[0px_0px_20px_rgba(230,57,70,0.5)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: reduzirMovimento ? 0 : Infinity, ease: "easeInOut" }}
              />
              <a
                href="#contact"
                className={`relative group px-8 py-4 bg-red-brand text-white rounded-full font-bold text-lg transition-all hover:bg-red-700 flex items-center justify-center gap-2 w-full sm:w-auto shadow-xl ${FOCO_ESCURO}`}
              >
                Inscríbete ahora
                <ChevronRight size={20} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
              </a>
            </m.div>
            <a
              href="#courses"
              className={`px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-full font-semibold text-lg transition-all hover:bg-white/20 hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto shadow-lg ${FOCO_ESCURO}`}
            >
              <PlayCircle size={20} aria-hidden="true" />
              Ver nuestros cursos
            </a>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <a href="https://www.instagram.com/futuristasdelaradio/" target="_blank" rel="noopener noreferrer" className={`transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 rounded-xl ${AREA_TOQUE} ${FOCO_ESCURO}`} aria-label="Instagram de Futuristas de la Radio">
              <svg className="w-10 h-10 md:w-12 md:h-12 drop-shadow-md" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M96 0H36C16.1 0 0 16.1 0 36V96C0 115.9 16.1 132 36 132H96C115.9 132 132 115.9 132 96V36C132 16.1 115.9 0 96 0Z" fill="url(#instagram-gradient-hero)" />
                <defs>
                  <radialGradient id="instagram-gradient-hero" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(38.5 137.5) rotate(-90) scale(143 148.5)">
                    <stop stopColor="#FFDD55" />
                    <stop offset="0.1" stopColor="#FFDD55" />
                    <stop offset="0.5" stopColor="#FF543E" />
                    <stop offset="1" stopColor="#C837AB" />
                  </radialGradient>
                </defs>
                <path d="M66 32C47.2 32 32 47.2 32 66C32 84.8 47.2 100 66 100C84.8 100 100 84.8 100 66C100 47.2 84.8 32 66 32ZM66 88C53.8 88 44 78.2 44 66C44 53.8 53.8 44 66 44C78.2 44 88 53.8 88 66C88 78.2 78.2 88 66 88ZM109 31C109 35.4 105.4 39 101 39C96.6 39 93 35.4 93 31C93 26.6 96.6 23 101 23C105.4 23 109 26.6 109 31Z" fill="white" />
              </svg>
            </a>
            <a href="https://www.facebook.com/FuturistasdelaRadio" target="_blank" rel="noopener noreferrer" className={`transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 rounded-full ${AREA_TOQUE} ${FOCO_ESCURO}`} aria-label="Facebook de Futuristas de la Radio">
              <svg className="w-10 h-10 md:w-12 md:h-12 drop-shadow-md" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M132 66C132 29.5 102.5 0 66 0C29.5 0 0 29.5 0 66C0 99 24.1 126.4 55.7 131.3V85.1H38.9V66H55.7V51.4C55.7 34.8 65.6 25.7 80.7 25.7C88 25.7 95.6 27 95.6 27V43.3H87.2C78.9 43.3 76.4 48.4 76.4 53.7V66H94.8L91.8 85.1H76.4V131.3C108 126.4 132 99 132 66Z" fill="#1877F2" />
                <path d="M91.8 85.1L94.8 66H76.4V53.7C76.4 48.4 78.9 43.3 87.2 43.3H95.6V27C95.6 27 88 25.7 80.7 25.7C65.6 25.7 55.7 34.8 55.7 51.4V66H38.9V85.1H55.7V131.3C59.1 131.9 62.5 132.1 66 132.1C69.5 132.1 72.9 131.9 76.3 131.3V85.1H91.8Z" fill="white" />
              </svg>
            </a>
            <a href="https://wa.me/584121110878" target="_blank" rel="noopener noreferrer" className={`transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 rounded-full ${AREA_TOQUE} ${FOCO_ESCURO}`} aria-label="WhatsApp de Futuristas de la Radio">
              <svg className="w-10 h-10 md:w-12 md:h-12 drop-shadow-md" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="#25D366" />
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="white" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden="true" className="absolute bottom-10 left-1/2 transform -translate-x-1/2 motion-safe:animate-bounce text-white/50 hidden md:block">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;