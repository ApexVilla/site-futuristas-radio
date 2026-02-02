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
            <div className="relative flex flex-col h-full">
              <div className="relative h-96 md:h-full min-h-[400px] overflow-hidden">
                <Reveal width="100%" variant="slide-right" duration={0.8} className="h-full">
                  <img
                    src="/director.png"
                    alt="Lcdo. Jhonny Gutiérrez"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-gray-900/10"></div>
                </Reveal>
              </div>
              <div className="p-8 bg-vinotinto text-white text-center">
                <Reveal variant="fade-up" delay={0.2}>
                  <p className="font-serif italic font-bold text-lg md:text-xl leading-relaxed">
                    "Hoy confieso con gratitud:
                    todo lo que soy, todo lo que sé y todo lo que tengo
                    nace únicamente de la gracia de mi Señor Jesucristo.
                    A Él sea toda la gloria, hoy y siempre."
                  </p>
                </Reveal>
              </div>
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
                  text="Lcdo. Jhonny Gutiérrez"
                  className="font-serif text-2xl font-bold text-gray-900 mb-2 justify-start"
                />
                <p className="text-lg text-vinotinto font-medium mb-6">El mentor de tú voz</p>
              </Reveal>

              <Reveal delay={0.4} variant="fade-up">
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Con una destacada trayectoria en los medios, Lcdo. Jhonny Gutiérrez lidera Futuristas de la Radio con la visión de potenciar el talento de cada estudiante. Su experiencia garantiza una formación de alto nivel, práctica y orientada al éxito profesional. Egresado y Certificado por dos prestigiosas universidades en Venezuela 🇻🇪 La Universidad Central de Venezuela y la Universidad del Zulia, así como de la Universidad Tecnológica Metropolitana de Potosí y la Universidad Bolivariana de Ecuador.
                </p>
              </Reveal>

              <Reveal delay={0.6} variant="fade-up">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-vinotinto" size={20} />
                    <span className="font-medium text-gray-800">Magíster en Teología, mención Comunicación Social</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-vinotinto" size={20} />
                    <span className="font-medium text-gray-800">Comunicador Social</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-vinotinto" size={20} />
                    <span className="font-medium text-gray-800">Conferencista (Certificación Internacional)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-vinotinto" size={20} />
                    <span className="font-medium text-gray-800">Locutor y Productor de Radio profesional Certificado</span>
                  </div>

                </div>

              </Reveal>

              <Reveal delay={0.8} variant="fade-up">
                <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
                  <a href="https://www.instagram.com/jhonnygutierrez?igsh=MWo0N3dodG50M3E0bg==" target="_blank" rel="noopener noreferrer" className="transition-all duration-300 transform hover:scale-110 hover:shadow-lg rounded-xl overflow-hidden" aria-label="Instagram">
                    <svg width="40" height="40" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M96 0H36C16.1 0 0 16.1 0 36V96C0 115.9 16.1 132 36 132H96C115.9 132 132 115.9 132 96V36C132 16.1 115.9 0 96 0Z" fill="url(#instagram-gradient-new)" />
                      <defs>
                        <radialGradient id="instagram-gradient-new" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(38.5 137.5) rotate(-90) scale(143 148.5)">
                          <stop stopColor="#FFDD55" />
                          <stop offset="0.1" stopColor="#FFDD55" />
                          <stop offset="0.5" stopColor="#FF543E" />
                          <stop offset="1" stopColor="#C837AB" />
                        </radialGradient>
                      </defs>
                      <path d="M66 32C47.2 32 32 47.2 32 66C32 84.8 47.2 100 66 100C84.8 100 100 84.8 100 66C100 47.2 84.8 32 66 32ZM66 88C53.8 88 44 78.2 44 66C44 53.8 53.8 44 66 44C78.2 44 88 53.8 88 66C88 78.2 78.2 88 66 88ZM109 31C109 35.4 105.4 39 101 39C96.6 39 93 35.4 93 31C93 26.6 96.6 23 101 23C105.4 23 109 26.6 109 31Z" fill="white" />
                    </svg>
                  </a>
                  <a href="https://www.facebook.com/share/15Zq7J22vX/" target="_blank" rel="noopener noreferrer" className="transition-all duration-300 transform hover:scale-110 hover:shadow-lg rounded-xl overflow-hidden" aria-label="Facebook">
                    <svg width="40" height="40" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M132 66C132 29.5 102.5 0 66 0C29.5 0 0 29.5 0 66C0 99 24.1 126.4 55.7 131.3V85.1H38.9V66H55.7V51.4C55.7 34.8 65.6 25.7 80.7 25.7C88 25.7 95.6 27 95.6 27V43.3H87.2C78.9 43.3 76.4 48.4 76.4 53.7V66H94.8L91.8 85.1H76.4V131.3C108 126.4 132 99 132 66Z" fill="#1877F2" />
                      <path d="M91.8 85.1L94.8 66H76.4V53.7C76.4 48.4 78.9 43.3 87.2 43.3H95.6V27C95.6 27 88 25.7 80.7 25.7C65.6 25.7 55.7 34.8 55.7 51.4V66H38.9V85.1H55.7V131.3C59.1 131.9 62.5 132.1 66 132.1C69.5 132.1 72.9 131.9 76.3 131.3V85.1H91.8Z" fill="white" />
                    </svg>
                  </a>
                  <a href="https://wa.me/584121110878" target="_blank" rel="noopener noreferrer" className="transition-all duration-300 transform hover:scale-110 hover:shadow-lg rounded-xl overflow-hidden" aria-label="WhatsApp">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="12" fill="#25D366" />
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="white" />
                    </svg>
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