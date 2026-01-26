import React from 'react';
import { ChevronRight, PlayCircle, Instagram, Facebook } from 'lucide-react';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/krystal_studio.png"
          alt="Estudio de radio profesional"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vinotinto-900/90 via-vinotinto-dark/80 to-black/60 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white pt-32">
        <Reveal variant="zoom-in" duration={0.8}>
          <div className="inline-block px-4 py-1.5 mb-6 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm">
            <span className="text-sm font-medium tracking-wider uppercase text-red-100">La excelencia se aprende</span>
          </div>
        </Reveal>

        <Reveal delay={0.2} variant="slide-right">
          <div className="flex justify-center mb-6">
            <TextReveal
              text='Academia " Futuristas de la Radio"'
              className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-wide"
            />
          </div>
        </Reveal>

        <Reveal delay={0.4} variant="blur-in">
          <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light max-w-3xl mx-auto">
            Formación profesional en locución, Oratoria, Comunicación Efectiva, producción para Radio y Periodismo.
            Fórmate y Potencia tú talento con los mejores.
          </p>
        </Reveal>

        <Reveal delay={0.6} variant="fade-up">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: ["0px 0px 0px rgba(230, 57, 70, 0)", "0px 0px 20px rgba(230, 57, 70, 0.5)", "0px 0px 0px rgba(230, 57, 70, 0)"]
              }}
              transition={{
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                scale: { duration: 0.2 }
              }}
            >
              <a
                href="#contact"
                className="group px-8 py-4 bg-red-brand text-white rounded-full font-bold text-lg transition-all hover:bg-red-700 flex items-center gap-2"
              >
                Inscríbete ahora
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
            <a
              href="#courses"
              className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-full font-semibold text-lg transition-all hover:bg-white/20 hover:scale-105 flex items-center gap-2"
            >
              <PlayCircle size={20} />
              Ver nuestros cursos
            </a>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <a href="#" className="p-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white hover:bg-white hover:text-red-brand transition-all duration-300 transform hover:scale-110" aria-label="Instagram">
              <Instagram size={24} />
            </a>
            <a href="#" className="p-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white hover:bg-white hover:text-red-brand transition-all duration-300 transform hover:scale-110" aria-label="Facebook">
              <Facebook size={24} />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;