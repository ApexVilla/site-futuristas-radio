import React from 'react';
import { Star, CheckCircle, Instagram, Facebook } from 'lucide-react';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';

const Director: React.FC = () => {
  return (
    <section id="director" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Image Side */}
            <div className="relative h-96 md:h-auto overflow-hidden">
              <Reveal width="100%" variant="slide-right" duration={0.8} className="h-full">
                <img
                  src="/director.png"
                  alt="Jhonny Gutiérrez"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-gray-900/10"></div>
              </Reveal>
            </div>

            {/* Content Side */}
            <div className="p-8 md:p-16 flex flex-col justify-center bg-gradient-to-br from-white to-gray-100">
              <Reveal variant="fade-up">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="text-yellow-500 fill-yellow-500" size={20} />
                  <span className="font-bold text-vinotinto uppercase tracking-widest text-sm">Dirección Académica</span>
                </div>
              </Reveal>

              <Reveal delay={0.2} variant="slide-left">
                <TextReveal
                  text="Jhonny Gutiérrez"
                  className="font-serif text-4xl font-bold text-gray-900 mb-2 justify-start"
                />
                <p className="text-lg text-red-brand font-medium mb-6">El mentor de tu voz</p>
              </Reveal>

              <Reveal delay={0.4} variant="fade-up">
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Con una destacada trayectoria en los medios, Jhonny Gutiérrez lidera Futuristas de la Radio con la visión de potenciar el talento de cada estudiante. Su experiencia garantiza una formación de alto nivel, práctica y orientada al éxito profesional.
                </p>
              </Reveal>

              <Reveal delay={0.6} variant="fade-up">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-vinotinto" size={20} />
                    <span className="font-medium text-gray-800">Comunicador Social</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-vinotinto" size={20} />
                    <span className="font-medium text-gray-800">Conferencista</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-vinotinto" size={20} />
                    <span className="font-medium text-gray-800">Locutor y Productor Profesional Certificado</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.8} variant="fade-up">
                <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
                  <a href="#" className="p-3 bg-gray-100 rounded-full text-vinotinto hover:bg-vinotinto hover:text-white transition-all duration-300 transform hover:scale-110 shadow-sm hover:shadow-md group" aria-label="Instagram">
                    <Instagram size={24} />
                  </a>
                  <a href="#" className="p-3 bg-gray-100 rounded-full text-vinotinto hover:bg-vinotinto hover:text-white transition-all duration-300 transform hover:scale-110 shadow-sm hover:shadow-md group" aria-label="Facebook">
                    <Facebook size={24} />
                  </a>
                  <span className="self-center text-sm font-medium text-gray-500 ml-2">Síguenos en redes</span>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Director;