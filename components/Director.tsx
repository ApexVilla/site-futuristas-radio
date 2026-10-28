import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { Reveal } from './Reveal';
import { FOCO_CLARO } from './foco';
import { imageProps } from '../images';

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
                    {...imageProps('/img/director.webp', '(min-width: 768px) 860px, 100vw')}
                    alt="Lcdo. Jhonny Gutiérrez, director de la Academia de Locución Futuristas de la Radio"
                    loading="lazy"
                    decoding="async"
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
            <div className="p-8 md:p-20 flex flex-col justify-center bg-white">
              <Reveal variant="fade-up">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-yellow-100 p-2 rounded-lg">
                    <Star className="text-yellow-500 fill-yellow-500" size={18} aria-hidden="true" />
                  </div>
                  {/* text-vinotinto (antes vinotinto/40: contraste 2,4:1 a 10 px). */}
                  <span className="font-black text-vinotinto uppercase tracking-[0.3em] text-[10px]">Dirección Académica</span>
                </div>
              </Reveal>

              <Reveal delay={0.2} variant="fade-up">
                {/* Sem quebra no celular a partir de 360 px (ajuste anterior). Em 320 px (zoom de 400%)
                    e entre 768 e 1279 px a coluna é estreita para o tamanho do título, e o nome era
                    cortado pelo overflow-hidden do cartão: ali ele quebra. */}
                <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-2 leading-tight min-[360px]:whitespace-nowrap md:whitespace-normal xl:whitespace-nowrap">
                  Lcdo. Jhonny Gutiérrez
                </h2>
                <p className="text-xl text-vinotinto font-semibold mb-8 tracking-tight">El mentor de tu voz</p>
              </Reveal>

              <Reveal delay={0.4} variant="fade-up">
                <div className="relative mb-10 text-gray-600 leading-relaxed text-base md:text-lg">
                  <div aria-hidden="true" className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-vinotinto/20 via-vinotinto/5 to-transparent rounded-full hidden md:block"></div>
                  <p>
                    Con una destacada trayectoria en los medios, el <strong>Lcdo. Jhonny Gutiérrez</strong> lidera <span className="text-vinotinto font-medium">Futuristas de la Radio</span> con la visión de potenciar el talento de cada estudiante. 
                  </p>
                  <p className="mt-4">
                    Su experiencia garantiza una formación de alto nivel, práctica y orientada al éxito profesional. Egresado y Certificado por prestigiosas universidades como la <strong>Universidad Central de Venezuela (UCV)</strong> y la <strong>Universidad del Zulia (LUZ)</strong>, además de instituciones internacionales en México y Ecuador.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.6} variant="fade-up">
                <ul className="grid grid-cols-1 gap-4 mb-12">
                  <li className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-vinotinto/20 transition-all duration-300">
                    <CheckCircle className="text-vinotinto mt-1 shrink-0" size={20} aria-hidden="true" />
                    <span className="text-gray-700 font-medium">Magíster en Teología, mención Comunicación Social</span>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-vinotinto/20 transition-all duration-300">
                    <CheckCircle className="text-vinotinto mt-1 shrink-0" size={20} aria-hidden="true" />
                    <span className="text-gray-700 font-medium">Comunicador Social & Conferencista Internacional</span>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-vinotinto/20 transition-all duration-300">
                    <CheckCircle className="text-vinotinto mt-1 shrink-0" size={20} aria-hidden="true" />
                    <span className="text-gray-700 font-medium">Locutor y Productor de Radio Profesional Certificado</span>
                  </li>
                </ul>
              </Reveal>

              <Reveal delay={0.8} variant="fade-up">
                <div className="flex flex-wrap items-center gap-6 pt-10 border-t border-gray-100">
                  <div className="flex gap-4">
                    <a 
                      href="https://www.instagram.com/jhonnygutierrez/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={`transition-transform duration-300 transform hover:scale-110 hover:shadow-xl rounded-xl overflow-hidden shadow-sm ${FOCO_CLARO}`}
                      aria-label="Instagram del Lcdo. Jhonny Gutiérrez"
                    >
                      <svg width="44" height="44" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M96 0H36C16.1 0 0 16.1 0 36V96C0 115.9 16.1 132 36 132H96C115.9 132 132 115.9 132 96V36C132 16.1 115.9 0 96 0Z" fill="url(#instagram-gradient-director)" />
                        <defs>
                          <radialGradient id="instagram-gradient-director" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(38.5 137.5) rotate(-90) scale(143 148.5)">
                            <stop stopColor="#FFDD55" />
                            <stop offset="0.1" stopColor="#FFDD55" />
                            <stop offset="0.5" stopColor="#FF543E" />
                            <stop offset="1" stopColor="#C837AB" />
                          </radialGradient>
                        </defs>
                        <path d="M66 32C47.2 32 32 47.2 32 66C32 84.8 47.2 100 66 100C84.8 100 100 84.8 100 66C100 47.2 84.8 32 66 32ZM66 88C53.8 88 44 78.2 44 66C44 53.8 53.8 44 66 44C78.2 44 88 53.8 88 66C88 78.2 78.2 88 66 88ZM109 31C109 35.4 105.4 39 101 39C96.6 39 93 35.4 93 31C93 26.6 96.6 23 101 23C105.4 23 109 26.6 109 31Z" fill="white" />
                      </svg>
                    </a>
                    <a 
                      href="https://www.facebook.com/share/15Zq7J22vX/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={`transition-transform duration-300 transform hover:scale-110 hover:shadow-xl rounded-xl overflow-hidden shadow-sm ${FOCO_CLARO}`}
                      aria-label="Facebook del Lcdo. Jhonny Gutiérrez"
                    >
                      <svg width="44" height="44" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M132 66C132 29.5 102.5 0 66 0C29.5 0 0 29.5 0 66C0 99 24.1 126.4 55.7 131.3V85.1H38.9V66H55.7V51.4C55.7 34.8 65.6 25.7 80.7 25.7C88 25.7 95.6 27 95.6 27V43.3H87.2C78.9 43.3 76.4 48.4 76.4 53.7V66H94.8L91.8 85.1H76.4V131.3C108 126.4 132 99 132 66Z" fill="#1877F2" />
                        <path d="M91.8 85.1L94.8 66H76.4V53.7C76.4 48.4 78.9 43.3 87.2 43.3H95.6V27C95.6 27 88 25.7 80.7 25.7C65.6 25.7 55.7 34.8 55.7 51.4V66H38.9V85.1H55.7V131.3C59.1 131.9 62.5 132.1 66 132.1C69.5 132.1 72.9 131.9 76.3 131.3V85.1H91.8Z" fill="white" />
                      </svg>
                    </a>
                    <a 
                      href="https://wa.me/584121110878" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={`transition-transform duration-300 transform hover:scale-110 hover:shadow-xl rounded-xl overflow-hidden shadow-sm flex items-center justify-center bg-[#25D366] w-11 h-11 ${FOCO_CLARO}`}
                      aria-label="WhatsApp del Lcdo. Jhonny Gutiérrez"
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.123.55 4.12 1.517 5.85L0 24l6.29-1.654A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.812c-1.945 0-3.83-.513-5.462-1.482l-.392-.232-3.722.977.994-3.626-.255-.406a9.782 9.782 0 01-1.503-5.043c0-5.41 4.403-9.813 9.813-9.813 5.39 0 9.794 4.403 9.794 9.813 0 5.41-4.403 9.813-9.813 9.813z"/>
                      </svg>
                    </a>
                  </div>
                  <div aria-hidden="true" className="h-8 w-px bg-gray-200 hidden sm:block"></div>
                  <div className="flex items-center gap-3 bg-green-50/50 px-5 py-3 rounded-2xl border border-green-100">
                    <div aria-hidden="true" className="w-2 h-2 bg-green-500 rounded-full motion-safe:animate-pulse"></div>
                    <span className="text-xs font-black uppercase tracking-widest text-green-700">En línea ahora</span>
                  </div>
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